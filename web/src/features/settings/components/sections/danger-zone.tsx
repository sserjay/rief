"use client";

import { LogOut, Trash2 } from "lucide-react";

import Heading from "@/components/shared/heading";
import { Separator } from "@/components/ui/separator";
import LogoutButton from "@/features/user/components/logout-button";
import DeleteAccountModal from "@/features/user/components/delete-account-modal";

export default function DangerZone() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <Heading
          title="Danger Zone"
          description="Manage sensitive account actions. Some of these actions cannot be undone."
          size="xs"
        />

        <div className="flex flex-col gap-4 rounded-xl border border-destructive/25 bg-destructive/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
              <Trash2 className="size-5" />
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-destructive">Delete Account</h3>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                Permanently delete your account and associated profile data.
                This action cannot be undone.
              </p>
            </div>
          </div>

          <DeleteAccountModal />
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-4 sm:flex-row sm:items-center bg-card rounded-xl border p-4 sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <LogOut className="size-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">Sign Out</h3>
            <p className="text-sm text-muted-foreground">
              Sign out of your Rief account on this device.
            </p>
          </div>
        </div>

        <LogoutButton />
      </section>
    </div>
  );
}
