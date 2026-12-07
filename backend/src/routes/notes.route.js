import { Router } from "express";
import {
    getNotes,
    createNote,
    getNoteById,
    updateNote,
    deleteNote,
} from "../controllers/notes.controller.js";
import {
    verifyJWT,
    validatePermissionProject,
} from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validator.middleware.js";
import { projectNoteValidator } from "../validators/index.js";
import { AvailableUserRole, UserRoleEnum } from "../utils/constants.js";

const router = Router();
router.use(verifyJWT);

// GET /:projectId - List project notes (secured, role-based)
router
    .route("/:projectId")
    .get(validatePermissionProject(AvailableUserRole), getNotes);

// POST /:projectId - Create note (secured, Admin only)
router
    .route("/:projectId")
    .post(
        validatePermissionProject([UserRoleEnum.ADMIN]),
        projectNoteValidator(),
        validate,
        createNote,
    );

// GET /:projectId/n/:noteId - Get note details (secured, role-based)
router
    .route("/:projectId/n/:noteId")
    .get(validatePermissionProject(AvailableUserRole), getNoteById);

// PUT /:projectId/n/:noteId - Update note (secured, Admin only)
router
    .route("/:projectId/n/:noteId")
    .put(
        validatePermissionProject([UserRoleEnum.ADMIN]),
        projectNoteValidator(),
        validate,
        updateNote,
    );

// DELETE /:projectId/n/:noteId - Delete note (secured, Admin only)
router
    .route("/:projectId/n/:noteId")
    .delete(validatePermissionProject([UserRoleEnum.ADMIN]), deleteNote);

export default router;
