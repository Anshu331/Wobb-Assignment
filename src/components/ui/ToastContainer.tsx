import { X } from "lucide-react";
import type { Toast } from "@/store/useToastStore";

interface ToastContainerProps {
  toasts: Toast[];
  onDismiss: (id: number) => void;
}

const typeStyles: Record<Toast["type"], string> = {
  success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  info: "border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--text-h)]",
  error: "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300",
};

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-2 rounded-lg border px-4 py-3 shadow-lg backdrop-blur-sm ${typeStyles[toast.type]}`}
          role="status"
        >
          <p className="flex-1 text-sm">{toast.message}</p>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="shrink-0 rounded p-0.5 opacity-70 hover:opacity-100"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
