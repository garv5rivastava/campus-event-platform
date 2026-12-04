// Small status label: event status, booking status, roles, VIP...
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

type Tone = "neutral" | "brand" | "success" | "warning" | "danger" | "gold" | "dark";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-ink-100 text-ink-700",
  brand: "bg-brand-50 text-brand-700",
  success: "bg-success-50 text-success-600",
  warning: "bg-warning-50 text-warning-700",
  danger: "bg-danger-50 text-danger-600",
  gold: "bg-gold-100 text-gold-700",
  dark: "bg-ink-900 text-white",
};

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

export default function Badge({ tone = "neutral", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
