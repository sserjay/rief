"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { IProfile } from "../../types/profile.type";
import {
  UpdateProfileInput,
  updateProfileSchema,
} from "../../schemas/profile.schema";
import { useUpdateProfile } from "../../queries/profile.queries";
import { toastError, toastSuccess } from "@/lib/toast";
import BusinessImageUpload from "./profile-image-upload";
import { getErrorMessage } from "@/lib/api-error";
import Heading from "@/components/shared/heading";

interface Props {
  profile: IProfile;
}

export default function UpdateProfileForm({ profile }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors, isDirty, isValid },
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    mode: "onChange",
    defaultValues: {
      name: profile.name,
      handle: profile.handle,
      headline: profile.headline ?? "",
      bio: profile.bio ?? "",
      avatarUrl: profile.avatarUrl ?? "",
      coverUrl: profile.coverUrl ?? "",
      location: profile.location ?? "",
      contactEmail: profile.contactEmail ?? "",
      contactPhone: profile.contactPhone ?? "",
    },
  });

  const avatarUrl = useWatch({
    control,
    name: "avatarUrl",
  });

  const coverUrl = useWatch({
    control,
    name: "coverUrl",
  });

  const { mutate: updateProfile, isPending } = useUpdateProfile();

  const onSubmit = (data: UpdateProfileInput) => {
    updateProfile(data, {
      onSuccess: (updatedProfile) => {
        reset({
          name: updatedProfile.name,
          handle: updatedProfile.handle,
          headline: updatedProfile.headline ?? "",
          bio: updatedProfile.bio ?? "",
          avatarUrl: updatedProfile.avatarUrl ?? "",
          coverUrl: updatedProfile.coverUrl ?? "",
          location: updatedProfile.location ?? "",
          contactEmail: updatedProfile.contactEmail ?? "",
          contactPhone: updatedProfile.contactPhone ?? "",
        });

        toastSuccess("Profile details successfully updated");
      },
      onError: (error) => {
        toastError("Failed to update profile details", getErrorMessage(error));
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Basic information */}
      <div className="space-y-4">
        <Heading
          title="Basic Information"
          description="Manage your public profile name and professional introduction."
          size="xs"
        />
        <div className="grid md:grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="name">Display name</FieldLabel>
            <Input
              id="name"
              placeholder="Enter your display name"
              {...register("name")}
            />
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </Field>

          <Field>
            <FieldLabel htmlFor="handle">Username</FieldLabel>
            <Input
              id="handle"
              placeholder="Choose a username"
              {...register("handle")}
            />
            {errors.handle && <FieldError>{errors.handle.message}</FieldError>}
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="headline">Headline</FieldLabel>
          <Input
            id="headline"
            placeholder="Add a short professional headline"
            {...register("headline")}
          />
          {errors.headline && (
            <FieldError>{errors.headline.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="bio">Bio</FieldLabel>
          <Textarea
            id="bio"
            placeholder="Introduce yourself and describe what you do..."
            className="h-30 resize-none"
            {...register("bio")}
          />
          {errors.bio && <FieldError>{errors.bio.message}</FieldError>}
        </Field>
      </div>

      {/* Contact information */}
      <div className="space-y-4">
        <Heading
          title="Contact Information"
          description="Manage the contact details that customers can use to reach you."
          size="xs"
        />
        <Field>
          <FieldLabel htmlFor="location">Location</FieldLabel>
          <Input
            id="location"
            placeholder="Enter your location"
            {...register("location")}
          />
        </Field>

        <div className="grid md:grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="contactEmail">Contact email</FieldLabel>
            <Input
              id="contactEmail"
              type="email"
              placeholder="Enter your contact email"
              {...register("contactEmail")}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="contactPhone">Contact phone</FieldLabel>
            <Input
              id="contactPhone"
              type="tel"
              placeholder="Enter your contact phone number"
              {...register("contactPhone")}
            />
          </Field>
        </div>
      </div>

      <div className="space-y-4">
        <Heading
          title="Profile Images"
          description="Personalise your profile with an avatar and cover image."
          size="xs"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full">
          <div className="lg:col-span-1">
            <BusinessImageUpload
              label="Profile Avatar"
              description="Square image"
              imageType="avatarUrl"
              value={avatarUrl ?? ""}
              onChange={(url) =>
                setValue("avatarUrl", url, {
                  shouldDirty: true,
                  shouldValidate: true,
                  shouldTouch: true,
                })
              }
            />
          </div>

          <div className="lg:col-span-2">
            <BusinessImageUpload
              label="Profile Cover"
              description="Recommended ratio: 3:1"
              imageType="coverUrl"
              value={coverUrl ?? ""}
              onChange={(url) =>
                setValue("coverUrl", url, {
                  shouldDirty: true,
                  shouldValidate: true,
                  shouldTouch: true,
                })
              }
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 border-t pt-4">
        <Button
          type="button"
          size="lg"
          variant="outline"
          disabled={!isDirty || isPending}
          onClick={() => reset()}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          size="lg"
          disabled={!isDirty || !isValid || isPending}
        >
          {isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
