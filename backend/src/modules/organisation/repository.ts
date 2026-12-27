import { prisma } from "../../lib/prisma";

export const organisationRepository = {
  findOrganisationByUserId: (userId: string) => {
    return prisma.organisation.findUnique({
      where: { userId },
      include: {
        profile: true,
      },
    });
  },
};
