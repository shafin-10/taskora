import config from "../config/index.js";
import { User } from "../models/user.models.js";
import { ProjectMember } from "../models/projectmember.models.js";
import { ApiError } from "../utils/api-error.js";
import asyncHandler from "../utils/async-heandler.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const verifyJWT = asyncHandler(async (req, res, next) => {
    const token =
        req.cookies?.accessToken ||
        req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
        throw new ApiError(401, "Unauthorized request");
    }

    try {
        const decodedToken = jwt.verify(token, config.access_token_secret);
        const user = await User.findById(decodedToken?._id).select(
            "-password -refreshToken -emailVerificationToken -emailVerificationExpiry -forgotPasswordToken -forgotPasswordExpiry",
        );
        if (!user) {
            throw new ApiError(401, "Invalid access token");
        }
        req.user = user;
        next();
    } catch (error) {
        throw new ApiError(401, "Invalid access token");
    }
});

const validatePermissionProject = (roles = []) => {
    return asyncHandler(async (req, res, next) => {
        const { projectId } = req.params;

        if (!projectId || !mongoose.Types.ObjectId.isValid(projectId)) {
            throw new ApiError(400, "Invalid project id");
        }

        const projectMemberRole = await ProjectMember.findOne({
            project: new mongoose.Types.ObjectId(projectId),
            user: new mongoose.Types.ObjectId(req.user?._id),
        });

        if (!projectMemberRole) {
            throw new ApiError(404, "Project not found");
        }

        const userRole = projectMemberRole?.role;

        req.user.role = userRole;

        if (!roles.includes(userRole)) {
            throw new ApiError(
                403,
                "You do not have permission to do this action",
            );
        }

        next()
    });
};
export { verifyJWT, validatePermissionProject };
