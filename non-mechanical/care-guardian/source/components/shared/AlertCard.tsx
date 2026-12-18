import { AlertItem } from "@/types/sensor";
import { cn, formatClock } from "@/lib/utils";

const SEVERITY_STYLES: Record<AlertItem["severity"], { label: string; classes: string }> = {
  info: { label: "INFO", classes: "border-slate-200 bg-slate-50 text-slate-600" },
  warning: { label: "WARNING", classes: "border-warning-500/20 bg-warning-50 text-warning-600" },
  critical: { label: "CRITICAL", classes: "border-critical-500/20 bg-critical-50 text-critical-600" },
};

export function AlertCard({ alert, onAcknowledge }: { alert: AlertItem; onAcknowledge?: (id: string) => void }) {
  const s = SEVERITY_STYLES[alert.severity];
  return (
    <div className={cn("rounded-xl2 border p-4", alert.acknowledged ? "opacity-60" : "", s.classes)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-bold tracking-wide">
              {s.label}
            </span>
            <span className="text-sm font-semibold text-slate-800">{alert.sensor}</span>
          </div>
          <p className="mt-1 text-sm text-slate-600">{alert.message}</p>
          <div className="mt-2 flex items-center gap-3 text-xs text-slate-400">
            {alert.value && <span className="font-medium text-slate-500">Current: {alert.value}</span>}
            <span>{formatClock(alert.timestamp)}</span>
          </div>
        </div>
        {onAcknowledge && !alert.acknowledged && (
          <button
            onClick={() => onAcknowledge(alert.id)}
            className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            Acknowledge
          </button>
        )}
        {alert.acknowledged && <span className="shrink-0 text-xs font-medium text-slate-400">Acknowledged</span>}
      </div>
    </div>
  );
}
