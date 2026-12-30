import Container from "@/components/shared/container";
import Loading from "@/components/shared/loader";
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
      {/* background grid and header unchanged */}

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
