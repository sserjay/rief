import Link from "next/link";
import { ArrowLeft, ArrowUpRight, SearchX } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/shared/container";
import { cn } from "cn";

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[30px_30px] text-foreground/25 mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
      />

      <Container className="flex flex-col items-center text-center">
        <div className="relative mb-8 flex size-24 items-center justify-center rounded-3xl border bg-card shadow-sm">
          <SearchX className="size-10 text-muted-foreground" />

          <span className="absolute -right-3 -top-3 flex size-10 items-center justify-center rounded-xl border bg-background text-xs font-semibold shadow-sm">
            404
          </span>
        </div>

        <p className="mb-2 text-sm font-medium tracking-widest text-primary uppercase">
          Page not found
        </p>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl mb-4">
          Looks like you&apos;ve
          <br />
          lost your way.
        </h1>

        <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-base mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved. Let&apos;s get you back on track.
        </p>
        <div className="flex w-full max-w-sm flex-col gap-2 sm:w-auto sm:max-w-none sm:flex-row">
          <Link
            href="/"
            className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
          >
            <ArrowLeft className="size-4" />
            Back to home
          </Link>

          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "w-full sm:w-auto",
            )}
          >
            Go to dashboard
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </Container>
    </main>
  );
}
