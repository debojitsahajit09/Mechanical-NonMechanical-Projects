"use client";

// This context holds everything that is NOT yet backed by a real service:
// patient <-> guardian requests, home automation toggles, wheelchair remote
// control extras, camera cards and profile/contact info. It is intentionally
// separate from CareDataContext (the real MQTT/IoT data layer) so the two
// can never be confused, and so this whole file can be swapped for real
// API calls later without touching the health-monitoring code path.

import React, { createContext, useContext, useState, useCallback } from "react";
import {
  PatientRequest,
  RequestType,
  HomeDevice,
  CameraFeed,
  WheelchairControlState,
  EmergencyContact,
  GuardianProfile,
  PatientProfile,
  HistoryEvent,
  HistoryCategory,
} from "@/types/care";

const REQUEST_LABELS: Record<RequestType, string> = {
  water: "Needs water",
  food: "Needs food",
  bathroom: "Needs bathroom assistance",
  assistance: "Needs general assistance",
  call: "Requesting a call",
  emergency: "Emergency - needs help now",
  general: "General help request",
};

const INITIAL_DEVICES: HomeDevice[] = [
  { id: "d1", room: "Bedroom", name: "Ceiling light", kind: "light", on: true },
  { id: "d2", room: "Bedroom", name: "Ceiling fan", kind: "fan", on: false },
  { id: "d3", room: "Living room", name: "Main light", kind: "light", on: true },
  { id: "d4", room: "Living room", name: "Air conditioner", kind: "ac", on: false },
  { id: "d5", room: "Kitchen", name: "Light", kind: "light", on: false },
  { id: "d6", room: "Bathroom", name: "Light", kind: "light", on: false },
];

const INITIAL_CAMERAS: CameraFeed[] = [
  { id: "c1", name: "Wheelchair camera", location: "Onboard", connected: false },
  { id: "c2", name: "Bedroom CCTV", location: "Bedroom", connected: false },
  { id: "c3", name: "Living room CCTV", location: "Living room", connected: false },
];

const INITIAL_CONTACTS: EmergencyContact[] = [
  { id: "e1", name: "Dr. Rahman", relation: "Physician", phone: "+880 1XXX-XXXXXX" },
  { id: "e2", name: "Neighbor - Apt 4B", relation: "Neighbor", phone: "+880 1XXX-XXXXXX" },
];

const INITIAL_HISTORY: HistoryEvent[] = [
  { id: "h1", category: "wheelchair", title: "System ready", detail: "Guardian app connected to the wheelchair hub.", timestamp: Date.now() - 1000 * 60 * 42 },
];

interface ControlsContextValue {
  requests: PatientRequest[];
  simulateRequest: (type: RequestType) => void;
  acknowledgeRequest: (id: string) => void;
  resolveRequest: (id: string) => void;

  devices: HomeDevice[];
  toggleDevice: (id: string) => void;

  cameras: CameraFeed[];

  wheelchair: WheelchairControlState;
  setWheelchairEnabled: (enabled: boolean) => void;
  setWheelchairMode: (mode: WheelchairControlState["mode"]) => void;
  emergencyStop: () => void;
  resumeFromStop: () => void;

  contacts: EmergencyContact[];
  guardian: GuardianProfile;
  patient: PatientProfile;

  history: HistoryEvent[];
  logEvent: (category: HistoryCategory, title: string, detail: string) => void;
}

const ControlsContext = createContext<ControlsContextValue | null>(null);

export function ControlsProvider({ children }: { children: React.ReactNode }) {
  const [requests, setRequests] = useState<PatientRequest[]>([]);
  const [devices, setDevices] = useState<HomeDevice[]>(INITIAL_DEVICES);
  const [cameras] = useState<CameraFeed[]>(INITIAL_CAMERAS);
  const [contacts] = useState<EmergencyContact[]>(INITIAL_CONTACTS);
  const [history, setHistory] = useState<HistoryEvent[]>(INITIAL_HISTORY);
  const [wheelchair, setWheelchair] = useState<WheelchairControlState>({
    enabled: true,
    mode: "assisted",
    motorLeft: "ready",
    motorRight: "ready",
    emergencyStopped: false,
  });

  const guardian: GuardianProfile = {
    name: "Guardian Account",
    relation: "Primary caregiver",
    phone: "+880 1XXX-XXXXXX",
    email: "guardian@example.com",
  };
  const patient: PatientProfile = {
    name: "CARE Patient",
    age: 0,
    condition: "Mobility assistance",
    wheelchairId: "CARE-WC-01",
  };

  const logEvent = useCallback((category: HistoryCategory, title: string, detail: string) => {
    setHistory((prev) => [{ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, category, title, detail, timestamp: Date.now() }, ...prev].slice(0, 200));
  }, []);

  const simulateRequest = useCallback(
    (type: RequestType) => {
      const req: PatientRequest = { id: `${Date.now()}`, type, label: REQUEST_LABELS[type], timestamp: Date.now(), status: "pending" };
      setRequests((prev) => [req, ...prev]);
      logEvent("request", REQUEST_LABELS[type], "Sent from the patient application (demo).");
    },
    [logEvent]
  );

  const acknowledgeRequest = useCallback((id: string) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: "acknowledged" } : r)));
  }, []);

  const resolveRequest = useCallback(
    (id: string) => {
      setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: "resolved" } : r)));
      const r = requests.find((x) => x.id === id);
      if (r) logEvent("request", `${r.label} - resolved`, "Marked as handled by the guardian.");
    },
    [requests, logEvent]
  );

  const toggleDevice = useCallback(
    (id: string) => {
      setDevices((prev) => prev.map((d) => (d.id === id ? { ...d, on: !d.on } : d)));
      const d = devices.find((x) => x.id === id);
      if (d) logEvent("wheelchair" as HistoryCategory, `${d.name} turned ${d.on ? "off" : "on"}`, `${d.room} - home automation`);
    },
    [devices, logEvent]
  );

  const setWheelchairEnabled = useCallback(
    (enabled: boolean) => {
      setWheelchair((prev) => ({ ...prev, enabled }));
      logEvent("wheelchair", enabled ? "Wheelchair enabled" : "Wheelchair disabled", "Changed by guardian.");
    },
    [logEvent]
  );

  const setWheelchairMode = useCallback(
    (mode: WheelchairControlState["mode"]) => {
      setWheelchair((prev) => ({ ...prev, mode }));
      logEvent("wheelchair", `Operating mode set to ${mode}`, "Changed by guardian.");
    },
    [logEvent]
  );

  const emergencyStop = useCallback(() => {
    setWheelchair((prev) => ({ ...prev, emergencyStopped: true }));
    logEvent("wheelchair", "Emergency stop triggered", "All wheelchair motion halted by guardian.");
  }, [logEvent]);

  const resumeFromStop = useCallback(() => {
    setWheelchair((prev) => ({ ...prev, emergencyStopped: false }));
    logEvent("wheelchair", "Wheelchair resumed", "Emergency stop cleared by guardian.");
  }, [logEvent]);

  return (
    <ControlsContext.Provider
      value={{
        requests,
        simulateRequest,
        acknowledgeRequest,
        resolveRequest,
        devices,
        toggleDevice,
        cameras,
        wheelchair,
        setWheelchairEnabled,
        setWheelchairMode,
        emergencyStop,
        resumeFromStop,
        contacts,
        guardian,
        patient,
        history,
        logEvent,
      }}
    >
      {children}
    </ControlsContext.Provider>
  );
}

export function useControls() {
  const ctx = useContext(ControlsContext);
  if (!ctx) throw new Error("useControls must be used within ControlsProvider");
  return ctx;
}

export { REQUEST_LABELS };
