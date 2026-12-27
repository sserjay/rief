import { prisma } from "../../lib/prisma";

export const profileRepository = {
  findProfileByUsername: (handle: string) => {
    return prisma.profile.findUnique({
      where: { handle },
    });
  },
};
