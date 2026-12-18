import { MetricStatus } from "@/types/sensor";
import { STATUS_META } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, size = "md" }: { status: MetricStatus; size?: "sm" | "md" }) {
  const meta = STATUS_META[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium",
        meta.classes,
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm"
      )}
    >
      <span aria-hidden>{meta.symbol}</span>
      {meta.label}
    </span>
  );
}
