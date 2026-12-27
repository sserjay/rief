import { prisma } from "../../lib/prisma";
import type { UpdateProfileInput } from "./schema";

export const profileRepository = {
  findProfileByUsername: (handle: string) => {
    return prisma.profile.findUnique({
      where: { handle },
    });
  },

  updateProfile: (organisationId: string, data: UpdateProfileInput) => {
    return prisma.profile.update({
      where: { organisationId },
      data,
    });
  },
};
