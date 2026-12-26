import { toast } from "@/components/ui/toast";

export function toastDefault(title: string, description?: string) {
  return toast.add({ title, description });
}

export function toastSuccess(title: string, description?: string) {
  return toast.add({ type: "success", title, description });
}

export function toastError(title: string, description?: string) {
  return toast.add({ type: "error", title, description, priority: "high" });
}

export function toastInfo(title: string, description?: string) {
  return toast.add({ type: "info", title, description });
}

export function toastWarning(title: string, description?: string) {
  return toast.add({ type: "warning", title, description });
}
