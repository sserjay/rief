import { Elysia } from "elysia";
import { authGuard } from "../../plugins/auth-guard";
import { onboardingSchema } from "./schema";
import { onboardingService } from "./service";

export const onboardingModule = new Elysia({
  prefix: "/onboarding",
  tags: ["Onboarding"],
})
  .use(authGuard)
  .post(
    "",
    async ({ user, body, set }) => {
      const organisation = await onboardingService.create(user.id, body);

      set.status = 201;

      return organisation;
    },
    {
      auth: true,
      body: onboardingSchema,
    },
  );
