import mongoose, { Mongoose } from "mongoose";
import { Project } from "../models/project.model.js";
import asyncHandler from "../utils/async-heandler.js";
import { ProjectMember } from "../models/projectmember.models.js";
import { AvailableUserRole, UserRoleEnum } from "../utils/constants.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { User } from "../models/user.models.js";
// GET / - List user projects (secured)
const getProjects = asyncHandler(async (req, res) => {
    const projects = await ProjectMember.aggregate([
        {
            $match: {
                user: new mongoose.Types.ObjectId(req.user._id),
            },
        },
        {
            $lookup: {
                from: "projects",
                localField: "project",
                foreignField: "_id",
                as: "projectDetails",
                pipeline: [
                    {
                        $lookup: {
                            from: "projectmembers",
                            localField: "_id",
                            foreignField: "project",
                            as: "projectmembers",
                        },
                    },
                    {
                        $addFields: {
                            members: {
                                $size: "$projectmembers",
                            },
                        },
                    },
                ],
            },
        },
        {
            $unwind: "$projectDetails",
        },
        {
            $project: {
                project: {
                    _id: "$projectDetails._id",
                    name: "$projectDetails.name",
                    description: "$projectDetails.description",
                    members: "$projectDetails.members",
                    createdAt: "$projectDetails.createdAt",
                    createdBy: "$projectDetails.createdBy",
                },
                role: 1,
                _id: 0,
            },
        },
    ]);

    return res
        .status(200)
        .json(new ApiResponse(200, projects, "Projects fetched successfully"));
});

// POST / - Create project (secured)
const createProjects = asyncHandler(async (req, res) => {
    const { name, description } = req.body;

    const existingProject = await Project.findOne({
        name: name.trim(),
        createdBy: req.user._id,
    });
    if (existingProject) {
        throw new ApiError(409, "Project with this name already exists");
    }

    const newProject = await Project.create({
        name,
        description,
        createdBy: new mongoose.Types.ObjectId(req.user._id),
    });

    await ProjectMember.create({
        user: new mongoose.Types.ObjectId(req.user._id),
        project: new mongoose.Types.ObjectId(newProject._id),
        role: UserRoleEnum.PROJECT_ADMIN,
    });

    return res
        .status(201)
        .json(new ApiResponse(201, newProject, "Project created successfully"));
});

// GET /:projectId - Get project details (secured, role-based)
const getProjectsById = asyncHandler(async (req, res) => {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);

    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, project, "Project fetched successfully"));
});

// PUT /:projectId - Update project (secured, Admin only)
const updateProjectsById = asyncHandler(async (req, res) => {
    const { projectId } = req.params;
    const { name, description } = req.body;
    const updatedProject = await Project.findByIdAndUpdate(
        projectId,
        {
            name,
            description,
        },
        {
            new: true,
        },
    );

    if (!updatedProject) {
        throw new ApiError(404, "Project not found");
    }

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                updatedProject,
                "Project updated successfully",
            ),
        );
});

// DELETE /:projectId - Delete project (secured, Admin only)
const deleteProject = asyncHandler(async (req, res) => {
    const { projectId } = req.params;

    const deletedProject = await Project.findByIdAndDelete(
        projectId,
    );

    if (!deletedProject) {
        throw new ApiError(404, "Project not found");
    }

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                deletedProject,
                "Project deleted successfully",
            ),
        );
});

// GET /:projectId/members - List project members (secured)
const getProjectMember = asyncHandler(async (req, res) => {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);

    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    const projectMembers = await ProjectMember.aggregate([
        {
            $match: {
                project: new mongoose.Types.ObjectId(projectId),
            },
        },
        {
            $lookup: {
                from: "users",
                localField: "user",
                foreignField: "_id",
                as: "user",
                pipeline: [
                    {
                        $project: {
                            _id: 1,
                            username: 1,
                            fullName: 1,
                            avatar: 1,
                        },
                    },
                ],
            },
        },
        {
            $addFields: {
                user: {
                    $arrayElemAt: ["$user", 0],
                },
            },
        },
        {
            $project: {
                project: 1,
                user: 1,
                role: 1,
                createdAt: 1,
                updatedAt: 1,
                _id: 0,
            },
        },
    ]);

    return res
        .status(200)
        .json(
            new ApiResponse(200, projectMembers, "Project members retrieved"),
        );
});

// POST /:projectId/members - Add project member (secured, Admin only)
const addProjectMember = asyncHandler(async (req, res) => {
    const { email, role } = req.body;

    const { projectId } = req.params;

    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(404, "User does not exist");
    }

    const existingMember = await ProjectMember.findOne({
        user: user._id,
        project: projectId,
    });
    if (existingMember) {
        throw new ApiError(409, "User is already a member of this project");
    }

    const projectMember = await ProjectMember.create({
        user: user._id,
        project: projectId,
        role: role,
    });

    return res
        .status(201)
        .json(
            new ApiResponse(
                201,
                projectMember,
                "Project member added successfully",
            ),
        );
});

// PUT /:projectId/members/:userId - Update member role (secured, Admin only)
const updateProjectMember = asyncHandler(async (req, res) => {
    const { projectId, userId } = req.params;
    const { newRole } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
        throw new ApiError(400, "Invalid user id");
    }

    if (!AvailableUserRole.includes(newRole)) {
        throw new ApiError(400, "Invalid role");
    }

    const updatedMember = await ProjectMember.findOneAndUpdate(
        {
            user: new mongoose.Types.ObjectId(userId),
            project: new mongoose.Types.ObjectId(projectId),
        },
        {
            role: newRole,
        },
        {
            new: true,
        },
    );

    if (!updatedMember) {
        throw new ApiError(404, "Project member not found");
    }

    return res
        .status(200)
        .json(
            new ApiResponse(200, updatedMember, "Member updated successfully"),
        );
});
// DELETE /:projectId/members/:userId - Remove member (secured, Admin only)
const removeProjectMember = asyncHandler(async (req, res) => {
    const { projectId, userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
        throw new ApiError(400, "Invalid user id");
    }

    const deletedMember = await ProjectMember.findOneAndDelete({
        user: new mongoose.Types.ObjectId(userId),
        project: new mongoose.Types.ObjectId(projectId),
    });

    if (!deletedMember) {
        throw new ApiError(404, "Project member not found");
    }

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                {},
                "Member removed successfully from project",
            ),
        );
});

export {
    getProjects,
    createProjects,
    getProjectsById,
    updateProjectsById,
    deleteProject,
    getProjectMember,
    addProjectMember,
    updateProjectMember,
    removeProjectMember,
};
