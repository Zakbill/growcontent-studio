import * as React from "react";
import { cn } from "./utils";

/** Champ de saisie (Input shadcn). */
export function Champ({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="input" className={cn("h-8 w-full min-w-0 rounded-md bg-transparent px-2.5 text-[12.5px] ring-1 ring-inset ring-input transition outline-none placeholder:text-white/35 focus-visible:ring-2 focus-visible:ring-ring/60", className)} {...props} />;
}
