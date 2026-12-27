import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";

export const organisationModule = new Elysia({
  prefix: "/organisation",
  tags: ["Organisation"],
})
  .use(authGuard)

  // Create organisation & profile (onboarding)
  .post("", ({ user, body }) => {}, {
    auth: true,
  })

  // Get all organisations available to current user
  .get("/all", ({ user }) => {}, {
    auth: true,
  })

  // Get organisation by ID
  .get("/:organisationId", ({ user, params: { organisationId } }) => {}, {
    auth: true,
  })

  // Update organisation (check user's permission)
  .patch(
    "/:organisationId",
    ({ user, params: { organisationId }, body }) => {},
    {
      auth: true,
    },
  )

  // Delete organisation (check user's permission)
  .delete("/:organisationId", ({ user, params: { organisationId } }) => {}, {
    auth: true,
  });
