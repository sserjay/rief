"use client";

import ErrorState from "@/components/shared/error-state";
import Heading from "@/components/shared/heading";
import Loading from "@/components/shared/loader";
import UpdateProfileTypeForm from "@/features/profile/components/forms/update-profile-type-form";
import { useGetCurrentProfile } from "@/features/profile/queries/profile.queries";
import UpdatePasswordForm from "@/features/user/components/forms/update-password-form";
import UpdateUserDetailsForm from "@/features/user/components/forms/update-user-details-form";
import { useUser } from "@/features/user/queries/user.queries";

export default function AccountSettings() {
  const userQuery = useUser();
  const profileQuery = useGetCurrentProfile();

  if (userQuery.isLoading || profileQuery.isLoading) {
    return <Loading />;
  }

  if (userQuery.isError || profileQuery.isError) {
    return (
      <ErrorState
        title="Failed to load account settings"
        description="We couldn't load your account information. Please try again."
        onRetry={() => {
          userQuery.refetch();
          profileQuery.refetch();
        }}
        isRetrying={userQuery.isRefetching || profileQuery.isRefetching}
      />
    );
  }

  if (!userQuery.data || !profileQuery.data) return null;

  return (
    <>
      <Heading title="Account Settings" size="sm" />
      <div className="space-y-8">
        <UpdateUserDetailsForm
          name={userQuery.data.name}
          email={userQuery.data.email}
        />
        <UpdateProfileTypeForm selectedType={profileQuery.data.type} />
        <UpdatePasswordForm />
      </div>
    </>
  );
}
