"use client";
import { Fan, Lightbulb, Mic, Plug, Snowflake } from "lucide-react";
import { useControls } from "@/context/ControlsContext";
import { SectionTitle } from "@/components/guardian/SectionTitle";
import { DeviceKind } from "@/types/care";

const ICONS: Record<DeviceKind, typeof Lightbulb> = {
  light: Lightbulb,
  fan: Fan,
  ac: Snowflake,
  outlet: Plug,
  other: Plug,
};

export default function Automation() {
  const { devices, toggleDevice } = useControls();
  const rooms = Array.from(new Set(devices.map((d) => d.room)));
  const onCount = devices.filter((d) => d.on).length;

  return (
    <div>
      <div className="page-title">
        <div>
          <h1>Home Automation</h1>
          <p>Control connected lights, fans and appliances around the patient's home. UI-ready for the VoiceEye / smart-home integration.</p>
        </div>
        <span className="status-chip status-good">{onCount} of {devices.length} on</span>
      </div>

      {rooms.map((room) => (
        <div key={room} style={{ marginBottom: 22 }}>
          <SectionTitle title={room} />
          <div className="automation-grid">
            {devices.filter((d) => d.room === room).map((d) => {
              const Icon = ICONS[d.kind];
              return (
                <div className="automation-item" key={d.id}>
                  <div className="auto-icon"><Icon size={17} /></div>
                  <div><strong>{d.name}</strong><small>{d.on ? "On" : "Off"}</small></div>
                  <button className={`toggle ${d.on ? "on" : ""}`} onClick={() => toggleDevice(d.id)} aria-label={`Toggle ${d.name}`}>
                    <span />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <SectionTitle title="Voice assistant" subtitle="ORION - conceptual voice control for the patient" />
      <div className="page-card" style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div className="auto-icon" style={{ width: 44, height: 44 }}><Mic size={20} /></div>
        <div style={{ flex: 1 }}>
          <strong style={{ fontSize: 12 }}>ORION voice assistant</strong>
          <p style={{ fontSize: 10, color: "#98a1b2", margin: "3px 0 0" }}>Lets the patient control devices and call for help by voice. Connects to the patient application.</p>
        </div>
        <span className="status-chip status-good">Concept</span>
      </div>
    </div>
  );
}
