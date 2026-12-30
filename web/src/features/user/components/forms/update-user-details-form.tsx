"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Heading from "@/components/shared/heading";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
  updateUserInfoSchema,
  type UpdateUserInfoInput,
} from "../../schemas/user.schema";
import {
  useUpdateUserName,
  useChangeUserEmail,
} from "../../queries/user.queries";

import { toastDefault, toastError, toastSuccess } from "@/lib/toast";
import { getErrorMessage } from "@/lib/api-error";

interface Props {
  name: string;
  email: string;
}

export default function UpdateUserDetailsForm({ name, email }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isValid },
  } = useForm<UpdateUserInfoInput>({
    resolver: zodResolver(updateUserInfoSchema),
    mode: "onChange",
    defaultValues: { name, email },
  });

  const updateName = useUpdateUserName();
  const changeEmail = useChangeUserEmail();

  const isPending = updateName.isPending || changeEmail.isPending;

  async function onSubmit(data: UpdateUserInfoInput) {
    try {
      let updated = false;

      if (data.name !== name) {
        await updateName.mutateAsync(data.name);
        updated = true;
      }

      if (data.email !== email) {
        await changeEmail.mutateAsync(data.email);
        updated = true;
      }

      if (updated) {
        toastSuccess("Account information updated successfully");
      } else {
        toastDefault("No changes to save");
      }

      reset(data);
    } catch (error) {
      toastError(getErrorMessage(error));
    }
  }

  return (
    <>
      <Heading
        title="Personal Information"
        description="Manage your account name and email address."
        size="xs"
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 border-b pb-4 lg:grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name">Full Name</FieldLabel>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            <FieldError errors={[errors.name]} />
          </Field>

          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">Email Address</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="johndoe@example.com"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            <FieldError errors={[errors.email]} />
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
            {isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </>
  );
}
