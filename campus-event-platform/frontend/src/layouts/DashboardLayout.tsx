// Layout for organizer, admin and volunteer screens:
// sidebar on desktop, slide-in drawer on mobile, page content on the right.
import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, ArrowLeft } from "lucide-react";
import Logo from "../components/brand/Logo";
import Badge from "../components/ui/Badge";
import ScrollToTop from "../components/common/ScrollToTop";
import { DASHBOARD_NAV } from "../constants/navigation";
import { ROLE_LABELS } from "../types/user";
import type { UserRole } from "../types/user";
import { cn } from "../utils/cn";

interface DashboardLayoutProps {
  role: Exclude<UserRole, "student">;
}

function SidebarContent({ role }: DashboardLayoutProps) {
  const items = DASHBOARD_NAV[role];

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Logo to={`/${role}`} />
      </div>

      <div className="px-5 pb-4">
        <Badge tone="dark">{ROLE_LABELS[role]}</Badge>
      </div>

      <nav className="flex-1 space-y-1 px-3" aria-label={`${ROLE_LABELS[role]} navigation`}>
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-semibold transition-colors",
                isActive ? "bg-brand-50 text-brand-700" : "text-ink-700 hover:bg-ink-100 hover:text-ink-900"
              )
            }
          >
            <item.icon className="h-[18px] w-[18px]" aria-hidden />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-ink-100 p-3">
        <NavLink
          to="/"
          className="flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-semibold text-ink-500 hover:bg-ink-100 hover:text-ink-900"
        >
          <ArrowLeft className="h-[18px] w-[18px]" aria-hidden />
          Back to events site
        </NavLink>
      </div>
    </div>
  );
}

export default function DashboardLayout({ role }: DashboardLayoutProps) {
  const location = useLocation();
  // Same trick as the Navbar: the drawer closes by itself when the page changes.
  const [openedOnPath, setOpenedOnPath] = useState<string | null>(null);
  const drawerOpen = openedOnPath === location.pathname;

  function setDrawerOpen(open: boolean) {
    setOpenedOnPath(open ? location.pathname : null);
  }

  return (
    <div className="min-h-screen bg-ink-50">
      <ScrollToTop />

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-ink-100 bg-white lg:block">
        <SidebarContent role={role} />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <button
            type="button"
            className="absolute inset-0 bg-ink-950/40"
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-white shadow-lift">
            <button
              type="button"
              className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-700 hover:bg-ink-100"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent role={role} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-ink-100 bg-white/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-900 hover:bg-ink-100 lg:hidden"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-semibold text-ink-500 lg:hidden">{ROLE_LABELS[role]}</span>
          </div>
          {/* Until sign-in exists (Phase 4) these screens are open for layout preview */}
          <Badge tone="warning">Preview, sign-in comes in Phase 4</Badge>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
