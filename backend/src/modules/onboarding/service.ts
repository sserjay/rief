import type { OnboardingInput } from "./schema";
import { AppError } from "../../plugins/error";
import { organisationRepository } from "../organisation/repository";
import { profileRepository } from "../profile/repository";
import { onboardingRepository } from "./repository";

export const onboardingService = {
  create: async (userId: string, data: OnboardingInput) => {
    const organisation =
      await organisationRepository.findOrganisationByUserId(userId);

    if (organisation) {
      throw AppError.conflict("Organisation already exists");
    }

    const profile = await profileRepository.findProfileByUsername(
      data.profile.handle,
    );

    if (profile) {
      throw AppError.conflict("Handle already taken");
    }

    return onboardingRepository.create(userId, data);
  },
};
