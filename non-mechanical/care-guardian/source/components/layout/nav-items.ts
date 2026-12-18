import {
  Activity,
  BellRing,
  Camera,
  LayoutDashboard,
  MapPin,
  Settings,
  ShieldCheck,
  HeartPulse,
  Lightbulb,
  LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  shortLabel: string; // used on mobile bottom nav
  icon: LucideIcon;
  primary?: boolean; // shown in mobile bottom nav (max 4, plus "More")
}

// Matches the 9 main sections: Home, Health, Wheelchair, Alerts, Location,
// Home Automation, Camera / Live Monitor, History, Settings.
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home / Overview", shortLabel: "Home", icon: LayoutDashboard, primary: true },
  { href: "/health", label: "Health", shortLabel: "Health", icon: HeartPulse, primary: true },
  { href: "/device", label: "Wheelchair", shortLabel: "Chair", icon: Activity },
  { href: "/alerts", label: "Alerts", shortLabel: "Alerts", icon: BellRing, primary: true },
  { href: "/location", label: "Location", shortLabel: "Map", icon: MapPin },
  { href: "/automation", label: "Home Automation", shortLabel: "Home", icon: Lightbulb },
  { href: "/live-monitor", label: "Camera", shortLabel: "Camera", icon: Camera, primary: true },
  { href: "/history", label: "History", shortLabel: "History", icon: ShieldCheck },
  { href: "/settings", label: "Settings", shortLabel: "Settings", icon: Settings },
];
