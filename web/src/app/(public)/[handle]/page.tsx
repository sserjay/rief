import Loading from "@/components/shared/loader";
import PublicProfileClient from "@/features/profile/components/public-profile/public-profile-client";

import { Suspense } from "react";

interface Props {
  params: Promise<{
    handle: string;
  }>;
}

export default function PublicProfilePage({ params }: Props) {
  return (
    <Suspense fallback={<Loading fullScreen />}>
      <ProfilePageContent params={params} />
    </Suspense>
  );
}

async function ProfilePageContent({ params }: Props) {
  const { handle } = await params;

  return <PublicProfileClient handle={handle} />;
}
