import type { UpdateProfileInput } from "./schema";
import { AppError } from "../../plugins/error";
import { profileRepository } from "./repository";
import { organisationRepository } from "../organisation/repository";

export const profileService = {
  getPublicProfile: async (handle: string) => {
    const profile = await profileRepository.findProfileByUsername(handle);

    if (!profile) {
      throw AppError.notFound("Profile not found");
    }

    return profile;
  },

  updateProfile: async (userId: string, data: UpdateProfileInput) => {
    const organisation =
      await organisationRepository.findOrganisationByUserId(userId);

    if (!organisation) {
      throw AppError.notFound("Organisation not found");
    }

    if (!organisation.profile) {
      throw AppError.notFound("Profile not found");
    }

    if (data.handle && data.handle !== organisation.profile.handle) {
      const existingProfile = await profileRepository.findProfileByUsername(
        data.handle,
      );

      if (existingProfile) {
        throw AppError.conflict("Handle already taken");
      }
    }

    return profileRepository.updateProfile(organisation.id, data);
  },
};
