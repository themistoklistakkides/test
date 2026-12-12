import {
  LayoutDashboard, Map, Building2, KeyRound, History, TrendingUp, MapPin,
  Store, Ruler, BarChart3, FileText, Briefcase, Settings, ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  phase: string;
  priority: "P0" | "P1" | "P2" | "P3";
  blocker?: string;
};

// Status is honest: nothing below has data yet. Blockers mirror docs/ROADMAP.md.
export const NAV: NavItem[] = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard, phase: "1", priority: "P0" },
  { href: "/map", label: "Explore Map", icon: Map, phase: "2", priority: "P0" },
  { href: "/property", label: "Property Intelligence", icon: Building2, phase: "2", priority: "P0", blocker: "DLS authorisation for the VPS IP" },
  { href: "/rental", label: "Rental Intelligence", icon: KeyRound, phase: "4", priority: "P0", blocker: "Portal terms review and Apify test approval" },
  { href: "/valuations", label: "Historical Valuations", icon: History, phase: "3", priority: "P1", blocker: "DLS valuation service and written terms" },
  { href: "/opportunities", label: "Investment Opportunities", icon: TrendingUp, phase: "7", priority: "P1", blocker: "Needs rental and sale comparables" },
  { href: "/location", label: "Location Intelligence", icon: MapPin, phase: "5", priority: "P1" },
  { href: "/site-selection", label: "Commercial Site Selection", icon: Store, phase: "5+", priority: "P2" },
  { href: "/feasibility", label: "Development Feasibility", icon: Ruler, phase: "6+", priority: "P2", blocker: "Planning parameters are not in the DLS API" },
  { href: "/market", label: "Market Analytics", icon: BarChart3, phase: "4", priority: "P1" },
  { href: "/reports", label: "Reports", icon: FileText, phase: "8", priority: "P1" },
  { href: "/portfolio", label: "Portfolio", icon: Briefcase, phase: "8", priority: "P2" },
  { href: "/data-quality", label: "Data Quality", icon: ShieldCheck, phase: "1", priority: "P0" },
  { href: "/settings", label: "Settings", icon: Settings, phase: "8", priority: "P3" },
];

export const findNav = (href: string) => NAV.find((n) => n.href === href);
