"use client";
import { useState } from "react";
import { BellRing, CheckCircle2, Droplets, HandHelping, Phone, Siren, UtensilsCrossed, ShowerHead } from "lucide-react";
import { useCareData } from "@/context/CareDataContext";
import { useControls } from "@/context/ControlsContext";
import { timeAgo } from "@/lib/utils";
import { RequestType } from "@/types/care";

const REQUEST_ICONS: Record<RequestType, typeof Droplets> = {
  water: Droplets,
  food: UtensilsCrossed,
  bathroom: ShowerHead,
  assistance: HandHelping,
  call: Phone,
  emergency: Siren,
  general: HandHelping,
};

export default function Alerts() {
  const { alerts, acknowledge } = useCareData();
  const { requests, acknowledgeRequest, resolveRequest, simulateRequest } = useControls();
  const [tab, setTab] = useState<"alerts" | "requests">("alerts");
  const activeRequests = requests.filter((r) => r.status !== "resolved");

  return (
    <div>
      <div className="page-title">
        <div>
          <h1>Alerts & Requests</h1>
          <p>Patient needs, health thresholds and system events in one place.</p>
        </div>
        <span className="status-chip status-warn">
          {alerts.filter((a) => !a.acknowledged).length + activeRequests.length} active
        </span>
      </div>

      <div className="tab-row">
        <button className={`tab-btn ${tab === "alerts" ? "active" : ""}`} onClick={() => setTab("alerts")}>System alerts</button>
        <button className={`tab-btn ${tab === "requests" ? "active" : ""}`} onClick={() => setTab("requests")}>
          Patient requests{activeRequests.length > 0 ? ` (${activeRequests.length})` : ""}
        </button>
      </div>

      {tab === "alerts" && (
        <div className="page-card">
          {alerts.length === 0 ? (
            <div className="alert-item">
              <div className="alert-icon alert-info"><CheckCircle2 /></div>
              <div className="alert-copy"><strong>No alerts right now</strong><p>The guardian app is listening for sensor and safety events.</p></div>
            </div>
          ) : (
            alerts.map((a) => (
              <div className="alert-item" key={a.id}>
                <div className={`alert-icon alert-${a.severity}`}><BellRing size={17} /></div>
                <div className="alert-copy" style={{ flex: 1 }}>
                  <strong>{a.sensor}</strong>
                  <p>{a.message}{a.value ? ` (${a.value})` : ""}</p>
                  <time>{timeAgo(a.timestamp)}</time>
                </div>
                {!a.acknowledged && <button className="status-chip status-good" onClick={() => acknowledge(a.id)}>Acknowledge</button>}
              </div>
            ))
          )}
        </div>
      )}

      {tab === "requests" && (
        <div className="page-card">
          {requests.length === 0 ? (
            <div className="alert-item">
              <div className="alert-icon alert-info"><CheckCircle2 /></div>
              <div className="alert-copy"><strong>No patient requests</strong><p>Requests sent from the patient application will appear here.</p></div>
            </div>
          ) : (
            requests.map((r) => {
              const Icon = REQUEST_ICONS[r.type];
              return (
                <div className="request-item" key={r.id}>
                  <div className={`request-icon ${r.type === "emergency" ? "emergency" : ""}`}><Icon size={16} /></div>
                  <div className="request-copy">
                    <strong>{r.label}</strong>
                    <time>{timeAgo(r.timestamp)} • {r.status}</time>
                  </div>
                  <div className="request-actions">
                    {r.status === "pending" && <button className="pill-btn" onClick={() => acknowledgeRequest(r.id)}>Acknowledge</button>}
                    {r.status !== "resolved" && <button className="pill-btn primary" onClick={() => resolveRequest(r.id)}>Resolve</button>}
                  </div>
                </div>
              );
            })
          )}

          <div style={{ marginTop: 18 }}>
            <p style={{ fontSize: 9, color: "#9aa4b8", marginBottom: 4 }}>
              Demo only - simulate a request from the future patient application:
            </p>
            <div className="request-demo-grid">
              {(Object.keys(REQUEST_ICONS) as RequestType[]).map((type) => {
                const Icon = REQUEST_ICONS[type];
                return (
                  <button key={type} onClick={() => simulateRequest(type)}>
                    <Icon size={16} />
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
