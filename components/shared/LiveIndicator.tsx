import { cn } from "@/lib/utils";

export function LiveIndicator({ mode, connected }: { mode: "live" | "demo"; connected: boolean }) {
  if (mode === "demo") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/20 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
        DEMO
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        connected
          ? "border-success-500/20 bg-success-50 text-success-600"
          : "border-critical-500/20 bg-critical-50 text-critical-600"
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 rounded-full", connected ? "bg-success-500 animate-pulse" : "bg-critical-500")}
      />
      {connected ? "LIVE" : "OFFLINE"}
    </span>
  );
}
