"use client";

import { useUpdateProfileType } from "../../queries/profile.queries";
import { PROFILE_TYPES } from "../../data/profile-types";
import { toastError, toastSuccess } from "@/lib/toast";
import { getErrorMessage } from "@/lib/api-error";
import Heading from "@/components/shared/heading";

interface Props {
  selectedType: "PERSONAL" | "BUSINESS";
}

export default function UpdateProfileTypeForm({ selectedType }: Props) {
  const { mutate, isPending } = useUpdateProfileType();

  function handleTypeChange(type: "PERSONAL" | "BUSINESS") {
    if (type === selectedType || isPending) return;

    mutate(
      { type },
      {
        onSuccess: () => {
          toastSuccess("Profile type updated successfully");
        },
        onError: (error) => {
          toastError(getErrorMessage(error));
        },
      },
    );
  }

  return (
    <>
      <Heading
        title="Account Type"
        description="Choose how you want to present yourself on Rief."
        size="xs"
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {PROFILE_TYPES.map(({ type, title, description, icon: Icon }) => {
          const isSelected = selectedType === type;

          return (
            <button
              key={type}
              type="button"
              disabled={isPending}
              onClick={() => handleTypeChange(type)}
              aria-pressed={isSelected}
              className={`flex min-h-48 flex-col items-start gap-4 rounded-xl border p-4 text-left transition-colors hover:border-primary hover:bg-muted/40 disabled:pointer-events-none disabled:opacity-60 ${
                isSelected ? "border-primary bg-primary/5" : "border-border"
              }`}
            >
              <div className="flex justify-between w-full items-start">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-5" />
                </div>
                {isSelected && (
                  <span className="text-xs font-medium text-primary bg-primary/5 border border-primary/15 px-2 py-1 rounded-md block">
                    Selected
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <h2 className="font-semibold">{title}</h2>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}
