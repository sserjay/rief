import { CalendarDays, Clock3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import type { IService } from "@/features/services/types/service.type";

interface Props {
  service: IService;
}

function formatPrice(rate: number | string) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(Number(rate));
}

export default function CreateEnquiryModal({ service }: Props) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="w-full md:w-fit" size="lg">
            Select service
          </Button>
        }
      />

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Send an enquiry</DialogTitle>
          <DialogDescription>
            Tell us what you need and we&apos;ll get back to you.
          </DialogDescription>
        </DialogHeader>

        {/* Selected service */}
        <div className="rounded-xl border bg-muted/20 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                SELECTED SERVICE
              </p>

              <h3 className="mt-1 font-semibold">{service.name}</h3>
            </div>

            <span className="shrink-0 rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              {service.pricingModel.replaceAll("_", " ")}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between border-t pt-3">
            <span className="text-sm text-muted-foreground">
              {service.pricingModel === "FIXED_PRICE" ? "Price" : "Rate"}
            </span>

            <span className="font-semibold">{formatPrice(service.rate)}</span>
          </div>

          {service.duration && (
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Duration</span>

              <span className="flex items-center gap-1.5 text-sm">
                <Clock3 className="size-3.5 text-muted-foreground" />
                {service.duration}
              </span>
            </div>
          )}
        </div>

        {/* Enquiry form */}
        <div className="flex flex-col items-center rounded-xl border border-dashed bg-muted/30 px-5 py-10 text-center">
          <CalendarDays className="mb-3 size-8 text-muted-foreground" />

          <h3 className="font-medium">Enquiry form</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Insert enquiry form here
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
