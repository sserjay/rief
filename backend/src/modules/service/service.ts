import { AppError } from "../../plugins/error";
import { profileRepository } from "../profile/repository";
import { serviceRepository } from "./repository";
import type { ServiceInput, UpdateServiceInput } from "./schema";

export const serviceService = {
  // Create service
  async create(userId: string, data: ServiceInput) {
    const profile = await profileRepository.findByUserId(userId);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    return serviceRepository.create(profile.id, data);
  },

  // Get all services
  async getAll(userId: string) {
    const profile = await profileRepository.findByUserId(userId);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    return serviceRepository.findAll(profile.id);
  },

  // Get service by ID
  async getById(userId: string, serviceId: string) {
    const profile = await profileRepository.findByUserId(userId);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    const service = await serviceRepository.findById(profile.id, serviceId);

    if (!service) {
      throw AppError.notFound("Service not found");
    }

    return service;
  },

  // Update service
  async update(userId: string, serviceId: string, data: UpdateServiceInput) {
    const profile = await profileRepository.findByUserId(userId);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    const service = await serviceRepository.findById(profile.id, serviceId);

    if (!service) {
      throw AppError.notFound("Service not found");
    }

    return serviceRepository.update(profile.id, serviceId, data);
  },

  // Delete service
  async delete(userId: string, serviceId: string) {
    const profile = await profileRepository.findByUserId(userId);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    const service = await serviceRepository.findById(profile.id, serviceId);

    if (!service) {
      throw AppError.notFound("Service not found");
    }

    await serviceRepository.delete(profile.id, serviceId);

    return { message: "Service deleted successfully" };
  },
};
