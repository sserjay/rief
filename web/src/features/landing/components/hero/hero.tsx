import Container from "@/components/shared/container";
import BookingPreview from "./booking-preview";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export default function Hero() {
  return (
    <section
      id="overview"
      className="py-16 lg:py-0 relative isolate overflow-hidden"
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[30px_30px] text-foreground/25 mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
      />
      <Container>
        <div className="min-h-screen grid lg:grid-cols-2 gap-8 items-center">
          <div className="w-full">
            <h1 className="text-5xl lg:text-6xl xl:text-6xl 2xl:text-7xl font-semibold tracking-tight leading-tight mb-4">
              From showcasing your work to confirming your next booking.
            </h1>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Create your professional profile on Rief, showcase your services,
              and connect with customers. Turn enquiries into personalised
              quotes and confirmed bookings — all in one place, whether you work
              independently or run a business.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mt-8">
              <Link
                href="/register"
                className={cn(
                  buttonVariants({
                    variant: "default",
                    size: "lg",
                  }),
                  "group h-12 px-6 w-full sm:w-fit text-sm font-medium shadow-sm transition-all hover:shadow-md",
                )}
              >
                Set up your profile
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/discover"
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    size: "lg",
                  }),
                  "group h-12 px-6 w-full sm:w-fit text-sm font-medium transition-all hover:bg-accent",
                )}
              >
                Find professionals
                <Search className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <BookingPreview />
          </div>
        </div>
      </Container>
    </section>
  );
}
