// État vide, sur le modèle du composant Empty de shadcn/ui.
import * as React from "react";
import { cn } from "./utils";

export function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty" className={cn("flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-[28px] p-10 text-center text-balance", className)} {...props} />;
}

export function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-sm flex-col items-center gap-2 text-center", className)} {...props} />;
}

export function EmptyMedia({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-icon" className={cn("mb-2 flex shrink-0 items-center justify-center", className)} {...props} />;
}

export function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-title" className={cn("text-[20px] font-semibold tracking-[-0.01em]", className)} {...props} />;
}

export function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="empty-description" className={cn("text-[14px]/relaxed text-muted-foreground", className)} {...props} />;
}

export function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-balance", className)} {...props} />;
}
