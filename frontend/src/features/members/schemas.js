import { z } from "zod";
import { UserRoleEnum } from "@/constants/enums";

const roleValues = Object.values(UserRoleEnum);

export const addMemberSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  role: z.enum(roleValues).default(UserRoleEnum.MEMBER),
});
