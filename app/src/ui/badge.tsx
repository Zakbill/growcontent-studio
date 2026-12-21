import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./utils";

export const badgeVariants = cva("inline-flex shrink-0 items-center gap-1 rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap tnum transition", {
  variants: {
    variant: {
      default: "bg-primary/15 text-tete ring-1 ring-inset ring-primary/25",
      secondary: "bg-secondary text-white/75 ring-1 ring-inset ring-border",
      outline: "text-white/70 ring-1 ring-inset ring-input",
    },
  },
  defaultVariants: { variant: "default" },
});

export function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}
