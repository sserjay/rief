import Loading from "@/components/shared/loader";
import UpdateServiceForm from "@/features/services/components/forms/update-service-form";

import { Suspense } from "react";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function ServicePage({ params }: Props) {
  return (
    <Suspense fallback={<Loading fullScreen />}>
      <ServicePageContent params={params} />
    </Suspense>
  );
}

async function ServicePageContent({ params }: Props) {
  const { id } = await params;

  return <UpdateServiceForm id={id} />;
}
