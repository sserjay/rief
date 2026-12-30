"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth-client";
import { getErrorMessage } from "@/lib/api-error";
import { toastError } from "@/lib/toast";

export default function LogoutButton() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [isLoading, setIsLoading] = useState(false);

  async function handleLogout() {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const { error } = await signOut();

      if (error) {
        toastError("Failed to sign out", getErrorMessage(error));
        return;
      }

      queryClient.clear();

      router.replace("/");
      router.refresh();
    } catch (error) {
      toastError("Failed to sign out", getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      type="button"
      onClick={handleLogout}
      variant="outline"
      className="w-full shrink-0 sm:w-fit"
      disabled={isLoading}
    >
      <LogOut className="size-4" />
      {isLoading ? "Signing out..." : "Sign Out"}
    </Button>
  );
}
