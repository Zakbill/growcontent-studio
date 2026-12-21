import * as React from "react";
import { Command as C } from "cmdk";
import { Dialog as D } from "radix-ui";
import { Search } from "lucide-react";
import { cn } from "./utils";

/** Palette de recherche ⌘K. */
export function Palette({ ouvert, onOuvert, children, placeholder }: { ouvert: boolean; onOuvert: (v: boolean) => void; children: React.ReactNode; placeholder: string }) {
  return (
    <D.Root open={ouvert} onOpenChange={onOuvert}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <D.Content className="fixed top-[18%] left-1/2 z-50 w-[min(560px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-2xl ring-1 ring-border">
          <D.Title className="sr-only">Recherche</D.Title>
          <C loop className="flex flex-col">
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search className="size-4 text-white/45" />
              <C.Input autoFocus placeholder={placeholder} className="h-11 flex-1 bg-transparent text-[13.5px] outline-none placeholder:text-white/35" />
            </div>
            <C.List className="max-h-[360px] overflow-auto p-1">
              <C.Empty className="py-8 text-center text-[12.5px] text-white/45">Rien trouvé.</C.Empty>
              {children}
            </C.List>
          </C>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
export function PaletteGroupe({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <C.Group heading={titre} className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-[10.5px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:tracking-[0.1em] [&_[cmdk-group-heading]]:text-white/40 [&_[cmdk-group-heading]]:uppercase">
      {children}
    </C.Group>
  );
}
export function PaletteItem({ className, ...p }: React.ComponentProps<typeof C.Item>) {
  return <C.Item className={cn("flex cursor-default items-center gap-2.5 rounded-[4px] px-2 py-1.5 text-[12.5px] outline-none data-[selected=true]:bg-accent [&_svg]:size-3.5 [&_svg]:text-white/50", className)} {...p} />;
}
