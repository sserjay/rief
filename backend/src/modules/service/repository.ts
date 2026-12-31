import { prisma } from "../../lib/prisma";
import { ServiceInput, UpdateServiceInput } from "./schema";

export const serviceRepository = {
  // Find all services belonging to profile
  findAll: (profileId: string) => {
    return prisma.service.findMany({
      where: { profileId },
      include: {
        addOns: true,
        enquiryQuestions: {
          orderBy: { position: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  // Find service by ID belonging to profile
  findById: (profileId: string, id: string) => {
    return prisma.service.findFirst({
      where: {
        id,
        profileId,
      },
      include: {
        addOns: true,
        enquiryQuestions: {
          orderBy: { position: "asc" },
        },
      },
    });
  },

  // Create service
  create: (profileId: string, data: ServiceInput) => {
    const { addOns, enquiryQuestions, ...serviceData } = data;

    return prisma.service.create({
      data: {
        ...serviceData,
        profileId,

        addOns: {
          create: addOns,
        },

        enquiryQuestions: {
          create: enquiryQuestions,
        },
      },
      include: {
        addOns: true,
        enquiryQuestions: true,
      },
    });
  },

  // Update service
  update: (profileId: string, id: string, data: UpdateServiceInput) => {
    return prisma.service.updateMany({
      where: {
        id,
        profileId,
      },
      data,
    });
  },

  // Delete service
  delete: (profileId: string, id: string) => {
    return prisma.service.deleteMany({
      where: {
        id,
        profileId,
      },
    });
  },
};
