"use client";
import { useState } from "react";
import { BatteryCharging, CircleStop, Navigation, PlayCircle, Power, ShieldCheck } from "lucide-react";
import { useCareData } from "@/context/CareDataContext";
import { useControls } from "@/context/ControlsContext";
import { SectionTitle } from "@/components/guardian/SectionTitle";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";

const MODES: Array<{ id: "manual" | "assisted" | "auto"; label: string }> = [
  { id: "manual", label: "Manual" },
  { id: "assisted", label: "Assisted" },
  { id: "auto", label: "Auto" },
];

export default function Device() {
  const { state, brokerStatus } = useCareData();
  const { wheelchair, setWheelchairEnabled, setWheelchairMode, emergencyStop, resumeFromStop } = useControls();
  const [confirmStop, setConfirmStop] = useState(false);
  const [confirmDisable, setConfirmDisable] = useState(false);
  const battery = 78;

  return (
    <div>
      <div className="page-title">
        <div>
          <h1>Wheelchair Control</h1>
          <p>Guardian emergency controls and system readiness. Remote drive commands connect here once the control backend is live.</p>
        </div>
        <span className={`status-chip ${wheelchair.emergencyStopped ? "status-bad" : "status-good"}`}>
          {wheelchair.emergencyStopped ? "Stopped" : "Guardian ready"}
        </span>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-stack">
          <div className="page-card">
            <SectionTitle title="Movement control" subtitle="UI control surface - connects to onboard motor commands later" />
            <div className="dpad">
              <span /><button aria-label="forward" disabled={!wheelchair.enabled}><Navigation /></button><span />
              <button aria-label="left" disabled={!wheelchair.enabled}><Navigation style={{ transform: "rotate(-90deg)" }} /></button>
              <button className="stop" onClick={() => setConfirmStop(true)}><CircleStop /></button>
              <button aria-label="right" disabled={!wheelchair.enabled}><Navigation style={{ transform: "rotate(90deg)" }} /></button>
              <span /><button aria-label="back" disabled={!wheelchair.enabled}><Navigation style={{ transform: "rotate(180deg)" }} /></button><span />
            </div>
            <button className="emergency-button" onClick={() => setConfirmStop(true)}>
              <CircleStop size={18} /> {wheelchair.emergencyStopped ? "Wheelchair stopped" : "Emergency stop"}
            </button>
            {wheelchair.emergencyStopped && (
              <button className="pill-btn primary" style={{ width: "100%", marginTop: 10, height: 38 }} onClick={resumeFromStop}>
                <PlayCircle size={13} style={{ marginRight: 6 }} /> Resume wheelchair
              </button>
            )}
          </div>

          <div className="page-card">
            <SectionTitle title="Operating mode" subtitle="How much the wheelchair assists with movement" />
            <div className="segmented">
              {MODES.map((m) => (
                <button key={m.id} className={wheelchair.mode === m.id ? "active" : ""} onClick={() => setWheelchairMode(m.id)}>
                  {m.label}
                </button>
              ))}
            </div>
            <div className="settings-row" style={{ marginTop: 4 }}>
              <div>
                <strong>Wheelchair enabled</strong>
                <p>Disabling prevents all movement until re-enabled.</p>
              </div>
              <button
                className={`toggle ${wheelchair.enabled ? "on" : ""}`}
                onClick={() => (wheelchair.enabled ? setConfirmDisable(true) : setWheelchairEnabled(true))}
              >
                <span />
              </button>
            </div>
          </div>
        </div>

        <div className="dashboard-stack">
          <div className="page-card">
            <SectionTitle title="Power & connectivity" />
            <div className="battery-row"><span>Wheelchair battery</span><strong>{battery}%</strong></div>
            <div className="battery"><span style={{ width: `${battery}%` }} /></div>
            <div className="settings-row">
              <div><strong>IoT monitoring</strong><p>ESP8266 → MQTT → Guardian</p></div>
              <span className="status-chip status-good">{state.connected ? "Online" : "Offline"}</span>
            </div>
            <div className="settings-row">
              <div><strong>MQTT broker</strong><p>Current browser connection</p></div>
              <span className="status-chip status-good">{brokerStatus}</span>
            </div>
            <div className="settings-row">
              <div><strong>Safety system</strong><p>Emergency stop / communication monitoring</p></div>
              <span className="status-chip status-good"><ShieldCheck size={12} /> Active</span>
            </div>
            <div className="motor-row">
              <div className="motor-chip"><strong>Left motor</strong><small>{wheelchair.motorLeft}</small></div>
              <div className="motor-chip"><strong>Right motor</strong><small>{wheelchair.motorRight}</small></div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmStop}
        title="Trigger emergency stop?"
        description="This immediately halts all wheelchair movement. The patient will be notified. Use this only if the patient is in danger or needs to stop right away."
        confirmLabel="Emergency stop"
        onConfirm={() => { emergencyStop(); setConfirmStop(false); }}
        onCancel={() => setConfirmStop(false)}
      />
      <ConfirmDialog
        open={confirmDisable}
        title="Disable the wheelchair?"
        description="The patient will not be able to move the wheelchair until you re-enable it. Only do this if the patient is safely stationary."
        confirmLabel="Disable"
        onConfirm={() => { setWheelchairEnabled(false); setConfirmDisable(false); }}
        onCancel={() => setConfirmDisable(false)}
      />
    </div>
  );
}
