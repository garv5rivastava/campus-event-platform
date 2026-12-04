import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

interface LogoProps {
  to?: string;
  light?: boolean; // white text for dark backgrounds
  className?: string;
}

// CampusPass logo: a ticket mark with a perforation line + wordmark.
export default function Logo({ to = "/", light = false, className }: LogoProps) {
  return (
    <Link to={to} className={cn("inline-flex items-center gap-2.5", className)} aria-label="CampusPass home">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#D7263D" />
        <path
          d="M8 11a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V21a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5Z"
          fill="#fff"
        />
        <path d="M18 10v12" stroke="#D7263D" strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
      <span className={cn("font-display text-xl font-extrabold tracking-tight", light ? "text-white" : "text-ink-900")}>
        CampusPass
      </span>
    </Link>
  );
}
