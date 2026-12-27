import { z } from "zod";

export const organisationSchema = z.object({
  type: z.enum(["PERSONAL", "BUSINESS"]),
});

export const updateOrganisationSchema = organisationSchema.partial();

export type OrganisationInput = z.infer<typeof organisationSchema>;
export type UpdateOrganisationInput = z.infer<typeof updateOrganisationSchema>;
