import { cn } from "./utils";

export function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return <kbd className={cn("inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-[4px] bg-white/10 px-1 font-sans text-[10.5px] font-medium text-white/70", className)} {...props} />;
}
