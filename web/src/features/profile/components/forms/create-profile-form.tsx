"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { profileSchema, type ProfileInput } from "../../schemas/profile.schema";
import { useCreateProfile } from "../../queries/profile.queries";
import { toastError, toastSuccess } from "@/lib/toast";
import { getErrorMessage } from "@/lib/api-error";

interface CreateProfileFormProps {
  step: 1 | 2;
  onStepChange: (step: 1 | 2) => void;
}

const PROFILE_TYPES = [
  {
    type: "PERSONAL",
    title: "Individual",
    description:
      "I'm an independent professional offering services to clients.",
    icon: UserRound,
  },
  {
    type: "BUSINESS",
    title: "Business",
    description: "I'm creating a profile for my company or service business.",
    icon: BriefcaseBusiness,
  },
] as const;

export default function CreateProfileForm({
  step,
  onStepChange,
}: CreateProfileFormProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors, isValid },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      handle: "",
      headline: "",
      type: "PERSONAL",
      bio: "",
      avatarUrl: "",
      coverUrl: "",
      location: "",
      contactEmail: "",
      contactPhone: "",
    },
  });

  const handle = useWatch({
    control,
    name: "handle",
  });

  const { mutate: createProfile, isPending } = useCreateProfile();
  const selectedType = getValues("type");

  function onSubmit(data: ProfileInput) {
    createProfile(data, {
      onSuccess: () => {
        toastSuccess("Welcome to Rief!");
        router.push("/dashboard");
      },
      onError: (error) => {
        toastError("Failed to create profile", getErrorMessage(error));
      },
    });
  }

  return (
    <>
      {step === 1 ? (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {PROFILE_TYPES.map(({ type, title, description, icon: Icon }) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setValue("type", type, { shouldValidate: true });
                  onStepChange(2);
                }}
                className={`flex min-h-48 flex-col items-start gap-4 rounded-xl border p-5 text-left transition-colors hover:border-primary hover:bg-muted/40 ${
                  selectedType === type
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-5" />
                </div>

                <div className="space-y-1">
                  <h2 className="font-semibold">{title}</h2>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between border-t pt-4">
            <p className="text-sm text-muted-foreground">Step 1 of 2</p>

            <Button
              type="button"
              size="lg"
              disabled={!selectedType}
              onClick={() => onStepChange(2)}
            >
              Continue
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="name">
                {selectedType === "BUSINESS" ? "Business name" : "Your name"}
              </FieldLabel>
              <Input
                id="name"
                placeholder={
                  selectedType === "BUSINESS" ? "Acme Studio" : "Alex Smith"
                }
                aria-invalid={!!errors.name}
                {...register("name")}
              />
              <FieldError errors={[errors.name]} />
            </Field>

            <Field data-invalid={!!errors.handle}>
              <FieldLabel htmlFor="handle">Profile handle</FieldLabel>
              <div className="relative">
                <Input
                  id="handle"
                  placeholder="your-name"
                  aria-invalid={!!errors.handle}
                  {...register("handle")}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none">
                  https://rief.co.uk/{handle}
                </span>
              </div>
              <FieldError errors={[errors.handle]} />
            </Field>

            <Field data-invalid={!!errors.headline}>
              <FieldLabel htmlFor="headline">
                Headline{" "}
                <span className="text-muted-foreground">(optional)</span>
              </FieldLabel>
              <Input
                id="headline"
                placeholder="e.g. Freelance photographer in London"
                aria-invalid={!!errors.headline}
                {...register("headline")}
              />
              <FieldError errors={[errors.headline]} />
            </Field>

            <Field data-invalid={!!errors.bio}>
              <FieldLabel htmlFor="bio">
                Bio <span className="text-muted-foreground">(optional)</span>
              </FieldLabel>
              <Textarea
                id="bio"
                placeholder="Tell potential clients a little about what you do..."
                className="resize-none h-30"
                aria-invalid={!!errors.bio}
                {...register("bio")}
              />
              <FieldError errors={[errors.bio]} />
            </Field>

            <Field data-invalid={!!errors.location}>
              <FieldLabel htmlFor="location">
                Location{" "}
                <span className="text-muted-foreground">(optional)</span>
              </FieldLabel>
              <Input
                id="location"
                placeholder="e.g. London, United Kingdom"
                aria-invalid={!!errors.location}
                {...register("location")}
              />
              <FieldError errors={[errors.location]} />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={!!errors.contactEmail}>
                <FieldLabel htmlFor="contactEmail">Contact email</FieldLabel>
                <Input
                  id="contactEmail"
                  type="email"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.contactEmail}
                  {...register("contactEmail")}
                />
                <FieldError errors={[errors.contactEmail]} />
              </Field>

              <Field data-invalid={!!errors.contactPhone}>
                <FieldLabel htmlFor="contactPhone">
                  Contact phone{" "}
                  <span className="text-muted-foreground">(optional)</span>
                </FieldLabel>
                <Input
                  id="contactPhone"
                  type="tel"
                  placeholder="+44 7000 000000"
                  aria-invalid={!!errors.contactPhone}
                  {...register("contactPhone")}
                />
                <FieldError errors={[errors.contactPhone]} />
              </Field>
            </div>
          </div>

          <div className="flex items-center justify-between border-t pt-4">
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={() => onStepChange(1)}
              disabled={isPending}
            >
              <ArrowLeft className="mr-2 size-4" />
              Back
            </Button>

            <Button type="submit" size="lg" disabled={!isValid || isPending}>
              {isPending ? "Creating profile..." : "Create profile"}
            </Button>
          </div>
        </form>
      )}
    </>
  );
}
