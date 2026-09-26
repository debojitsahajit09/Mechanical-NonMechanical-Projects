"use client";
import { useMemo, useState } from "react";
import { useCareData } from "@/context/CareDataContext";
import { useControls } from "@/context/ControlsContext";
import { HistoryCategory } from "@/types/care";

type Row = { time: number; category: HistoryCategory; title: string; detail: string };

const CATEGORY_LABEL: Record<HistoryCategory, string> = {
  health: "Health",
  alert: "Alerts",
  request: "Requests",
  wheelchair: "Wheelchair",
  battery: "Battery",
  location: "Location",
};

const FILTERS: Array<"all" | HistoryCategory> = ["all", "health", "alert", "request", "wheelchair", "battery", "location"];

export default function History() {
  const { history: healthHistory, alerts } = useCareData();
  const { history: eventHistory } = useControls();
  const [filter, setFilter] = useState<"all" | HistoryCategory>("all");

  const rows: Row[] = useMemo(() => {
    const healthRows: Row[] = healthHistory.map((r) => ({
      time: r.time,
      category: "health",
      title: "Vitals sample",
      detail: [
        r.hr != null ? `${Math.round(r.hr)} bpm` : null,
        r.spo2 != null ? `${Math.round(r.spo2)}% SpO₂` : null,
        r.roomTemp != null ? `${r.roomTemp.toFixed(1)}°C room` : null,
      ].filter(Boolean).join(" • ") || "No readings",
    }));
    const alertRows: Row[] = alerts.map((a) => ({ time: a.timestamp, category: "alert", title: a.sensor, detail: a.message }));
    const eventRows: Row[] = eventHistory.map((e) => ({ time: e.timestamp, category: e.category, title: e.title, detail: e.detail }));
    return [...healthRows, ...alertRows, ...eventRows].sort((a, b) => b.time - a.time).slice(0, 200);
  }, [healthHistory, alerts, eventHistory]);

  const filtered = filter === "all" ? rows : rows.filter((r) => r.category === filter);

  return (
    <div>
      <div className="page-title">
        <div>
          <h1>History</h1>
          <p>Health measurements, alerts, patient requests, wheelchair and battery events held in this session.</p>
        </div>
      </div>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button key={f} className={`filter-chip ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
            {f === "all" ? "All events" : CATEGORY_LABEL[f]}
          </button>
        ))}
      </div>

      <div className="page-card">
        <table className="data-table">
          <thead><tr><th>Time</th><th>Category</th><th>Event</th><th>Detail</th></tr></thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={i}>
                <td>{new Date(r.time).toLocaleString()}</td>
                <td><span className="status-chip status-good">{CATEGORY_LABEL[r.category]}</span></td>
                <td>{r.title}</td>
                <td>{r.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p style={{ padding: "24px 8px", fontSize: 10, color: "#98a1b2" }}>No events in this category yet.</p>}
      </div>
    </div>
  );
}
