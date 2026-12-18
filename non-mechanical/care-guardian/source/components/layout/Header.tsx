"use client";
import { Bell, ChevronDown, Search, Wifi } from "lucide-react";
import { useCareData } from "@/context/CareDataContext";
import { timeAgo } from "@/lib/utils";

export function Header() {
  const { state, alerts } = useCareData();
  const unread = alerts.filter(a => !a.acknowledged).length;
  return <header className="guardian-header">
    <div className="header-mobile-brand"><span className="care-mark small"><span>✦</span></span><strong>C.A.R.E</strong></div>
    <div className="header-search"><Search size={17}/><span>Search patient, device or alert</span><kbd>⌘ K</kbd></div>
    <div className="header-actions">
      <div className="sync-status"><Wifi size={16}/><span>{state.connected ? "Live synced" : "Waiting for data"}</span><small>{timeAgo(state.lastUpdate)}</small></div>
      <button className="icon-button" aria-label="Notifications"><Bell size={19}/>{unread > 0 && <b>{unread}</b>}</button>
      <button className="guardian-account"><span className="profile-avatar small">G</span><span><strong>Guardian</strong><small>Caregiver</small></span><ChevronDown size={15}/></button>
    </div>
  </header>;
}
