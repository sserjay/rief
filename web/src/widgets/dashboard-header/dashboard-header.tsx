"use client";

import Logo from "@/components/shared/logo";
import { Skeleton } from "@/components/ui/skeleton";
import { UserActions } from "@/features/user/components/user-actions";
import { useUser } from "@/features/user/queries/user.queries";

export default function DashboardHeader() {
  const { data: user, isPending } = useUser();

  return (
    <header className="border-b">
      <div className="px-4 h-16 flex items-center justify-between gap-4">
        <Logo isAuth={!!user} />
        <div className="flex items-center gap-2">
          {isPending ? (
            <Skeleton className="size-8 shrink-0 rounded-full" />
          ) : (
            user && <UserActions user={user} />
          )}
        </div>
      </div>
    </header>
  );
}
