"use client";

import Logo from "@/components/shared/logo";
import ViewPublicProfileButton from "@/features/profile/components/public-profile/view-public-profile-button";
import { useGetCurrentProfile } from "@/features/profile/queries/profile.queries";
import { useUser } from "@/features/user/queries/user.queries";

export default function DashboardHeader() {
  const { data: user, isPending: isUserPending } = useUser();
  const { data: profile, isPending: isProfilePending } = useGetCurrentProfile();

  const isPending = isUserPending || isProfilePending;

  if (isPending) {
    return <header className="h-16 animate-pulse border-b" />;
  }

  if (!user || !profile) return null;

  return (
    <header className="border-b">
      <div className="flex h-16 items-center justify-between gap-4 px-4">
        <Logo isAuth={!!user} />
        <ViewPublicProfileButton profileHandle={profile.handle} />
      </div>
    </header>
  );
}
