// Top navigation for public and student pages.
// - On the home page it starts transparent over the dark hero, then turns white after scrolling.
// - It slides away when scrolling down and comes back when scrolling up.
// Phase 4 will swap the Sign in / Create account buttons for the user's menu once logged in.
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import Logo from "../brand/Logo";
import Button from "../ui/Button";
import { cn } from "../../utils/cn";

const links = [
  { label: "Events", to: "/events" },
  { label: "My tickets", to: "/my-tickets" },
];

export default function Navbar() {
  const location = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Remember on which page the menu was opened; changing page closes it automatically.
  const [openedOnPath, setOpenedOnPath] = useState<string | null>(null);
  const menuOpen = openedOnPath === location.pathname;

  function setMenuOpen(open: boolean) {
    setOpenedOnPath(open ? location.pathname : null);
  }

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(current > 40);
    // hide when going down past the top area, show when going up
    setHidden(current > previous && current > 300);
  });

  const overDarkHero = location.pathname === "/" && !scrolled && !menuOpen;

  return (
    <motion.header
      animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "sticky top-0 z-40 transition-colors duration-300",
        overDarkHero ? "bg-transparent" : "border-b border-ink-100 bg-white/90 backdrop-blur"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo light={overDarkHero} />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                    isActive
                      ? "text-brand-500"
                      : overDarkHero
                        ? "text-ink-300 hover:text-white"
                        : "text-ink-700 hover:text-ink-900"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            to="/login"
            variant="ghost"
            size="sm"
            className={overDarkHero ? "text-white hover:bg-white/10 hover:text-white" : undefined}
          >
            Sign in
          </Button>
          <Button to="/register" size="sm">
            Create account
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden",
            overDarkHero ? "text-white hover:bg-white/10" : "text-ink-900 hover:bg-ink-100"
          )}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-ink-100 bg-white md:hidden"
          >
            <div className="px-4 pb-5 pt-2">
              <nav className="flex flex-col" aria-label="Mobile">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      cn(
                        "rounded-lg px-3 py-3 text-base font-semibold",
                        isActive ? "bg-brand-50 text-brand-700" : "text-ink-800"
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button to="/login" variant="secondary" fullWidth>
                  Sign in
                </Button>
                <Button to="/register" fullWidth>
                  Create account
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
