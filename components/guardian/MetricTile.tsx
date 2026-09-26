import type { LucideIcon } from "lucide-react";

export function MetricTile({ icon: Icon, label, value, unit, tone = "blue", status = "Normal" }: {
  icon: LucideIcon; label: string; value: string; unit?: string; tone?: "blue" | "mint" | "peach" | "violet"; status?: string;
}) {
  return <div className={`metric-tile tone-${tone}`}>
    <div className="metric-icon"><Icon size={20} strokeWidth={2.2} /></div>
    <div className="metric-copy"><span>{label}</span><strong>{value}{unit && <small>{unit}</small>}</strong><em>{status}</em></div>
  </div>;
}
