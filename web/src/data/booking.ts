import { Check, Calendar, Share2, CheckCircle2, UserRound } from "lucide-react";

export const BOOKING_STAGES = [
  {
    id: "shared",
    status: "Shared",
    title: "Brightside Studio · Portrait session",
    duration: "60 mins",
    location: "At studio",
    sentVia: "Link sent via WhatsApp",
    price: 85,
    description: "Service link shared with customer",
    icon: Share2,
  },
  {
    id: "requested",
    status: "Requested",
    customer: "Sam Taylor",
    description: "Sam Taylor requested Tue at 10:00",
    detail: "No account needed · Sent in 30 seconds",
    icon: UserRound,
  },
  {
    id: "approved",
    status: "Approved",
    action: "You tapped Approve",
    description: "No calendar clash · Confirmation sent",
    icon: Check,
  },
  {
    id: "booked",
    status: "Booked",
    date: "Tue 22 Dec",
    time: "10:00",
    price: "£85.00",
    description: "Both sides confirmed",
    detail: "Payment arranged directly",
    icon: Calendar,
  },
  {
    id: "done",
    status: "Done",
    action: "Appointment marked as done",
    description: "Job thread complete",
    detail: "Saved to client history",
    icon: CheckCircle2,
  },
] as const;
