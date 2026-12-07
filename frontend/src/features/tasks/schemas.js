import { z } from "zod";
import { TaskStatusEnum } from "@/constants/enums";

const statusValues = Object.values(TaskStatusEnum);

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Task title is required")
    .max(150, "Task title must be at most 150 characters"),
  description: z
    .string()
    .trim()
    .max(2000, "Description must be at most 2000 characters")
    .optional()
    .default(""),
  status: z.enum(statusValues).default(TaskStatusEnum.TODO),
  assignedTo: z.string().optional().default(""),
});

export const subtaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Subtask title is required")
    .max(200, "Subtask title must be at most 200 characters"),
});
