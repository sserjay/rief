"use client";

import Logo from "@/components/shared/logo";
import { useUser } from "@/features/auth/queries/user.queries";

export default function DashboardHeader() {
  const { data: user } = useUser();

  if (!user) return null;

  return (
    <header className="border-b">
      <div className="px-4 h-16 flex items-center justify-between gap-4">
        <Logo isAuth={!!user} />
      </div>
    </header>
  );
}
