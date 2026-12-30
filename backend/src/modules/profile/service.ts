import { AppError } from "../../plugins/error";
import { profileRepository } from "./repository";

import {
  ProfileInput,
  UpdateProfileInput,
  UpdateProfileTypeInput,
} from "./schema";

export const profileService = {
  // Get public profile
  getPublic: async (handle: string) => {
    const profile = await profileRepository.findByhandle(handle);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    return profile;
  },

  // Get private profile
  getCurrent: async (userId: string) => {
    const profile = await profileRepository.findByUserId(userId);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    return profile;
  },

  // Create profile
  create: async (userId: string, data: ProfileInput) => {
    const existingProfile = await profileRepository.findByUserId(userId);

    if (existingProfile) {
      throw AppError.conflict("Profile already exists");
    }

    const existingHandle = await profileRepository.findByhandle(data.handle);

    if (existingHandle) {
      throw AppError.conflict("This handle is already taken");
    }

    return profileRepository.create(userId, data);
  },

  // Update profile
  update: async (userId: string, data: UpdateProfileInput) => {
    const profile = await profileRepository.findByUserId(userId);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    if (data.handle && data.handle !== profile.handle) {
      const existingProfile = await profileRepository.findByhandle(data.handle);

      if (existingProfile) {
        throw AppError.conflict("Handle is already taken");
      }
    }

    return profileRepository.update(profile.id, data);
  },

  // Update profile type
  updateType: async (userId: string, data: UpdateProfileTypeInput) => {
    const profile = await profileRepository.findByUserId(userId);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    if (profile.type === data.type) {
      throw AppError.badRequest("Profile already has this type");
    }

    return profileRepository.updateType(profile.id, data);
  },

  // Delete profile
  delete: async (userId: string) => {
    const profile = await profileRepository.findByUserId(userId);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    await profileRepository.delete(profile.id);

    return {
      message: "Profile has been deleted",
    };
  },
};
