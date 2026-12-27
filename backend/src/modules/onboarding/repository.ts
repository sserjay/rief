import { prisma } from "../../lib/prisma";
import type { OnboardingInput } from "./schema";

export const onboardingRepository = {
  create: (userId: string, data: OnboardingInput) => {
    return prisma.organisation.create({
      data: {
        userId,
        type: data.organisation.type,
        profile: {
          create: {
            ...data.profile,
          },
        },
      },
      include: {
        profile: true,
      },
    });
  },
};
