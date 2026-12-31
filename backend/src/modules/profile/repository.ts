import { prisma } from "../../lib/prisma";
import {
  ProfileInput,
  UpdateProfileInput,
  UpdateProfileTypeInput,
} from "./schema";

export const profileRepository = {
  findByUserId: (userId: string) => {
    return prisma.profile.findUnique({
      where: {
        userId,
      },
    });
  },

  findById: (id: string) => {
    return prisma.profile.findUnique({
      where: {
        id,
      },
    });
  },

  findByHandle: (handle: string) => {
    return prisma.profile.findUnique({
      where: {
        handle,
      },
      include: {
        services: {
          where: {
            isPublic: true,
          },
          include: {
            addOns: true,
            enquiryQuestions: {
              orderBy: {
                position: "asc",
              },
            },
          },
        },
      },
    });
  },

  create: (userId: string, data: ProfileInput) => {
    return prisma.profile.create({
      data: {
        userId,
        ...data,
      },
    });
  },

  update: (id: string, data: UpdateProfileInput) => {
    return prisma.profile.update({
      where: {
        id,
      },
      data,
    });
  },

  updateType: (id: string, data: UpdateProfileTypeInput) => {
    return prisma.profile.update({
      where: {
        id,
      },
      data,
    });
  },
};
