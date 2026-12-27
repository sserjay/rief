import { z } from "zod";
import { profileSchema } from "../profile/schema";

export const organisationSchema = z.object({
  type: z.enum(["PERSONAL", "BUSINESS"]),
});

export const updateOrganisationSchema = organisationSchema.partial();

export const onboardingSchema = z.object({
  organisation: organisationSchema,
  profile: profileSchema,
});

export type OrganisationInput = z.infer<typeof organisationSchema>;
export type UpdateOrganisationInput = z.infer<typeof updateOrganisationSchema>;

export type OnboardingInput = z.infer<typeof onboardingSchema>;
