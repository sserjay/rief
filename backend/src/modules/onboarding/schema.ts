import { z } from "zod";
import { organisationSchema } from "../organisation/schema";
import { profileSchema } from "../profile/schema";

export const onboardingSchema = z.object({
  organisation: organisationSchema,
  profile: profileSchema,
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
