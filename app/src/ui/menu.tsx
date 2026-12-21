// Menus déroulants et menus du clic droit (shadcn/ui sur Radix).
import * as React from "react";
import { ContextMenu as C, DropdownMenu as D } from "radix-ui";
import { cn } from "./utils";

const contenu = "z-50 min-w-[180px] overflow-hidden rounded-md bg-popover p-1 text-popover-foreground shadow-xl ring-1 ring-border";
const item =
  "relative flex cursor-default select-none items-center gap-2 rounded-[4px] px-2 py-1.5 text-[12.5px] outline-none data-[disabled]:opacity-40 data-[highlighted]:bg-accent data-[variant=destructive]:text-[#ff7a80] [&_svg]:size-3.5 [&_svg]:text-white/55";

export const Menu = D.Root;
export const MenuDeclencheur = D.Trigger;
export function MenuContenu({ className, ...p }: React.ComponentProps<typeof D.Content>) {
  return (
    <D.Portal>
      <D.Content sideOffset={6} className={cn(contenu, className)} {...p} />
    </D.Portal>
  );
}
export function MenuItem({ className, destructif, ...p }: React.ComponentProps<typeof D.Item> & { destructif?: boolean }) {
  return <D.Item data-variant={destructif ? "destructive" : undefined} className={cn(item, className)} {...p} />;
}
export const MenuLabel = ({ className, ...p }: React.ComponentProps<typeof D.Label>) => <D.Label className={cn("px-2 py-1 text-[10.5px] font-semibold tracking-[0.1em] text-white/40 uppercase", className)} {...p} />;
export const MenuSep = () => <D.Separator className="-mx-1 my-1 h-px bg-border" />;
export function MenuRaccourci({ children }: { children: React.ReactNode }) {
  return <span className="ml-auto pl-4 text-[11px] text-white/40">{children}</span>;
}

export const Contexte = C.Root;
export const ContexteDeclencheur = C.Trigger;
export function ContexteContenu({ className, ...p }: React.ComponentProps<typeof C.Content>) {
  return (
    <C.Portal>
      <C.Content className={cn(contenu, className)} {...p} />
    </C.Portal>
  );
}
export function ContexteItem({ className, destructif, ...p }: React.ComponentProps<typeof C.Item> & { destructif?: boolean }) {
  return <C.Item data-variant={destructif ? "destructive" : undefined} className={cn(item, className)} {...p} />;
}
export const ContexteSep = () => <C.Separator className="-mx-1 my-1 h-px bg-border" />;
export const ContexteLabel = ({ children }: { children: React.ReactNode }) => <C.Label className="truncate px-2 py-1 text-[11px] text-white/45">{children}</C.Label>;
