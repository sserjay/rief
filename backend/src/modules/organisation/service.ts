import { AppError } from "../../plugins/error";
import { organisationRepository } from "./repository";
import type { UpdateOrganisationInput } from "./schema";

export const organisationService = {
  getCurrentOgranisation: async (userId: string) => {
    const organisation =
      await organisationRepository.findOrganisationByUserId(userId);

    if (!organisation) {
      throw AppError.notFound("Organisation not found");
    }

    return organisation;
  },

  updateOrganisation: async (userId: string, data: UpdateOrganisationInput) => {
    const organisation =
      await organisationRepository.findOrganisationByUserId(userId);

    if (!organisation) {
      throw AppError.notFound("Organisation not found");
    }

    return organisationRepository.updateOrganisation(organisation.id, data);
  },
  deleteOrganisation: async (userId: string) => {
    const organisation =
      await organisationRepository.findOrganisationByUserId(userId);

    if (!organisation) {
      throw AppError.notFound("Organisation not found");
    }

    await organisationRepository.deleteOrganisation(userId);

    return {
      message: "Organisation deleted successfully",
    };
  },
};
