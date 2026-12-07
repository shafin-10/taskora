import { body } from "express-validator";
import { AvailableUserRole, AvailableTaskStatus } from "../utils/constants.js";
const passwordValidation = (fieldName = "password", label = "Password") =>
    body(fieldName)
        .trim()
        .notEmpty()
        .withMessage(`${label} cannot be empty`)
        .isLength({ min: 8, max: 64 })
        .withMessage(`${label} must be between 8 and 64 characters`)
        .matches(/[A-Z]/)
        .withMessage(`${label} must contain at least one uppercase letter`)
        .matches(/[a-z]/)
        .withMessage(`${label} must contain at least one lowercase letter`)
        .matches(/[0-9]/)
        .withMessage(`${label} must contain at least one number`)
        .matches(/[^A-Za-z0-9]/)
        .withMessage(`${label} must contain at least one special character`);

const userRegistrationValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email cannot be empty")
            .isEmail()
            .withMessage("Email is invalid"),

        body("username")
            .trim()
            .notEmpty()
            .withMessage("Username cannot be empty")
            .isLength({ min: 3, max: 20 })
            .withMessage("Username must be between 3 and 20 characters")
            .matches(/^[a-zA-Z0-9_]+$/)
            .withMessage(
                "Username can only contain letters, numbers, and underscores",
            ),

        passwordValidation("password", "Password"),

        body("fullName").trim().optional(),
    ];
};

const userLoginValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid"),

        body("password").notEmpty().withMessage("Password is required"),
    ];
};

const userChangeCurrentPasswordValidator = () => {
    return [
        body("oldPassword").notEmpty().withMessage("Old password is required"),
        passwordValidation("newPassword", "New password"),
    ];
};

const userForgotPasswordValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid"),
    ];
};

const userResetPasswordValidator = () => {
    return [passwordValidation("newPassword", "New password")];
};

const createProjectValidator = () => {
    return [
        body("name").trim().notEmpty().withMessage("Name is required"),
        body("description").optional(),
    ];
};

const addMemberToProjectValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid"),

        body("role")
            .trim()
            .notEmpty()
            .withMessage("Role is required")
            .isIn(AvailableUserRole)
            .withMessage("Role is invalid"),
    ];
};

const updateMemberRoleValidator = () => {
    return [
        body("newRole")
            .trim()
            .notEmpty()
            .withMessage("Role is required")
            .isIn(AvailableUserRole)
            .withMessage("Role is invalid"),
    ];
};

const createTaskValidator = () => {
    return [
        body("title").trim().notEmpty().withMessage("Title is required"),
        body("description").optional().trim(),
        body("assignedTo")
            .optional()
            .isMongoId()
            .withMessage("Invalid assignedTo user id"),
        body("status")
            .optional()
            .isIn(AvailableTaskStatus)
            .withMessage("Status is invalid"),
    ];
};

const updateTaskValidator = () => {
    return [
        body("title")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Title cannot be empty"),
        body("description").optional().trim(),
        body("assignedTo")
            .optional()
            .isMongoId()
            .withMessage("Invalid assignedTo user id"),
        body("status")
            .optional()
            .isIn(AvailableTaskStatus)
            .withMessage("Status is invalid"),
    ];
};

const createSubtaskValidator = () => {
    return [body("title").trim().notEmpty().withMessage("Title is required")];
};

const updateSubtaskValidator = () => {
    return [
        body("title")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Title cannot be empty"),
        body("isCompleted")
            .optional()
            .isBoolean()
            .withMessage("isCompleted must be a boolean"),
    ];
};

const projectNoteValidator = () => {
    return [
        body("content").trim().notEmpty().withMessage("Content is required"),
    ];
};

export {
    userRegistrationValidator,
    userLoginValidator,
    userChangeCurrentPasswordValidator,
    userForgotPasswordValidator,
    userResetPasswordValidator,
    createProjectValidator,
    addMemberToProjectValidator,
    updateMemberRoleValidator,
    createTaskValidator,
    updateTaskValidator,
    createSubtaskValidator,
    updateSubtaskValidator,
    projectNoteValidator,
};
