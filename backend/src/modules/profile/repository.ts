import { prisma } from "../../lib/prisma";

export const profileRepository = {
  findProfileByUsername: (username: string) => {
    return prisma.profile.findUnique({
      where: { username },
    });
  },

  findProfileByOrganisationId: (organisationId: string) => {
    return prisma.profile.findUnique({
      where: { organisationId },
    });
  },
};
