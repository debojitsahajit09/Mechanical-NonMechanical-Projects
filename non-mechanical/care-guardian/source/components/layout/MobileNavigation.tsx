"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { cn } from "@/lib/utils";

const MORE_HREFS = new Set(["/", "/health", "/alerts", "/live-monitor"]);

export function MobileNavigation() {
  const pathname = usePathname();
  const primary = NAV_ITEMS.filter((x) => x.primary);
  const onMoreSection = !primary.some((x) => x.href === pathname);
  return (
    <nav className="mobile-nav">
      {primary.map((x) => {
        const Icon = x.icon;
        return (
          <Link key={x.href} href={x.href} className={cn(pathname === x.href && "active")}>
            <Icon size={19} />
            <span>{x.shortLabel}</span>
          </Link>
        );
      })}
      <Link href="/more" className={cn(onMoreSection && "active")}>
        <Menu size={19} />
        <span>More</span>
      </Link>
    </nav>
  );
}
