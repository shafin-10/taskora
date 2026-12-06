import {
    getProjects,
    createProjects,
    getProjectsById,
    updateProjectsById,
    deleteProject,
    getProjectMember,
    addProjectMember,
    updateProjectMember,
    removeProjectMember,
} from "../controllers/project.controller.js";

import validate from "../middlewares/validator.middleware.js";
import {
    verifyJWT,
    validatePermissionProject,
} from "../middlewares/auth.middleware.js";
import {
    createProjectValidator,
    addMemberToProjectValidator,
    updateMemberRoleValidator,
} from "../validators/index.js";

import { Router } from "express";
import { AvailableUserRole, UserRoleEnum } from "../utils/constants.js";

const router = Router();
router.use(verifyJWT);

// GET / - List user projects (secured) -> getProjects,
router.route("/").get(getProjects);

// POST / - Create project (secured) ->  createProjects,
router.route("/").post(createProjectValidator(), validate, createProjects);

// GET /:projectId - Get project details (secured, role-based) ->  getProjectsById,
router
    .route("/:projectId")
    .get(validatePermissionProject(AvailableUserRole), getProjectsById);

// PUT /:projectId - Update project (secured, Admin only) -> updateProjectsById,
router.route("/:projectId").put(
    validatePermissionProject([UserRoleEnum.PROJECT_ADMIN]),
    createProjectValidator(),
    validate,
    updateProjectsById
);

// DELETE /:projectId - Delete project (secured, Admin only) ->   deleteProject,
router.route("/:projectId").delete(validatePermissionProject([UserRoleEnum.PROJECT_ADMIN]), deleteProject)

// GET /:projectId/members - List project members (secured) -> getProjectMember,
router.route("/:projectId/members").get(validatePermissionProject(AvailableUserRole), getProjectMember)

// POST /:projectId/members - Add project member (secured, Admin only) ->  addProjectMember,
router.route("/:projectId/members").post(
    validatePermissionProject([UserRoleEnum.PROJECT_ADMIN]),
    addMemberToProjectValidator(),
    validate,
    addProjectMember
);
// PUT /:projectId/members/:userId - Update member role (secured, Admin only) -> updateProjectMember,
router.route("/:projectId/members/:userId").put(
    validatePermissionProject([UserRoleEnum.PROJECT_ADMIN]),
    updateMemberRoleValidator(),
    validate,
    updateProjectMember,
);
// DELETE /:projectId/members/:userId - Remove member (secured, Admin only) -> removeProjectMember
router.route("/:projectId/members/:userId").delete(validatePermissionProject([UserRoleEnum.PROJECT_ADMIN]), removeProjectMember)

export default router;
