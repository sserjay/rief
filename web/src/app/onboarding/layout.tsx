import Container from "@/components/shared/container";
import Loading from "@/components/shared/loader";
import Logo from "@/components/shared/logo";
import { ModeToggle } from "@/components/shared/mode-toggle";
import { requireOnboarding } from "@/lib/session";
import { Suspense } from "react";

interface Props {
  children: React.ReactNode;
}

async function OnboardingGate({ children }: Props) {
  await requireOnboarding();
  return children;
}

export default function OnboardingLayout({ children }: Props) {
  return (
    <div className="relative flex min-h-svh flex-col">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[25px_25px] text-foreground/25 mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
      />

      <header>
        <Container>
          <div className="flex h-16 items-center justify-between">
            <Logo />
            <ModeToggle />
          </div>
        </Container>
      </header>

      <main className="flex flex-1 items-center justify-center">
        <Container>
          <div className="flex items-center justify-center py-8">
            <Suspense fallback={<Loading fullScreen />}>
              <OnboardingGate>{children}</OnboardingGate>
            </Suspense>
          </div>
        </Container>
      </main>
    </div>
  );
}
