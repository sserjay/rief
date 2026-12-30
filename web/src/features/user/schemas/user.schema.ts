import { z } from "zod";

export const updateUserInfoSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(128, "Name is too long"),

  email: z.email("Invalid email address"),
});

export const updatePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),

  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password must be at most 128 characters"),
});

export type UpdateUserInfoInput = z.infer<typeof updateUserInfoSchema>;

export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>;
