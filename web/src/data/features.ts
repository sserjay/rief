import {
  UserRound,
  Search,
  BriefcaseBusiness,
  MessageSquareText,
  FileText,
  CalendarCheck,
} from "lucide-react";

export const FEATURES_DATA = [
  {
    title: "Your professional space.",
    description:
      "Create your own public profile to introduce yourself, showcase your work, highlight your services and give potential customers a place to learn about what you do.",
    icon: UserRound,
    number: "01",
    label: "Professional profiles",
    size: "lg:col-span-2",
  },
  {
    title: "Get discovered.",
    description:
      "Help customers find the right professional through service categories, locations and search. Make it easier for people to discover what you offer.",
    icon: Search,
    number: "02",
    label: "Professional discovery",
    size: "lg:col-span-1",
  },
  {
    title: "Showcase your services.",
    description:
      "Present your services, descriptions, pricing and portfolio in one place. Give customers a clear idea of what you offer before they get in touch.",
    icon: BriefcaseBusiness,
    number: "03",
    label: "Service showcase",
    size: "lg:col-span-1",
  },
  {
    title: "Turn interest into enquiries.",
    description:
      "Let potential customers contact you directly with their requirements, project details, location and photos. Keep every enquiry organised in one place.",
    icon: MessageSquareText,
    number: "04",
    label: "Customer enquiries",
    size: "lg:col-span-2",
  },
  {
    title: "Send clear, professional quotes.",
    description:
      "Create personalised, itemised quotes using your existing services or custom items. Share them with customers through a simple link.",
    icon: FileText,
    number: "05",
    label: "Professional quotes",
    size: "lg:col-span-2",
  },
  {
    title: "From accepted quotes to bookings.",
    description:
      "Once a customer accepts your quote, turn it into a booking and keep track of agreed work, dates and details.",
    icon: CalendarCheck,
    number: "06",
    label: "Booking management",
    size: "lg:col-span-1",
  },
];
