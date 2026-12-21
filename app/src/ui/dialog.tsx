import * as React from "react";
import { Dialog as D } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "./utils";

export const Fenetre = D.Root;
export function FenetreContenu({ className, titre, description, children, ...p }: React.ComponentProps<typeof D.Content> & { titre: string; description?: string }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]" />
      <D.Content className={cn("fixed top-1/2 left-1/2 z-50 w-[min(520px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-lg bg-popover p-5 text-popover-foreground shadow-2xl ring-1 ring-border outline-none", className)} {...p}>
        <D.Title className="text-[15px] font-semibold">{titre}</D.Title>
        {description && <D.Description className="mt-1 text-[12.5px] text-muted-foreground">{description}</D.Description>}
        <div className="mt-4">{children}</div>
        <D.Close className="absolute top-3.5 right-3.5 rounded-md p-1 text-white/50 hover:bg-accent hover:text-white" aria-label="Fermer">
          <X className="size-4" />
        </D.Close>
      </D.Content>
    </D.Portal>
  );
}
export const FenetreFermer = D.Close;
