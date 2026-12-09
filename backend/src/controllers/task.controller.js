import mongoose from "mongoose";
import { Project } from "../models/project.model.js";
import asyncHandler from "../utils/async-heandler.js";
import { ProjectMember } from "../models/projectmember.models.js";
import { Task } from "../models/task.models.js";
import { SubTask } from "../models/subtask.models.js";
import { AvailableUserRole, UserRoleEnum } from "../utils/constants.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { User } from "../models/user.models.js";
import config from "../config/index.js";
import { saveUploadedFile } from "../utils/storage.js";

// GET /:projectId - List project tasks (secured, role-based) getTask
const getTasks = asyncHandler(async (req, res) => {
    const { projectId } = req.params;
    const project = await Project.findById(projectId);
    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    const tasks = await Task.find({
        project: new mongoose.Types.ObjectId(projectId),
    }).populate("assignedTo", "avatar username fullName");

    return res
        .status(200)
        .json(new ApiResponse(200, tasks, "Tasks fetched successfully"));
});

// POST /:projectId - Create task (secured, Admin/Project Admin) postTask
const postTasks = asyncHandler(async (req, res) => {
    const { title, description, assignedTo, status } = req.body;
    const { projectId } = req.params;
    const project = await Project.findById(projectId);
    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    const files = req.files || [];

    const baseUrl = config.serverUrl || `${req.protocol}://${req.get("host")}`;

    const attachments = await Promise.all(
        files.map(async (file) => {
            const uploaded = await saveUploadedFile(file, {
                folder: "attachments",
                baseUrl,
            });
            return {
                url: uploaded.url,
                mimeType: file.mimetype,
                size: file.size,
            };
        }),
    );

    if (assignedTo) {
        if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
            throw new ApiError(400, "Invalid assignedTo user id");
        }

        const assigneeMember = await ProjectMember.findOne({
            user: new mongoose.Types.ObjectId(assignedTo),
            project: new mongoose.Types.ObjectId(projectId),
        });

        if (!assigneeMember) {
            throw new ApiError(
                404,
                "Assigned user is not a member of this project",
            );
        }
    }

    const task = await Task.create({
        title,
        description,
        project: new mongoose.Types.ObjectId(projectId),
        assignedTo: assignedTo
            ? new mongoose.Types.ObjectId(assignedTo)
            : undefined,
        status,
        assignedBy: new mongoose.Types.ObjectId(req.user._id),
        attachments,
    });

    return res
        .status(201)
        .json(new ApiResponse(201, task, "Task created successfully"));
});

// GET /:projectId/t/:taskId - Get task details (secured, role-based) getTaskDetails
const getTaskById = asyncHandler(async (req, res) => {
    const { taskId, projectId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        throw new ApiError(400, "Invalid task id");
    }

    const task = await Task.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(taskId),
                project: new mongoose.Types.ObjectId(projectId),
            },
        },
        {
            $lookup: {
                from: "users",
                localField: "assignedTo",
                foreignField: "_id",
                as: "assignedTo",
                pipeline: [
                    {
                        $project: {
                            _id: 1,
                            username: 1,
                            fullName: 1,
                            email: 1,
                            avatar: 1,
                        },
                    },
                ],
            },
        },
        {
            $lookup: {
                from: "subtasks",
                localField: "_id",
                foreignField: "task",
                as: "subtasks",
                pipeline: [
                    {
                        $lookup: {
                            from: "users",
                            localField: "createdBy",
                            foreignField: "_id",
                            as: "createdBy",
                            pipeline: [
                                {
                                    $project: {
                                        _id: 1,
                                        username: 1,
                                        fullName: 1,
                                        email: 1,
                                        avatar: 1,
                                    },
                                },
                            ],
                        },
                    },
                    {
                        $addFields: {
                            createdBy: {
                                $arrayElemAt: ["$createdBy", 0],
                            },
                        },
                    },
                ],
            },
        },
        {
            $addFields: {
                assignedTo: {
                    $arrayElemAt: ["$assignedTo", 0],
                },
            },
        },
    ]);

    if (!task || task.length === 0) {
        throw new ApiError(404, "Task not found");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, task[0], "Task fetched successfully"));
});

// PUT /:projectId/t/:taskId - Update task (secured, Admin/Project Admin) updateTask
const updateTask = asyncHandler(async (req, res) => {
    const { projectId, taskId } = req.params;
    const { title, description, assignedTo, status } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        throw new ApiError(400, "Invalid task id");
    }

    const existingTask = await Task.findOne({
        _id: new mongoose.Types.ObjectId(taskId),
        project: new mongoose.Types.ObjectId(projectId),
    });

    if (!existingTask) {
        throw new ApiError(404, "Task not found");
    }

    if (assignedTo) {
        if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
            throw new ApiError(400, "Invalid assignedTo user id");
        }

        const assigneeMember = await ProjectMember.findOne({
            user: new mongoose.Types.ObjectId(assignedTo),
            project: new mongoose.Types.ObjectId(projectId),
        });

        if (!assigneeMember) {
            throw new ApiError(
                404,
                "Assigned user is not a member of this project",
            );
        }
    }

    const files = req.files || [];
    const baseUrl = config.serverUrl || `${req.protocol}://${req.get("host")}`;

    const newAttachments = await Promise.all(
        files.map(async (file) => {
            const uploaded = await saveUploadedFile(file, {
                folder: "attachments",
                baseUrl,
            });
            return {
                url: uploaded.url,
                mimeType: file.mimetype,
                size: file.size,
            };
        }),
    );

    const updateFields = {};
    if (title !== undefined) updateFields.title = title;
    if (description !== undefined) updateFields.description = description;
    if (status !== undefined) updateFields.status = status;
    if (assignedTo !== undefined) {
        updateFields.assignedTo = assignedTo
            ? new mongoose.Types.ObjectId(assignedTo)
            : null;
    }

    const updateQuery = { $set: updateFields };
    if (newAttachments.length > 0) {
        updateQuery.$push = { attachments: { $each: newAttachments } };
    }

    const updatedTask = await Task.findOneAndUpdate(
        {
            _id: new mongoose.Types.ObjectId(taskId),
            project: new mongoose.Types.ObjectId(projectId),
        },
        updateQuery,
        { new: true },
    );

    return res
        .status(200)
        .json(new ApiResponse(200, updatedTask, "Task updated successfully"));
});

// DELETE /:projectId/t/:taskId - Delete task (secured, Admin/Project Admin) deleteTask
const deleteTask = asyncHandler(async (req, res) => {
    const { projectId, taskId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        throw new ApiError(400, "Invalid task id");
    }

    const deletedTask = await Task.findOneAndDelete({
        _id: new mongoose.Types.ObjectId(taskId),
        project: new mongoose.Types.ObjectId(projectId),
    });

    if (!deletedTask) {
        throw new ApiError(404, "Task not found");
    }

    await SubTask.deleteMany({ task: deletedTask._id });

    return res
        .status(200)
        .json(new ApiResponse(200, deletedTask, "Task deleted successfully"));
});

// POST /:projectId/t/:taskId/subtasks - Create subtask (secured, Admin/Project Admin) createSubtask
const createSubtask = asyncHandler(async (req, res) => {
    const { projectId, taskId } = req.params;
    const { title } = req.body;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        throw new ApiError(400, "Invalid task id");
    }

    const task = await Task.findOne({
        _id: new mongoose.Types.ObjectId(taskId),
        project: new mongoose.Types.ObjectId(projectId),
    });

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    const subtask = await SubTask.create({
        title,
        task: task._id,
        createdBy: new mongoose.Types.ObjectId(req.user._id),
    });

    return res
        .status(201)
        .json(new ApiResponse(201, subtask, "Subtask created successfully"));
});

// PUT /:projectId/st/:subTaskId - Update subtask (secured, role-based) updateSubtask
const updateSubtask = asyncHandler(async (req, res) => {
    const { projectId, subTaskId } = req.params;
    const { title, isCompleted } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(subTaskId)) {
        throw new ApiError(400, "Invalid subtask id");
    }

    const subtask = await SubTask.findById(subTaskId).populate(
        "task",
        "project",
    );

    if (
        !subtask ||
        !subtask.task ||
        subtask.task.project.toString() !== projectId
    ) {
        throw new ApiError(404, "Subtask not found");
    }

    const isAdminOrProjectAdmin = [
        UserRoleEnum.ADMIN,
        UserRoleEnum.PROJECT_ADMIN,
    ].includes(req.user.role);

    if (title !== undefined && !isAdminOrProjectAdmin) {
        throw new ApiError(
            403,
            "Only Admin or Project Admin can update subtask title",
        );
    }

    const updateFields = {};
    if (isAdminOrProjectAdmin && title !== undefined) {
        updateFields.title = title;
    }
    if (isCompleted !== undefined) {
        updateFields.isCompleted = isCompleted;
    }

    const updatedSubtask = await SubTask.findByIdAndUpdate(
        subTaskId,
        { $set: updateFields },
        { new: true },
    );

    return res
        .status(200)
        .json(
            new ApiResponse(200, updatedSubtask, "Subtask updated successfully"),
        );
});

// DELETE /:projectId/st/:subTaskId - Delete subtask (secured, Admin/Project Admin)
const deleteSubtask = asyncHandler(async (req, res) => {
    const { projectId, subTaskId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(subTaskId)) {
        throw new ApiError(400, "Invalid subtask id");
    }

    const subtask = await SubTask.findById(subTaskId).populate(
        "task",
        "project",
    );

    if (
        !subtask ||
        !subtask.task ||
        subtask.task.project.toString() !== projectId
    ) {
        throw new ApiError(404, "Subtask not found");
    }

    const deletedSubtask = await SubTask.findByIdAndDelete(subTaskId);

    return res
        .status(200)
        .json(
            new ApiResponse(200, deletedSubtask, "Subtask deleted successfully"),
        );
});

export {
    getTasks,
    postTasks,
    getTaskById,
    updateTask,
    deleteTask,
    createSubtask,
    updateSubtask,
    deleteSubtask,
};
