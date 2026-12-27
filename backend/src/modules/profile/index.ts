import Elysia, { t } from "elysia";
import { profileService } from "./service";
import { updateProfileSchema } from "./schema";
import { authGuard } from "../../plugins/auth-guard";

export const profileModule = new Elysia({
  prefix: "/profile",
  tags: ["Profile"],
})
  .use(authGuard)
  .get("/:handle", ({ params: { handle } }) => {
    return profileService.getPublicProfile(handle);
  })
  .patch(
    "",
    ({ user, body }) => {
      return profileService.updateProfile(user.id, body);
    },
    {
      auth: true,
      body: updateProfileSchema,
    },
  );
