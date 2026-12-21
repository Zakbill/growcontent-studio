import * as React from "react";
import { Tooltip as T } from "radix-ui";
import { cn } from "./utils";
import { Kbd } from "./kbd";

export const TooltipProvider = ({ children }: { children: React.ReactNode }) => (
  <T.Provider delayDuration={350} skipDelayDuration={150}>
    {children}
  </T.Provider>
);

/** Infobulle avec, en option, le raccourci clavier. */
export function Bulle({ texte, raccourci, cote = "top", children }: { texte: string; raccourci?: string; cote?: "top" | "bottom" | "left" | "right"; children: React.ReactNode }) {
  return (
    <T.Root>
      <T.Trigger asChild>{children}</T.Trigger>
      <T.Portal>
        <T.Content
          side={cote}
          sideOffset={6}
          className={cn(
            "z-50 flex items-center gap-2 rounded-md bg-popover px-2 py-1 text-[11.5px] text-popover-foreground shadow-lg ring-1 ring-border",
            "data-[state=delayed-open]:animate-in data-[state=closed]:animate-out",
          )}
        >
          {texte}
          {raccourci && <Kbd>{raccourci}</Kbd>}
        </T.Content>
      </T.Portal>
    </T.Root>
  );
}
