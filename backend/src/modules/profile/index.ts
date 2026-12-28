import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";
import { profileSchema, updateProfileSchema } from "./schema";

export const profileModule = new Elysia({
  prefix: "/profile",
  tags: ["Profile"],
})
  .use(authGuard)

  // Create profile (onboarding)
  .post(
    "",
    async ({ user, body, set }) => {
      set.status = 201;
    },
    {
      auth: true,
      body: profileSchema,
    },
  )

  // Get current user's profile (dashboard use)
  .get("/me", ({ user }) => {}, {
    auth: true,
  })

  // Get profile by handle (public use)
  .get("/:handle", ({ params: { handle } }) => {})

  // Update profile
  .patch("/:profileId", ({ user, params: { profileId }, body }) => {}, {
    auth: true,
    body: updateProfileSchema,
  })

  // Delete profile
  .delete("/:profileId", ({ user, params: { profileId } }) => {}, {
    auth: true,
  });
