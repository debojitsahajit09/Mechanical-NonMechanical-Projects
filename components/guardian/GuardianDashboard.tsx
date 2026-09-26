"use client";
import { useState } from "react";
import { BatteryCharging, BellRing, Camera, ChevronRight, CircleStop, Droplets, HeartPulse, Lightbulb, Navigation, ShieldCheck, Thermometer, Wind } from "lucide-react";
import { useCareData } from "@/context/CareDataContext";
import { useControls } from "@/context/ControlsContext";
import { MetricTile } from "./MetricTile";
import { TrendChart } from "./TrendChart";
import { SectionTitle } from "./SectionTitle";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { timeAgo } from "@/lib/utils";

export function GuardianDashboard() {
  const { state, alerts, history } = useCareData();
  const { devices, toggleDevice, wheelchair, emergencyStop, requests, patient } = useControls();
  const [confirmStop, setConfirmStop] = useState(false);
  const active = alerts.filter((a) => !a.acknowledged).slice(0, 3);
  const pendingRequests = requests.filter((r) => r.status !== "resolved").slice(0, 3);
  const battery = 78;
  const featuredDevices = devices.slice(0, 3);

  return (
    <div className="dashboard-stack">
      <section className="hero-card">
        <div className="hero-top">
          <div>
            <span className="eyebrow">C.A.R.E Guardian • {patient.name}</span>
            <h1 className="hero-title">Good morning, Guardian.</h1>
            <p className="hero-sub">A calm, single-screen view of your patient, wheelchair and connected home. Everything important stays close at hand.</p>
          </div>
          <div className="hero-status"><span />{state.connected ? "Wheelchair online" : "Waiting for wheelchair"}</div>
        </div>
        <div className="hero-metrics">
          <MetricTile icon={HeartPulse} label="Heart rate" value={state.heartRate.value == null ? "—" : String(Math.round(state.heartRate.value))} unit=" BPM" tone="peach" status={state.heartRate.status === "normal" ? "Within range" : "Check reading"} />
          <MetricTile icon={Wind} label="Oxygen" value={state.spo2.value == null ? "—" : String(Math.round(state.spo2.value))} unit="%" tone="blue" status={state.spo2.status === "normal" ? "Stable" : "Attention"} />
          <MetricTile icon={Thermometer} label="Room" value={state.roomTemp.value == null ? "—" : state.roomTemp.value.toFixed(1)} unit="°C" tone="mint" status="Environment" />
          <MetricTile icon={BatteryCharging} label="Wheelchair" value={String(battery)} unit="%" tone="violet" status="Estimated charge" />
        </div>
      </section>

      {pendingRequests.length > 0 && (
        <section>
          <SectionTitle title="Patient requests" subtitle="Needs the patient app has raised" action={<a className="mini-link" href="/alerts">View all <ChevronRight size={13} /></a>} />
          <div className="alert-panel">
            {pendingRequests.map((r) => (
              <div className="alert-item" key={r.id}>
                <div className={`alert-icon ${r.type === "emergency" ? "alert-critical" : "alert-info"}`}><BellRing size={16} /></div>
                <div className="alert-copy"><strong>{r.label}</strong><time>{timeAgo(r.timestamp)}</time></div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="dashboard-grid">
        <div className="dashboard-stack">
          <section>
            <SectionTitle title="Health at a glance" subtitle="Live values from the wheelchair sensor hub" action={<a className="mini-link" href="/health">Details <ChevronRight size={13} /></a>} />
            <div className="health-grid">
              <TrendChart values={history.map((x) => x.hr)} min={45} max={140} unit=" bpm" label="Heart rate" />
              <TrendChart values={history.map((x) => x.spo2)} min={88} max={100} unit="%" label="Blood oxygen" />
              <TrendChart values={history.map((x) => x.roomTemp)} min={15} max={40} unit="°C" label="Room temperature" />
              <TrendChart values={history.map((x) => x.humidity)} min={20} max={100} unit="%" label="Humidity" />
            </div>
          </section>
          <section>
            <SectionTitle title="Connected home" subtitle="Guardian remote controls" action={<a className="mini-link" href="/automation">All devices <ChevronRight size={13} /></a>} />
            <div className="automation-grid">
              {featuredDevices.map((d) => (
                <div className="automation-item" key={d.id}>
                  <div className="auto-icon"><Lightbulb size={17} /></div>
                  <div><strong>{d.name}</strong><small>{d.room} • {d.on ? "On" : "Off"}</small></div>
                  <button className={`toggle ${d.on ? "on" : ""}`} onClick={() => toggleDevice(d.id)}><span /></button>
                </div>
              ))}
            </div>
          </section>
          <section>
            <SectionTitle title="Recent alerts" subtitle="Patient requests and system safety events" action={<a className="mini-link" href="/alerts">View all <ChevronRight size={13} /></a>} />
            <div className="alert-panel">
              {active.length === 0 ? (
                <div className="alert-item"><div className="alert-icon alert-info"><ShieldCheck size={17} /></div><div className="alert-copy"><strong>All clear</strong><p>No active alerts. The guardian system is monitoring normally.</p></div></div>
              ) : (
                active.map((a) => (
                  <div className="alert-item" key={a.id}>
                    <div className={`alert-icon alert-${a.severity}`}><BellRing size={16} /></div>
                    <div className="alert-copy"><strong>{a.sensor}</strong><p>{a.message}</p><time>{timeAgo(a.timestamp)}</time></div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
        <div className="dashboard-stack">
          <section>
            <SectionTitle title="Emergency control" subtitle="Use only when needed" action={<a className="mini-link" href="/device">Full controls <ChevronRight size={13} /></a>} />
            <div className="white-card device-control">
              <div className="control-status"><span><span className="online-dot" style={{ display: "inline-block", marginRight: 8 }} />Wheelchair control ready</span><span>{wheelchair.emergencyStopped ? "Stopped" : "Standby"}</span></div>
              <div className="dpad">
                <span /><button aria-label="forward"><Navigation size={20} /></button><span />
                <button aria-label="left"><Navigation size={20} style={{ transform: "rotate(-90deg)" }} /></button>
                <button className="stop" onClick={() => setConfirmStop(true)}><CircleStop size={19} /></button>
                <button aria-label="right"><Navigation size={20} style={{ transform: "rotate(90deg)" }} /></button>
                <span /><button aria-label="back"><Navigation size={20} style={{ transform: "rotate(180deg)" }} /></button><span />
              </div>
              <button className="emergency-button" onClick={() => setConfirmStop(true)}><CircleStop size={18} /> Emergency stop</button>
            </div>
          </section>
          <section>
            <SectionTitle title="Wheelchair status" subtitle="Onboard system overview" />
            <div className="white-card" style={{ padding: 18 }}>
              <div className="battery-row"><span>Battery</span><strong>{battery}%</strong></div>
              <div className="battery"><span style={{ width: `${battery}%` }} /></div>
              <div className="status-list">
                <div><span>Motor system</span><b>Ready</b></div>
                <div><span>Safety link</span><b>Active</b></div>
                <div><span>IoT hub</span><b>{state.connected ? "Online" : "Offline"}</b></div>
                <div><span>Device temp</span><b>{state.deviceTemp.value == null ? "—" : `${state.deviceTemp.value.toFixed(1)}°C`}</b></div>
              </div>
            </div>
          </section>
          <section>
            <SectionTitle title="Live camera" subtitle="Guardian view • integration placeholder" action={<a className="mini-link" href="/live-monitor">Open <ChevronRight size={13} /></a>} />
            <div className="camera-card">
              <div className="camera-overlay">
                <div className="camera-label"><span>CARE • PATIENT CAMERA</span><span className="camera-live"><span /> LIVE</span></div>
                <div className="camera-center"><div className="cam-ring"><Camera size={22} /></div><p>Camera feed will appear here</p></div>
                <div className="camera-label"><span>Secure guardian session</span><span>1080p</span></div>
              </div>
            </div>
          </section>
          <section>
            <SectionTitle title="Where is the wheelchair?" subtitle="Indoor location concept" action={<a className="mini-link" href="/location">Details <ChevronRight size={13} /></a>} />
            <div className="room-map">
              <div className="room bedroom">Bedroom</div><div className="room living">Living room</div><div className="room kitchen">Kitchen</div><div className="room bath">Bathroom</div><div className="room hall">Hall</div>
              <div className="wheelchair-marker">♿</div><div className="location-label">Patient • Bedroom</div>
              <div className="map-legend"><span /> wheelchair location</div>
            </div>
          </section>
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
    </div>
  );
}
