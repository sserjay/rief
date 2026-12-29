import { AlertCircle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  title?: string;
  description?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
}

export default function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load the data. Please try again.",
  onRetry,
  isRetrying = false,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background p-4">
      <div className="flex w-full max-w-md flex-col items-center justify-center rounded-xl border bg-card p-6 text-center shadow">
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-destructive/10">
          <AlertCircle className="size-6 text-destructive" />
        </div>

        <h2 className="font-semibold">{title}</h2>

        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          {description}
        </p>

        {onRetry && (
          <Button
            variant="outline"
            className="mt-5"
            onClick={onRetry}
            disabled={isRetrying}
          >
            <RefreshCw
              className={`mr-2 size-4 ${isRetrying ? "animate-spin" : ""}`}
            />
            {isRetrying ? "Retrying..." : "Try again"}
          </Button>
        )}
      </div>
    </div>
  );
}
