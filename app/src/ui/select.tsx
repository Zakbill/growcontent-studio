import * as React from "react";
import { Select as S } from "radix-ui";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "./utils";

/** Liste déroulante (Select shadcn). */
export function Choix<V extends string>({ valeur, onChange, items, className, label }: { valeur: V; onChange: (v: V) => void; items: { k: V; label: string; compte?: number }[]; className?: string; label?: string }) {
  return (
    <S.Root value={valeur} onValueChange={(v) => onChange(v as V)}>
      <S.Trigger aria-label={label} className={cn("inline-flex h-8 w-full items-center justify-between gap-2 rounded-md bg-transparent px-2.5 text-[12.5px] ring-1 ring-inset ring-input outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60 data-[placeholder]:text-white/45", className)}>
        <S.Value />
        <S.Icon>
          <ChevronDown className="size-3.5 opacity-50" />
        </S.Icon>
      </S.Trigger>
      <S.Portal>
        <S.Content position="popper" sideOffset={4} className="z-50 max-h-[var(--radix-select-content-available-height)] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-md bg-popover p-1 text-popover-foreground shadow-xl ring-1 ring-border">
          <S.Viewport>
            {items.map((i) => (
              <S.Item key={i.k} value={i.k} className="relative flex cursor-default items-center gap-2 rounded-[4px] py-1.5 pr-2 pl-7 text-[12.5px] outline-none select-none data-[highlighted]:bg-accent">
                <S.ItemIndicator className="absolute left-2">
                  <Check className="size-3.5" />
                </S.ItemIndicator>
                <S.ItemText>{i.label}</S.ItemText>
                {i.compte !== undefined && <span className="tnum ml-auto text-[11px] text-white/40">{i.compte}</span>}
              </S.Item>
            ))}
          </S.Viewport>
        </S.Content>
      </S.Portal>
    </S.Root>
  );
}
