import type { LucideIcon } from "lucide-react";
import { CloudSun, Heart, LayoutDashboard, LineChart, Star } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const DASHBOARD_NAV_ITEMS: NavItem[] = [
  { href: "#current", label: "Overview", icon: LayoutDashboard },
  { href: "#forecast", label: "Forecast", icon: CloudSun },
  { href: "#trends", label: "Trends", icon: LineChart },
  { href: "#highlights", label: "Highlights", icon: Star },
  { href: "#favorites", label: "Favorites", icon: Heart },
];
