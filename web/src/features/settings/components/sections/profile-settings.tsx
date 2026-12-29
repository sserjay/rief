"use client";

import Heading from "@/components/shared/heading";
import UpdateProfileForm from "../../../profile/components/forms/update-profile-form";
import { useGetCurrentProfile } from "@/features/profile/queries/profile.queries";
import Loading from "@/components/shared/loader";
import ErrorState from "@/components/shared/error-state";

export default function ProfileSettings() {
  const {
    data: profile,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useGetCurrentProfile();

  if (isLoading) return <Loading />;

  if (isError)
    return (
      <ErrorState
        title="Failed to load profile settings"
        description="We couldn't load your profile information. Please try again."
        onRetry={refetch}
        isRetrying={isRefetching}
      />
    );

  if (!profile) return null;

  return (
    <>
      <Heading title="Profile Settings" size="sm" />
      <UpdateProfileForm profile={profile} />
    </>
  );
}
