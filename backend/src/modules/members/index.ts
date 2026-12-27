import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";

export const membersModule = new Elysia({
  prefix: "/members",
  tags: ["Members"],
})
  .use(authGuard)

  // Get all members of an organisation
  .get("/:organisationId", ({ user, params: { organisationId } }) => {}, {
    auth: true,
  })

  // Add a member to an organisation (check user's permission)
  .post("/:organisationId", ({ user, params: { organisationId } }) => {}, {
    auth: true,
  })

  // Update member role (check user's permission)
  .patch(
    "/:organisationId/:memberId",
    ({ user, params: { organisationId, memberId } }) => {},
    { auth: true },
  )

  // Remove a member from an organisation (check user's permission)
  .delete(
    "/:organisationId/:memberId",
    ({ user, params: { organisationId, memberId } }) => {},
    { auth: true },
  );
