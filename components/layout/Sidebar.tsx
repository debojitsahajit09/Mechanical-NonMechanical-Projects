"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartHandshake, ShieldCheck } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { cn } from "@/lib/utils";
import { useCareData } from "@/context/CareDataContext";
import { useControls } from "@/context/ControlsContext";

export function Sidebar() {
  const pathname = usePathname();
  const { state, alerts } = useCareData();
  const { patient } = useControls();
  const unread = alerts.filter((a) => !a.acknowledged).length;
  return (
    <aside className="guardian-sidebar">
      <div className="brand-block">
        <div className="care-mark"><HeartHandshake size={22} /></div>
        <div><div className="care-name">C.A.R.E</div><div className="care-sub">Guardian</div></div>
      </div>
      <div className="patient-mini">
        <div className="patient-avatar">
          {patient.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
        </div>
        <div><strong>{patient.name}</strong><span>{state.connected ? "Connected wheelchair" : "Wheelchair offline"}</span></div>
        <span className="online-dot" style={!state.connected ? { background: "#e0e4ec", boxShadow: "0 0 0 4px #f2f3f6" } : undefined} />
      </div>
      <nav className="guardian-nav">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={cn("guardian-nav-item", active && "active")}>
              <Icon size={19} />
              <span>{item.label}</span>
              {item.href === "/alerts" && unread > 0 && <b className="nav-badge">{unread}</b>}
            </Link>
          );
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="secure-note"><ShieldCheck size={17} /><span>Private caregiver space</span></div>
        <div className="guardian-profile"><div className="profile-avatar">G</div><div><strong>Guardian</strong><span>Caregiver account</span></div></div>
      </div>
    </aside>
  );
}
