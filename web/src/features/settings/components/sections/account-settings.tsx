"use client";

import ErrorState from "@/components/shared/error-state";
import Heading from "@/components/shared/heading";
import Loading from "@/components/shared/loader";
import UpdateProfileTypeForm from "@/features/profile/components/forms/update-profile-type-form";
import UpdatePasswordForm from "@/features/user/components/forms/update-password-form";
import UpdateUserDetailsForm from "@/features/user/components/forms/update-user-details-form";
import { useUser } from "@/features/user/queries/user.queries";

export default function AccountSettings() {
  const { data: user, isLoading, isError, refetch, isRefetching } = useUser();

  if (isLoading) return <Loading />;

  if (isError)
    return (
      <ErrorState
        title="Failed to load account settings"
        description="We couldn't load your account information. Please try again."
        onRetry={refetch}
        isRetrying={isRefetching}
      />
    );

  if (!user) return null;

  return (
    <>
      <Heading title="Account Settings" size="sm" />
      <div className="space-y-4">
        <UpdateUserDetailsForm name={user.name} email={user.email} />
        <UpdateProfileTypeForm />
        <UpdatePasswordForm />
      </div>
    </>
  );
}
