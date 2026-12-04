// Sidebar links for every dashboard role, kept in one place.
import {
  LayoutDashboard,
  CalendarPlus,
  CalendarDays,
  ClipboardCheck,
  Building2,
  Users,
  ScanLine,
  History,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { UserRole } from "../types/user";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean; // highlight only on the exact path
}

export const DASHBOARD_NAV: Record<Exclude<UserRole, "student">, NavItem[]> = {
  organizer: [
    { label: "Overview", to: "/organizer", icon: LayoutDashboard, end: true },
    { label: "My events", to: "/organizer/events", icon: CalendarDays, end: true },
    { label: "Create event", to: "/organizer/events/new", icon: CalendarPlus },
  ],
  admin: [
    { label: "Overview", to: "/admin", icon: LayoutDashboard, end: true },
    { label: "Approvals", to: "/admin/approvals", icon: ClipboardCheck },
    { label: "All events", to: "/admin/events", icon: CalendarDays },
    { label: "Venues", to: "/admin/venues", icon: Building2 },
    { label: "Users", to: "/admin/users", icon: Users },
  ],
  volunteer: [
    { label: "Scan tickets", to: "/volunteer", icon: ScanLine, end: true },
    { label: "Scan history", to: "/volunteer/history", icon: History },
  ],
};
