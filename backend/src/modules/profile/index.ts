import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";
import { profileService } from "./service";
import {
  profileSchema,
  updateProfileSchema,
  updateProfileTypeSchema,
} from "./schema";

export const profileModule = new Elysia({
  prefix: "/profile",
  tags: ["Profile"],
})
  .use(authGuard)

  // Create profile (onboarding)
  .post(
    "",
    async ({ user, body, set }) => {
      const profile = await profileService.create(user.id, body);

      set.status = 201;

      return profile;
    },
    {
      auth: true,
      body: profileSchema,
      detail: {
        summary: "Create profile",
        description:
          "Creates a new professional profile for the authenticated user. Used during the onboarding process. Each user can have one profile.",
      },
    },
  )

  // Get current user's profile (dashboard use)
  .get(
    "/me",
    async ({ user }) => {
      return profileService.getCurrent(user.id);
    },
    {
      auth: true,
      detail: {
        summary: "Get current profile",
        description:
          "Retrieves the complete profile belonging to the authenticated user. Intended for dashboard and profile management.",
      },
    },
  )

  // Get profile by handle (public use)
  .get(
    "/:handle",
    async ({ params: { handle } }) => {
      return profileService.getPublic(handle);
    },
    {
      detail: {
        summary: "Get public profile",
        description:
          "Retrieves a publicly accessible professional profile using its unique handle. Does not require authentication.",
      },
    },
  )

  // Update profile
  .patch(
    "",
    async ({ user, body }) => {
      return profileService.update(user.id, body);
    },
    {
      auth: true,
      body: updateProfileSchema,
      detail: {
        summary: "Update profile",
        description:
          "Updates the authenticated user's profile information, including their handle, name, headline, biography, images, location and contact details.",
      },
    },
  )

  // Update profile type
  .patch(
    "/type",
    async ({ user, body }) => {
      return profileService.updateType(user.id, body);
    },
    {
      auth: true,
      body: updateProfileTypeSchema,
      detail: {
        summary: "Update profile type",
        description:
          "Changes the authenticated user's profile type between the supported profile types, such as Personal and Business.",
      },
    },
  )

  // Delete profile
  .delete(
    "",
    async ({ user }) => {
      return profileService.delete(user.id);
    },
    {
      auth: true,
      detail: {
        summary: "Delete profile",
        description:
          "Permanently deletes the authenticated user's profile. This operation cannot be undone.",
      },
    },
  );
