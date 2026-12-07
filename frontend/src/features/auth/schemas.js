import { z } from "zod";

export const passwordRuleSchema = (label = "Password") =>
  z
    .string()
    .trim()
    .min(1, `${label} cannot be empty`)
    .min(8, `${label} must be between 8 and 64 characters`)
    .max(64, `${label} must be between 8 and 64 characters`)
    .regex(/[A-Z]/, `${label} must contain at least one uppercase letter`)
    .regex(/[a-z]/, `${label} must contain at least one lowercase letter`)
    .regex(/[0-9]/, `${label} must contain at least one number`)
    .regex(
      /[^A-Za-z0-9]/,
      `${label} must contain at least one special character`,
    );

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Email is invalid"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z
  .object({
    fullName: z.string().trim().optional(),
    username: z
      .string()
      .trim()
      .min(1, "Username cannot be empty")
      .min(3, "Username must be between 3 and 20 characters")
      .max(20, "Username must be between 3 and 20 characters")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and underscores",
      ),
    email: z
      .string()
      .trim()
      .min(1, "Email cannot be empty")
      .email("Email is invalid"),
    password: passwordRuleSchema("Password"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Email is invalid"),
});

export const resetPasswordSchema = z
  .object({
    newPassword: passwordRuleSchema("New password"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
