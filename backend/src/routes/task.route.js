import { Router } from "express";
import {
    getTasks,
    postTasks,
    getTaskById,
    updateTask,
    deleteTask,
    createSubtask,
    updateSubtask,
    deleteSubtask,
} from "../controllers/task.controller.js";
import {
    verifyJWT,
    validatePermissionProject,
} from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import validate from "../middlewares/validator.middleware.js";
import {
    createTaskValidator,
    updateTaskValidator,
    createSubtaskValidator,
    updateSubtaskValidator,
} from "../validators/index.js";
import { AvailableUserRole, UserRoleEnum } from "../utils/constants.js";

const router = Router();
router.use(verifyJWT);

const adminOrProjectAdmin = [UserRoleEnum.ADMIN, UserRoleEnum.PROJECT_ADMIN];

// GET /:projectId - List project tasks (secured, role-based)
router
    .route("/:projectId")
    .get(validatePermissionProject(AvailableUserRole), getTasks);

// POST /:projectId - Create task (secured, Admin/Project Admin)
router
    .route("/:projectId")
    .post(
        validatePermissionProject(adminOrProjectAdmin),
        upload.array("attachments", 5),
        createTaskValidator(),
        validate,
        postTasks,
    );

// GET /:projectId/t/:taskId - Get task details (secured, role-based)
router
    .route("/:projectId/t/:taskId")
    .get(validatePermissionProject(AvailableUserRole), getTaskById);

// PUT /:projectId/t/:taskId - Update task (secured, Admin/Project Admin)
router
    .route("/:projectId/t/:taskId")
    .put(
        validatePermissionProject(adminOrProjectAdmin),
        upload.array("attachments", 5),
        updateTaskValidator(),
        validate,
        updateTask,
    );

// DELETE /:projectId/t/:taskId - Delete task (secured, Admin/Project Admin)
router
    .route("/:projectId/t/:taskId")
    .delete(validatePermissionProject(adminOrProjectAdmin), deleteTask);

// POST /:projectId/t/:taskId/subtasks - Create subtask (secured, Admin/Project Admin)
router
    .route("/:projectId/t/:taskId/subtasks")
    .post(
        validatePermissionProject(adminOrProjectAdmin),
        createSubtaskValidator(),
        validate,
        createSubtask,
    );

// PUT /:projectId/st/:subTaskId - Update subtask (secured, role-based)
router
    .route("/:projectId/st/:subTaskId")
    .put(
        validatePermissionProject(AvailableUserRole),
        updateSubtaskValidator(),
        validate,
        updateSubtask,
    );

// DELETE /:projectId/st/:subTaskId - Delete subtask (secured, Admin/Project Admin)
router
    .route("/:projectId/st/:subTaskId")
    .delete(validatePermissionProject(adminOrProjectAdmin), deleteSubtask);

export default router;
