"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { deleteUser } from "@/lib/auth-client";
import { toastError, toastSuccess } from "@/lib/toast";
import { getErrorMessage } from "@/lib/api-error";

export default function DeleteAccountModal() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleDeleteAccount() {
    try {
      setIsLoading(true);

      const { error } = await deleteUser();

      if (error) {
        getErrorMessage(error);
        return;
      }

      toastSuccess("Account deleted successfully");
      router.replace("/");
    } catch (error) {
      toastError("Failed to delete account", getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button variant="destructive" className="shrink-0">
            <Trash2 className="size-4" />
            Delete Account
          </Button>
        }
      />

      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive">
            <Trash2 className="size-5" />
          </AlertDialogMedia>

          <AlertDialogTitle>Delete your account?</AlertDialogTitle>

          <AlertDialogDescription>
            This action is permanent and cannot be undone. Your account and
            associated data will be deleted. Are you sure you want to continue?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading} variant="outline">
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant="destructive"
            disabled={isLoading}
            onClick={handleDeleteAccount}
          >
            {isLoading ? "Deleting..." : "Delete Account"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
