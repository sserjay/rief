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
    },
  )

  // Get profile by handle (public use)
  .get("/:handle", async ({ params: { handle } }) => {
    return profileService.getPublic(handle);
  })

  // Update profile
  .patch(
    "",
    async ({ user, body }) => {
      return profileService.update(user.id, body);
    },
    {
      auth: true,
      body: updateProfileSchema,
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
    },
  );
