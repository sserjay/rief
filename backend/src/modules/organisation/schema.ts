import { z } from "zod";

export const organisationSchema = z.object({
  type: z.enum(["PERSONAL", "BUSINESS"]),
});

export type OrganisationInput = z.infer<typeof organisationSchema>;
