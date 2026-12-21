import * as React from "react";
import { ToggleGroup as G } from "radix-ui";
import { cn } from "./utils";

/** Boutons groupés à choix unique (segmented control). */
export function Segments<T extends string>({ valeur, onChange, items, className, taille = "sm" }: { valeur: T; onChange: (v: T) => void; items: { k: T; label: React.ReactNode; aide?: string }[]; className?: string; taille?: "sm" | "xs" }) {
  return (
    <G.Root type="single" value={valeur} onValueChange={(v) => v && onChange(v as T)} className={cn("inline-flex rounded-md bg-white/[.06] p-0.5", className)}>
      {items.map((i) => (
        <G.Item
          key={i.k}
          value={i.k}
          title={i.aide}
          className={cn(
            "rounded-[4px] font-medium text-white/55 transition outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=on]:bg-white/[.14] data-[state=on]:text-white data-[state=on]:shadow-sm",
            taille === "sm" ? "px-2.5 py-1 text-[12px]" : "px-2 py-0.5 text-[11.5px]",
          )}
        >
          {i.label}
        </G.Item>
      ))}
    </G.Root>
  );
}
