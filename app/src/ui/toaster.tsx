import { Toaster as Sonner } from "sonner";

export function Notifications() {
  return (
    <Sonner
      position="bottom-right"
      theme="system"
      toastOptions={{
        style: { background: "var(--pop)", color: "var(--blanc)", border: "1px solid color-mix(in srgb, var(--blanc) 9%, transparent)", fontSize: "12.5px", fontFamily: "'Bricolage Grotesque Variable', system-ui, sans-serif" },
      }}
    />
  );
}
export { toast } from "sonner";
