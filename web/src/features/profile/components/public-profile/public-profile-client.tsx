"use client";

import { useGetPublicProfile } from "../../queries/profile.queries";

import Loading from "@/components/shared/loader";
import Container from "@/components/shared/container";

import PublicProfileHeader from "./public-profile-header";
import PublicProfileSidebar from "./public-profile-sidebar";
import PublicProfileServices from "./public-profile-services";
import PublicProfileReviews from "./public-profile-reviews";
import PublicProfileEnquiry from "./public-profile-enquiry";
import { notFound } from "next/navigation";

interface Props {
  handle: string;
}

export default function PublicProfileClient({ handle }: Props) {
  const { data: profile, isPending, isError } = useGetPublicProfile(handle);

  if (isPending) return <Loading fullScreen />;

  if (isError || !profile) {
    notFound();
  }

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
