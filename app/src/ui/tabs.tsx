import * as React from "react";
import { Tabs as T } from "radix-ui";
import { cn } from "./utils";

/** Onglets segmentés (Tabs shadcn) : une piste grise, l'onglet actif en relief. */
export function Onglets<V extends string>({ valeur, onChange, items, className }: { valeur: V; onChange: (v: V) => void; items: { k: V; label: string; icone?: React.ReactNode }[]; className?: string }) {
  return (
    <T.Root value={valeur} onValueChange={(v) => onChange(v as V)} className={cn("shrink-0 border-b border-border p-2", className)}>
      <T.List className="grid h-8 w-full auto-cols-fr grid-flow-col rounded-md bg-muted p-0.5 ring-1 ring-inset ring-border">
        {items.map((i) => (
          <T.Trigger
            key={i.k}
            value={i.k}
            className="inline-flex items-center justify-center gap-1.5 rounded-[5px] text-[12px] font-medium whitespace-nowrap text-white/55 transition outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=active]:bg-white/[.1] data-[state=active]:text-white data-[state=active]:shadow-[0_1px_2px_rgba(0,0,0,.35)] [&_svg]:size-3.5"
          >
            {i.icone}
            {i.label}
          </T.Trigger>
        ))}
      </T.List>
    </T.Root>
  );
}
