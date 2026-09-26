"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/nav-items";

// Secondary navigation surface for small screens - the bottom nav only has
// room for a few primary sections, everything else lives here.
export default function More() {
  const secondary = NAV_ITEMS.filter((x) => !x.primary);
  return (
    <div>
      <div className="page-title">
        <div>
          <h1>More</h1>
          <p>Wheelchair control, location, home automation, history and settings.</p>
        </div>
      </div>
      <div className="page-card" style={{ padding: 8 }}>
        {secondary.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="more-row">
              <span className="more-row-icon"><Icon size={18} /></span>
              <span className="more-row-label">{item.label}</span>
              <ChevronRight size={16} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
