"use client";

import Link from "next/link";
import { Clock3, Eye, EyeOff, Layers3, Plus } from "lucide-react";

import { useGetCurrentServices } from "../queries/service.queries";

import Loading from "@/components/shared/loader";
import ErrorState from "@/components/shared/error-state";
import CreateServiceModal from "./forms/create-service-modal";

// How each pricing model reads around the number
const pricingCopy = {
  FIXED_PRICE: { before: "Fixed price", after: "" },
  STARTING_FROM: { before: "Starting from", after: "" },
  HOURLY_RATE: { before: "Hourly rate", after: "/ hour" },
  PER_UNIT: { before: "Unit price", after: "/ unit" },
};

const currency = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

export default function ServicesContent() {
  const {
    data: services,
    isLoading,
    isError,
    isRefetching,
    refetch,
  } = useGetCurrentServices();

  if (isLoading) return <Loading />;

  if (isError) {
    return (
      <ErrorState
        title="Failed to load services"
        description="We couldn't load your services information. Please try again."
        onRetry={refetch}
        isRetrying={isRefetching}
      />
    );
  }

  if (!services?.length) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed bg-muted/20 px-5 py-12 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Layers3 className="size-6" />
        </div>
        <h3 className="font-semibold text-lg mb-2">No services yet</h3>
        <p className="mb-4 max-w-sm text-sm leading-6 text-muted-foreground">
          Start building your service catalogue. Add your first service to
          showcase what you offer.
        </p>
        <CreateServiceModal />
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => {
        const pricing = pricingCopy[service.pricingModel];
        const addOnCount = service.addOns.length;
        const VisibilityIcon = service.isPublic ? Eye : EyeOff;

        return (
          <Link
            key={service.id}
            href={`/services/${service.id}`}
            className="group flex min-h-64 flex-col rounded-xl border bg-card transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <div className="flex-1 p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="line-clamp-2 text-lg font-semibold leading-snug tracking-tight group-hover:text-primary">
                  {service.name}
                </h3>
                <span
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                    service.isPublic
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <VisibilityIcon className="size-3.5" />
                  {service.isPublic ? "Public" : "Private"}
                </span>
              </div>

              <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                {service.description || "No description provided."}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span className="flex border px-2 py-0.5 bg-muted rounded-md items-center gap-1.5">
                  <Clock3 className="size-3.5" />
                  {service.duration || "Duration not set"}
                </span>
                {addOnCount > 0 && (
                  <span className="flex border px-2 py-0.5 bg-muted rounded-md items-center gap-1.5">
                    <Plus className="size-3.5" />
                    {addOnCount} {addOnCount === 1 ? "add-on" : "add-ons"}
                  </span>
                )}
              </div>
            </div>

            <div className="mx-5 border-t py-4">
              <p className="text-xs text-muted-foreground">{pricing.before}</p>
              <p className="mt-0.5 text-2xl font-semibold tabular-nums tracking-tight">
                {currency.format(Number(service.rate))}
                {pricing.after && (
                  <span className="ml-1.5 text-sm font-normal text-muted-foreground">
                    {pricing.after}
                  </span>
                )}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
