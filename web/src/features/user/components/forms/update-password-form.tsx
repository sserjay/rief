"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Heading from "@/components/shared/heading";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
  updatePasswordSchema,
  type UpdatePasswordInput,
} from "../../schemas/user.schema";
import { useUpdatePassword } from "../../queries/user.queries";

import { toastError, toastSuccess } from "@/lib/toast";
import { getErrorMessage } from "@/lib/api-error";

export default function UpdatePasswordForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isValid },
  } = useForm<UpdatePasswordInput>({
    resolver: zodResolver(updatePasswordSchema),
    mode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
    },
  });

  const { mutateAsync, isPending } = useUpdatePassword();

  async function onSubmit(data: UpdatePasswordInput) {
    try {
      await mutateAsync(data);

      toastSuccess("Password updated successfully");
      reset();
    } catch (error) {
      toastError(getErrorMessage(error));
    }
  }

  return (
    <>
      <Heading
        title="Password & Security"
        description="Update your password to keep your account secure."
        size="xs"
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 border-b pb-4 lg:grid-cols-2">
          <Field data-invalid={!!errors.newPassword}>
            <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
            <Input
              id="newPassword"
              type="password"
              placeholder="••••••••"
              aria-invalid={!!errors.newPassword}
              {...register("newPassword")}
            />
            <FieldError errors={[errors.newPassword]} />
          </Field>

          <Field data-invalid={!!errors.currentPassword}>
            <FieldLabel htmlFor="currentPassword">Current Password</FieldLabel>
            <Input
              id="currentPassword"
              type="password"
              placeholder="••••••••"
              aria-invalid={!!errors.currentPassword}
              {...register("currentPassword")}
            />
            <FieldError errors={[errors.currentPassword]} />
          </Field>
        </div>

        <div className="flex w-full justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="lg"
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
            {isPending ? "Updating..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </>
  );
}
