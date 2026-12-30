import { z } from "zod";

export const profileSchema = z.object({
  handle: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Handle is required")
    .max(30, "Handle must be at most 30 characters")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Handle can contain lowercase letters, numbers and hyphens",
    ),

  type: z.enum(["PERSONAL", "BUSINESS"]),

  name: z.string().trim().min(1, "Display name is required").max(100),

  headline: z.string().trim().max(150).nullable().optional(),

  bio: z.string().trim().max(2000).nullable().optional(),

  avatarUrl: z.string().trim().max(2048).nullable().optional(),

  coverUrl: z.string().trim().max(2048).nullable().optional(),

  location: z.string().trim().max(150).nullable().optional(),

  contactEmail: z.email().trim().max(255).nullable().optional(),

  contactPhone: z.string().trim().max(30).nullable().optional(),
});

// Update profile (excluding type)
export const updateProfileSchema = profileSchema.omit({ type: true }).partial();

// Update profile type separately
export const updateProfileTypeSchema = z.object({
  type: z.enum(["PERSONAL", "BUSINESS"]),
});

export type ProfileInput = z.infer<typeof profileSchema>;

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export type UpdateProfileTypeInput = z.infer<typeof updateProfileTypeSchema>;
