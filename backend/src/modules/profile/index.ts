import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";

export const profileModule = new Elysia({
  prefix: "/profile",
  tags: ["Profile"],
})
  .use(authGuard)

  // Get public profile
  .get("/:handle", ({ params: { handle } }) => {}, { auth: true })

  // Update organisation profile (check user's permission)
  .patch("/:organisationId", () => {}, { auth: true });
