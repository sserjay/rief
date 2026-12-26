import SiteHeaderNavbar from "./site-header-navbar";

import Container from "@/components/shared/container";
import Logo from "@/components/shared/logo";
import { Suspense } from "react";
import SiteHeaderCTA from "./site-header-cta";
import { Skeleton } from "@/components/ui/skeleton";

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Logo />

            <nav className="hidden sm:flex">
              <SiteHeaderNavbar />
            </nav>
          </div>

          <Suspense
            fallback={
              <div className="flex flex-col gap-2 items-end">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-24" />
              </div>
            }
          >
            <SiteHeaderCTA />
          </Suspense>
        </div>
      </Container>
    </header>
  );
}
