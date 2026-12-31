import { Clock3, Plus, Sparkles } from "lucide-react";

import type { IService } from "@/features/services/types/service.type";
import CreateEnquiryModal from "../forms/create-enquiry-modal";

interface Props {
  services: IService[];
}

const pricingLabels = {
  FIXED_PRICE: "Fixed price",
  STARTING_FROM: "Starting from",
  HOURLY_RATE: "Per hour",
  PER_UNIT: "Per unit",
};

function formatPrice(rate: number | string) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(Number(rate));
}

export default function PublicProfileServices({ services }: Props) {
  if (services.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed bg-muted/20 px-5 py-12 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Sparkles className="size-6" />
        </div>

        <h3 className="font-semibold">Nothing here just yet</h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
          This professional hasn&apos;t added any services yet. Check back later
          to see what&apos;s available.
        </p>
      </div>
    );
  }

  return (
    <div className="grid items-stretch gap-4">
      {services.map((service) => (
        <article
          key={service.id}
          className="flex h-full flex-col rounded-2xl border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold text-lg leading-snug">
              {service.name}
            </h3>

            <span className="shrink-0 rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              {pricingLabels[service.pricingModel]}
            </span>
          </div>

          {/* Description */}
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {service.description || "No description provided."}
          </p>

          {/* Pricing and duration */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t pt-4">
            <div>
              <p className="text-xs text-muted-foreground">
                {service.pricingModel === "FIXED_PRICE" ? "Price" : "Rate"}
              </p>

              <p className="mt-1 text-lg font-semibold">
                {formatPrice(service.rate)}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock3 className="size-4 shrink-0" />
              <span>{service.duration || "Duration not specified"}</span>
            </div>
          </div>

          {/* Add-ons */}
          <div className="mt-4 flex-1 border-t pt-4">
            <p className="mb-3 text-xs font-medium text-muted-foreground">
              ADD-ONS
            </p>

            {service.addOns.length > 0 ? (
              <div className="space-y-2">
                {service.addOns.map((addOn) => (
                  <div
                    key={addOn.id}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <Plus className="size-3.5 shrink-0 text-muted-foreground" />
                      {addOn.name}
                    </span>

                    <span className="shrink-0 font-medium">
                      {formatPrice(addOn.price)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No additional options available.
              </p>
            )}
          </div>

          {/* Enquiry */}
          <div className="mt-5 border-t pt-4 flex items-center justify-end">
            <CreateEnquiryModal service={service} />
          </div>
        </article>
      ))}
    </div>
  );
}
