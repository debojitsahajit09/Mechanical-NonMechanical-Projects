"use client";
import { useState } from "react";
import { Camera, Maximize2, Mic, ShieldCheck, X } from "lucide-react";
import { useControls } from "@/context/ControlsContext";

export default function LiveMonitor() {
  const { cameras } = useControls();
  const [full, setFull] = useState<string | null>(null);
  const fullCam = cameras.find((c) => c.id === full);

  return (
    <div>
      <div className="page-title">
        <div>
          <h1>Camera / Live Monitor</h1>
          <p>Guardian-side camera and patient observation. Feeds are placeholders until a camera stream is connected - never shown as live when there is no real connection.</p>
        </div>
        <span className="status-chip status-good">UI ready</span>
      </div>

      <div className="camera-grid">
        {cameras.map((cam) => (
          <div className="camera-card" key={cam.id} style={{ height: 260 }}>
            <div className="camera-overlay">
              <div className="camera-label">
                <span>{cam.name.toUpperCase()}</span>
                <span className="camera-live" style={{ opacity: cam.connected ? 1 : 0.35 }}><span /> {cam.connected ? "LIVE" : "OFFLINE"}</span>
              </div>
              <div className="camera-center">
                <div className="cam-ring"><Camera size={26} /></div>
                <p>{cam.connected ? "Streaming" : `${cam.location} • camera backend not connected yet`}</p>
              </div>
              <div className="camera-label">
                <span>Guardian-only session</span>
                <button className="icon-button" style={{ background: "transparent", border: "1px solid rgba(255,255,255,.3)", color: "#fff", width: 30, height: 30 }} onClick={() => setFull(cam.id)} aria-label="Full screen">
                  <Maximize2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 20 }} />
      <div className="quick-grid">
        <div className="quick-button">
          <div className="qicon"><Mic size={18} /></div>
          <div><strong>Talk to patient</strong><span>Two-way voice integration</span></div>
        </div>
        <div className="quick-button">
          <div className="qicon"><ShieldCheck size={18} /></div>
          <div><strong>Privacy mode</strong><span>Camera access indicator</span></div>
        </div>
      </div>

      {fullCam && (
        <div className="camera-card full">
          <button className="camera-close" onClick={() => setFull(null)} aria-label="Close full screen"><X size={18} /></button>
          <div className="camera-overlay">
            <div className="camera-label">
              <span>{fullCam.name.toUpperCase()}</span>
              <span className="camera-live" style={{ opacity: fullCam.connected ? 1 : 0.35 }}><span /> {fullCam.connected ? "LIVE" : "OFFLINE"}</span>
            </div>
            <div className="camera-center">
              <div className="cam-ring" style={{ width: 90, height: 90 }}><Camera size={34} /></div>
              <p>{fullCam.connected ? "Streaming" : `${fullCam.location} • camera backend not connected yet`}</p>
            </div>
            <div className="camera-label"><span>Guardian-only session</span><span>1080p</span></div>
          </div>
        </div>
      )}
    </div>
  );
}
