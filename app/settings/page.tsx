"use client";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useCareData } from "@/context/CareDataContext";
import { useControls } from "@/context/ControlsContext";
import { SectionTitle } from "@/components/guardian/SectionTitle";

export default function Settings() {
  const { thresholds, setThresholds, mode, setMode } = useCareData();
  const { guardian, patient, contacts } = useControls();
  const [notifyHealth, setNotifyHealth] = useState(true);
  const [notifyRequests, setNotifyRequests] = useState(true);
  const [notifyBattery, setNotifyBattery] = useState(true);
  const [advancedOpen, setAdvancedOpen] = useState(false);

  return (
    <div>
      <div className="page-title">
        <div><h1>Settings</h1><p>Profiles, notifications, emergency contacts and monitoring sensitivity.</p></div>
      </div>

      <SectionTitle title="Guardian profile" />
      <div className="page-card">
        <div className="profile-card">
          <div className="avatar-lg">G</div>
          <div className="profile-fields">
            <div><div className="field-label">Name</div><div className="field-value">{guardian.name}</div></div>
            <div><div className="field-label">Role</div><div className="field-value">{guardian.relation}</div></div>
            <div><div className="field-label">Phone</div><div className="field-value">{guardian.phone}</div></div>
            <div><div className="field-label">Email</div><div className="field-value">{guardian.email}</div></div>
          </div>
        </div>
      </div>

      <div style={{ height: 20 }} />
      <SectionTitle title="Patient profile" />
      <div className="page-card">
        <div className="profile-card">
          <div className="avatar-lg">{patient.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}</div>
          <div className="profile-fields">
            <div><div className="field-label">Name</div><div className="field-value">{patient.name}</div></div>
            <div><div className="field-label">Condition</div><div className="field-value">{patient.condition}</div></div>
            <div><div className="field-label">Wheelchair ID</div><div className="field-value">{patient.wheelchairId}</div></div>
          </div>
        </div>
      </div>

      <div style={{ height: 20 }} />
      <SectionTitle title="Notifications" />
      <div className="page-card">
        <div className="settings-row"><div><strong>Health alerts</strong><p>Heart rate, SpO₂ and temperature thresholds.</p></div>
          <button className={`toggle ${notifyHealth ? "on" : ""}`} onClick={() => setNotifyHealth((v) => !v)}><span /></button></div>
        <div className="settings-row"><div><strong>Patient requests</strong><p>Water, food, assistance and emergency requests.</p></div>
          <button className={`toggle ${notifyRequests ? "on" : ""}`} onClick={() => setNotifyRequests((v) => !v)}><span /></button></div>
        <div className="settings-row"><div><strong>Battery & connectivity</strong><p>Low battery and wheelchair offline warnings.</p></div>
          <button className={`toggle ${notifyBattery ? "on" : ""}`} onClick={() => setNotifyBattery((v) => !v)}><span /></button></div>
      </div>

      <div style={{ height: 20 }} />
      <SectionTitle title="Emergency contacts" />
      <div className="page-card">
        {contacts.map((c) => (
          <div className="contact-row" key={c.id}>
            <div><strong>{c.name}</strong><span>{c.relation}</span></div>
            <span>{c.phone}</span>
          </div>
        ))}
      </div>

      <div style={{ height: 20 }} />
      <SectionTitle title="Monitoring sensitivity" subtitle="When the app raises a health alert" />
      <div className="page-card">
        <div className="settings-row"><div><strong>Heart rate low</strong><p>Alert below this value.</p></div>
          <input value={thresholds.hrLow} type="number" onChange={(e) => setThresholds({ ...thresholds, hrLow: Number(e.target.value) })} style={{ width: 70, padding: "7px 8px", border: "1px solid #e5e9f0", borderRadius: 9 }} /></div>
        <div className="settings-row"><div><strong>SpO₂ low</strong><p>Warning below this value.</p></div>
          <input value={thresholds.spo2Low} type="number" onChange={(e) => setThresholds({ ...thresholds, spo2Low: Number(e.target.value) })} style={{ width: 70, padding: "7px 8px", border: "1px solid #e5e9f0", borderRadius: 9 }} /></div>
      </div>

      <div style={{ height: 20 }} />
      <div className="page-card">
        <div className="advanced-toggle" onClick={() => setAdvancedOpen((v) => !v)}>
          {advancedOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />} Advanced / device settings
        </div>
        {advancedOpen && (
          <div style={{ marginTop: 10 }}>
            <div className="settings-row"><div><strong>Live MQTT</strong><p>Use the existing ESP8266 → MQTT pipeline.</p></div>
              <button className={`toggle ${mode === "live" ? "on" : ""}`} onClick={() => setMode(mode === "live" ? "demo" : "live")}><span /></button></div>
            <div className="settings-row"><div><strong>Demo mode</strong><p>Local simulated stream for UI demonstrations.</p></div>
              <button className={`toggle ${mode === "demo" ? "on" : ""}`} onClick={() => setMode(mode === "demo" ? "live" : "demo")}><span /></button></div>
            <div className="settings-row"><div><strong>MQTT WebSocket</strong><p>Uses NEXT_PUBLIC_MQTT_WS_URL from your environment - never exposed in the UI.</p></div>
              <span className="status-chip status-good">Preserved</span></div>
            <div className="settings-row"><div><strong>Topic</strong><p>wheelchair/data</p></div>
              <span className="status-chip status-good">Preserved</span></div>
          </div>
        )}
      </div>

      <div style={{ height: 20 }} />
      <SectionTitle title="Security, privacy & app info" />
      <div className="page-card">
        <div className="settings-row"><div><strong>Data handling</strong><p>Sensor data stays within this guardian session unless you export it.</p></div></div>
        <div className="settings-row"><div><strong>Version</strong><p>C.A.R.E Guardian 1.0.0</p></div></div>
      </div>
    </div>
  );
}
