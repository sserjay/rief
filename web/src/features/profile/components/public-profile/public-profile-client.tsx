"use client";

import { getErrorMessage } from "@/lib/api-error";
import { useGetPublicProfile } from "../../queries/profile.queries";

import Loading from "@/components/shared/loader";
import Container from "@/components/shared/container";

import PublicProfileHeader from "./public-profile-header";
import PublicProfileSidebar from "./public-profile-sidebar";
import PublicProfileServices from "./public-profile-services";
import PublicProfileReviews from "./public-profile-reviews";
import PublicProfileEnquiry from "./public-profile-enquiry";

interface Props {
  handle: string;
}

export default function PublicProfileClient({ handle }: Props) {
  const {
    data: profile,
    isPending,
    isError,
    error,
  } = useGetPublicProfile(handle);

  if (isPending) return <Loading fullScreen />;

  if (isError) {
    console.error("Public profile error:", getErrorMessage(error));

    return (
      <main className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-xl font-semibold">Profile unavailable</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This profile couldn&apos;t be loaded. Please try again later.
          </p>
        </div>
      </main>
    );
  }

  if (!profile) return null;

  return (
    <main className="min-h-screen py-8">
      <Container>
        <PublicProfileHeader profile={profile} />

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="min-w-0 space-y-4 lg:col-span-2">
            <PublicProfileServices />
            <PublicProfileReviews />
          </div>

          <aside className="space-y-4">
            <PublicProfileEnquiry />
            <PublicProfileSidebar
              email={profile.contactEmail ?? ""}
              phone={profile.contactPhone}
            />
          </aside>
        </div>
      </Container>
    </main>
  );
}
