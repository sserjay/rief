import Container from "../shared/container";
import { Button } from "../ui/button";
import { Check } from "lucide-react";
import { cn } from "cn";
import { PRICING_DATA } from "@/data/pricing";
import Heading from "../shared/heading";

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 bg-sidebar">
      <Container>
        <Heading
          title="Simple pricing. No hidden fees."
          description="Everything you need to manage your services, send professional quotes and get more jobs booked. Choose a plan that works for your business."
        />

        <div className="grid sm:grid-cols-2 w-full gap-8 sm:gap-4 mb-8">
          {PRICING_DATA.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "group relative flex h-full flex-col overflow-hidden p-4 sm:p-8 rounded-2xl border bg-card shadow",
                "transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
                plan.featured ? "border-primary/80" : "hover:border-primary/40",
              )}
            >
              {/* Decorative background */}
              <div className="pointer-events-none absolute -left-48 -top-48 size-96 rounded-full bg-primary/5 blur-[100px] transition-all duration-700 group-hover:bg-primary/10" />

              {/* Card content */}
              <div className="relative flex h-full flex-col">
                <div className="mb-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-2xl font-semibold">{plan.name}</h3>

                    {plan.featured && (
                      <span className="rounded-sm bg-accent px-3 py-1 text-xs font-semibold text-primary whitespace-nowrap">
                        Most popular
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                <div className="mb-4">
                  <span className="text-4xl font-bold tracking-tight">
                    {plan.priceLabel}
                  </span>

                  <span className="text-sm text-muted-foreground ml-2">
                    {plan.period}
                  </span>
                </div>

                <div className="border-t pt-4 mb-4">
                  <p className="font-medium mb-4">What&apos;s included</p>

                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={cn(
                          "flex items-start gap-2 text-sm",
                          plan.featured
                            ? "text-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        <Check
                          className={cn(
                            "size-5 shrink-0 p-0.5 rounded-full border",
                            plan.featured
                              ? "text-primary bg-primary/10"
                              : "text-muted-foreground bg-accent/10",
                          )}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  className="w-full mt-auto"
                  size="lg"
                  variant={plan.featured ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          No commission on bookings. No hidden fees.
        </p>
      </Container>
    </section>
  );
}
