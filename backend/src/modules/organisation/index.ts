import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";
import { organisationService } from "./service";
import { updateOrganisationSchema } from "./schema";

export const organisationModule = new Elysia({
  prefix: "/organisation",
  tags: ["Organisation"],
})
  .use(authGuard)
  .get(
    "",
    async ({ user }) => {
      return organisationService.getCurrentOgranisation(user.id);
    },
    { auth: true },
  )
  .patch(
    "",
    ({ user, body }) => {
      return organisationService.updateOrganisation(user.id, body);
    },
    { auth: true, body: updateOrganisationSchema },
  )
  .delete(
    "",
    ({ user }) => {
      return organisationService.deleteOrganisation(user.id);
    },
    { auth: true },
  );
