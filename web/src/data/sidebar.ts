import {
  BriefcaseBusiness,
  FileText,
  CalendarDays,
  Users,
  Home,
  Settings,
} from "lucide-react";

export const SIDEBAR_DATA = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    label: "Services",
    href: "/services",
    icon: BriefcaseBusiness,
  },
  {
    label: "Inquiries",
    href: "/inquiries",
    icon: FileText,
  },
  {
    label: "Customers",
    href: "/customers",
    icon: Users,
  },
  {
    label: "Bookings",
    href: "/bookings",
    icon: CalendarDays,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
] as const;
