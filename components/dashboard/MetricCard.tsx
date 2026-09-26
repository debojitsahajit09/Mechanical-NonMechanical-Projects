import { LucideIcon } from "lucide-react";
import { Metric } from "@/types/sensor";
import { STATUS_META, cn } from "@/lib/utils";

export function MetricCard({
  label,
  metric,
  unit,
  icon: Icon,
  decimals = 0,
}: {
  label: string;
  metric: Metric;
  unit: string;
  icon: LucideIcon;
  decimals?: number;
}) {
  const meta = STATUS_META[metric.status];
  const display = metric.value === null ? "No data" : metric.value.toFixed(decimals);

  return (
    <div className="rounded-xl2 border border-slate-200 bg-white p-4 shadow-card transition-shadow hover:shadow-md sm:p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-500">
          <Icon className="h-4 w-4" />
          <span className="text-xs font-medium uppercase tracking-wide">{label}</span>
        </div>
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className={cn("text-3xl font-semibold tabular-nums text-slate-900", metric.value === null && "text-xl text-slate-400")}>
          {display}
        </span>
        {metric.value !== null && <span className="text-sm font-medium text-slate-400">{unit}</span>}
      </div>
      <div
        className={cn(
          "mt-3 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium",
          meta.classes
        )}
      >
        <span aria-hidden>{meta.symbol}</span>
        {meta.label}
      </div>
    </div>
  );
}
