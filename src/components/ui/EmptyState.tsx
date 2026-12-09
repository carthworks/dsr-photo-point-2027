import React from "react";
import { Camera } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="mx-auto my-10 flex max-w-md flex-col items-center justify-center rounded-2xl border border-dashed border-espresso/20 bg-white/70 p-10 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-royal">
        <Camera className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-xl font-medium text-espresso">{title}</h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-espresso/70">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="btn-brand mt-5 inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-semibold active:scale-[0.98]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
