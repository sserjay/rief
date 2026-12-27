import { z } from "zod";

export const profileSchema = z.object({
  handle: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Username is required")
    .max(30, "Username must be at most 30 characters")
    .regex(
      /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
      "Username can contain lowercase letters, numbers and hyphens",
    ),

  name: z.string().trim().min(1, "Display name is required").max(100),

  headline: z.string().trim().max(150).optional(),

  bio: z.string().trim().max(2000).optional(),

  avatarUrl: z.url().max(2048).optional(),

  coverUrl: z.url().max(2048).optional(),

  location: z.string().trim().max(150).optional(),

  contactEmail: z.email().trim().max(255).optional(),

  contactPhone: z.string().trim().max(30).optional(),
});

export const updateProfileSchema = profileSchema.partial();

export type ProfileInput = z.infer<typeof profileSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
