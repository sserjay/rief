import { prisma } from "../../lib/prisma";
import { UpdateOrganisationInput } from "./schema";

export const organisationRepository = {
  findOrganisationByUserId: (userId: string) => {
    return prisma.organisation.findUnique({
      where: { userId },
      include: {
        profile: true,
      },
    });
  },
  updateOrganisation: (
    organisationId: string,
    data: UpdateOrganisationInput,
  ) => {
    return prisma.organisation.update({
      where: { id: organisationId },
      data,
      include: {
        profile: true,
      },
    });
  },
  deleteOrganisation: (userId: string) => {
    return prisma.organisation.delete({
      where: { userId },
    });
  },
};
