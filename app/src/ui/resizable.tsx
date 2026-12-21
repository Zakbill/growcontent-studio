import * as React from "react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { cn } from "./utils";

export const Zones = ({ className, ...p }: React.ComponentProps<typeof Group>) => <Group className={cn("flex h-full w-full", className)} {...p} />;
export const Zone = Panel;
export function Poignee({ className, ...p }: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      className={cn(
        "relative flex shrink-0 items-center justify-center bg-border transition-colors outline-none hover:bg-poudre/60 data-[separator=active]:bg-poudre aria-[orientation=horizontal]:h-px aria-[orientation=vertical]:w-px",
        "after:absolute after:inset-[-3px] after:content-['']",
        className,
      )}
      {...p}
    />
  );
}
