import { cn } from "cn";
import Container from "../shared/container";
import { FEATURES_DATA } from "@/data/features";
import Heading from "../shared/heading";

export default function Features() {
  return (
    <section id="features" className="py-16">
      <Container>
        <Heading
          title="Everything you need to get discovered and get booked."
          description="Build your professional presence, showcase your services, connect with customers and turn enquiries into confirmed bookings — all in one place."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES_DATA.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-2xl border bg-card p-4 lg:p-8",
                  "transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md",
                  feature.size,
                )}
              >
                {/* Decorative background */}
                <div className="pointer-events-none absolute -right-24 -top-24 size-52 rounded-full bg-primary/5 blur-2xl transition-all duration-500 group-hover:bg-primary/10" />

                <div className="relative flex items-center justify-between mb-8">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border bg-accent/15 border-accent shadow-xs">
                    <Icon className="size-5 shrink-0 text-primary" />
                  </div>

                  <span className="font-mono text-sm text-muted-foreground/60">
                    / {feature.number}
                  </span>
                </div>

                <div className="relative">
                  <span className="text-xs font-medium uppercase tracking-wider text-primary mb-2 block">
                    {feature.label}
                  </span>

                  <h3 className="mb-4 text-2xl font-semibold tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="leading-relaxed text-muted-foreground max-w-xl">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
