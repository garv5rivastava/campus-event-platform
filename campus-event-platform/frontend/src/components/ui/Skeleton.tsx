import { cn } from "../../utils/cn";

// Grey placeholder block shown while data loads.
export default function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-lg bg-ink-100", className)} />;
}
