import { cn, timeAgo } from "@/lib/utils";

export function ConnectionIndicator({
  connected,
  lastUpdate,
}: {
  connected: boolean;
  lastUpdate: number | null;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-xl2 border p-4 shadow-card",
        connected ? "border-success-500/20 bg-success-50" : "border-critical-500/20 bg-critical-50"
      )}
    >
      <div>
        <p className={cn("text-sm font-semibold", connected ? "text-success-700" : "text-critical-700")}>
          {connected ? "WHEELCHAIR ONLINE" : "WHEELCHAIR OFFLINE"}
        </p>
        <p className="mt-0.5 text-xs text-slate-500">
          {lastUpdate === null ? "No data received yet" : `Last synced ${timeAgo(lastUpdate)}`}
        </p>
      </div>
      <span className={cn("h-3 w-3 rounded-full", connected ? "bg-success-500 animate-pulse" : "bg-critical-500")} />
    </div>
  );
}
