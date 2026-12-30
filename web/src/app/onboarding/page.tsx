"use client";

import { useState } from "react";
import CreateProfileForm from "@/features/profile/components/forms/create-profile-form";
import Heading from "@/components/shared/heading";

const STEPS = {
  1: {
    title: "Set up your profile",
    description:
      "First, choose how you want to present yourself on Rief. You can create a personal profile or represent your business.",
  },
  2: {
    title: "Tell us about yourself",
    description:
      "Add a few details to introduce yourself to potential clients. You can always update your profile later.",
  },
} as const;

export default function OnboardingPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const content = STEPS[step];

  return (
    <div className="flex w-full max-w-5xl flex-col justify-center rounded-xl border bg-card p-4 shadow md:p-6 xl:p-8">
      <Heading
        title={content.title}
        description={content.description}
        size="sm"
      />
      <CreateProfileForm step={step} onStepChange={setStep} />
    </div>
  );
}
