import * as React from "react";
import { Slider as S } from "radix-ui";
import { cn } from "./utils";

export function Slider({ className, ...p }: React.ComponentProps<typeof S.Root>) {
  return (
    <S.Root className={cn("relative flex h-4 w-full touch-none items-center select-none data-[disabled]:opacity-40", className)} {...p}>
      <S.Track className="relative h-1 grow overflow-hidden rounded-full bg-white/12">
        <S.Range className="absolute h-full bg-poudre" />
      </S.Track>
      <S.Thumb className="block size-3 rounded-full bg-white shadow ring-2 ring-fond outline-none focus-visible:ring-ring" />
    </S.Root>
  );
}
