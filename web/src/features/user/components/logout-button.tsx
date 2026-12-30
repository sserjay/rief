"use client";

import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/lib/api-error";
import { signOut } from "@/lib/auth-client";
import { toastError } from "@/lib/toast";
import { useQueryClient } from "@tanstack/react-query";
import { LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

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
        toastError("Failed to logout", getErrorMessage(error));
        return;
      }

      queryClient.clear();

      router.replace("/");
      router.refresh();
    } catch {
      toastError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      onClick={handleLogout}
      variant="destructive"
      className="w-full justify-start"
      disabled={isLoading}
    >
      <LogOutIcon />
      {isLoading ? "Signing out..." : "Sign Out"}
    </Button>
  );
}
