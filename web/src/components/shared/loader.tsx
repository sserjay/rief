import { LoaderCircle } from "lucide-react";

interface LoadingProps {
  message?: string;
  fullScreen?: boolean;
}

export default function Loading({
  message = "Loading...",
  fullScreen = false,
}: LoadingProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-svh" : "min-h-50"
      }`}
      role="status"
    >
      <LoaderCircle className="size-8 animate-spin text-primary" />

      <p className="text-sm text-muted-foreground">{message}</p>

      <span className="sr-only">Please wait</span>
    </div>
  );
}
