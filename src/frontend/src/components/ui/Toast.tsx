import { cn } from "@/lib/utils";
import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from "lucide-react";
import { useEffect, useState } from "react";

export type ToastType = "success" | "error" | "info" | "warning";

interface ToastProps {
  id: string;
  message: string;
  type?: ToastType;
  duration?: number;
  onDismiss: (id: string) => void;
}

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const styles = {
  success: "border-green-500/25 bg-green-500/10 text-green-300",
  error: "border-red-500/25 bg-red-500/10 text-red-300",
  info: "border-primary/25 bg-primary/10 text-primary",
  warning: "border-amber-500/25 bg-amber-500/10 text-amber-300",
};

export function Toast({
  id,
  message,
  type = "info",
  duration = 4000,
  onDismiss,
}: ToastProps) {
  const [visible, setVisible] = useState(false);
  const Icon = icons[type];

  useEffect(() => {
    const show = setTimeout(() => setVisible(true), 10);
    const hide = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDismiss(id), 300);
    }, duration);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [id, duration, onDismiss]);

  return (
    <div
      className={cn(
        "flex items-start gap-3 min-w-72 max-w-sm p-4 rounded-xl glass border transition-all duration-300",
        styles[type],
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
      )}
      role="alert"
    >
      <Icon className="h-4 w-4 shrink-0 mt-0.5" />
      <p className="text-sm flex-1">{message}</p>
      <button
        type="button"
        onClick={() => onDismiss(id)}
        className="text-current/60 hover:text-current transition-colors shrink-0"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: Array<{ id: string; message: string; type?: ToastType }>;
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <Toast key={t.id} {...t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

export function useToast() {
  const [toasts, setToasts] = useState<
    Array<{ id: string; message: string; type?: ToastType }>
  >([]);

  const addToast = (message: string, type: ToastType = "info") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return { toasts, addToast, dismissToast };
}
