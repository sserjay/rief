import { BriefcaseBusiness, UserRound } from "lucide-react";

export const PROFILE_TYPES = [
  {
    type: "PERSONAL",
    title: "Individual",
    description:
      "I'm an independent professional offering services to clients.",
    icon: UserRound,
  },
  {
    type: "BUSINESS",
    title: "Business",
    description: "I'm creating a profile for my company or service business.",
    icon: BriefcaseBusiness,
  },
] as const;
