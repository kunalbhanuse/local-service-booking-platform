import { useContext } from "react";
import { CheckCircle2Icon, InfoIcon, XCircleIcon, XIcon } from "lucide-react";
import { ToastContext } from "@/context/toast-context";
import { cn } from "@/lib/utils";

const ICONS = {
  success: { Icon: CheckCircle2Icon, className: "text-emerald-600 dark:text-emerald-400" },
  error: { Icon: XCircleIcon, className: "text-red-600 dark:text-red-400" },
  info: { Icon: InfoIcon, className: "text-sky-600 dark:text-sky-400" },
};

export function Toaster() {
  const ctx = useContext(ToastContext);
  if (!ctx || ctx.toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6">
      {ctx.toasts.map((t) => {
        const { Icon, className } = ICONS[t.kind];
        return (
          <div
            key={t.id}
            role="status"
            className="animate-toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border bg-card p-4 text-card-foreground shadow-lg"
          >
            <Icon className={cn("mt-0.5 size-4 shrink-0", className)} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{t.title}</p>
              {t.description && <p className="mt-0.5 text-xs text-muted-foreground">{t.description}</p>}
            </div>
            <button
              onClick={() => ctx.dismiss(t.id)}
              className="rounded-md p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
              aria-label="Dismiss"
            >
              <XIcon className="size-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
