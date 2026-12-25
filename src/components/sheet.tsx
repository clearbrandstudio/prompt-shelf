import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export function Sheet({
  title,
  onClose,
  children,
  footer,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-ink/40 sm:items-center sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`flex max-h-[100dvh] w-full flex-col bg-paper sm:max-h-[90dvh] sm:max-w-2xl sm:rounded-3xl sm:border sm:border-line ${footer ? "overflow-hidden" : "overflow-y-auto px-4 py-4 sm:px-6"}`}
      >
        <div className={footer ? "min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6" : "contents"}>
          <div className="mb-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium"
            >
              <X className="size-4" aria-hidden />
              Close
            </button>
          </div>
          {children}
        </div>
        {footer ? (
          <div className="shrink-0 border-t border-line bg-paper px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-6">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
