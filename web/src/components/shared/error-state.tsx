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
    <div className="flex w-full flex-col items-center rounded-2xl border border-dashed bg-muted/20 px-5 py-12 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertCircle className="size-6" />
      </div>

      <h3 className="font-semibold">{title}</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
        {description}
      </p>

      {onRetry && (
        <Button
          variant="outline"
          size="lg"
          className="mt-6 gap-2"
          onClick={onRetry}
          disabled={isRetrying}
        >
          <RefreshCw className={`size-4 ${isRetrying ? "animate-spin" : ""}`} />
          {isRetrying ? "Retrying..." : "Try again"}
        </Button>
      )}
    </div>
  );
}
