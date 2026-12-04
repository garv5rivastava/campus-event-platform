import { Loader2 } from "lucide-react";
import { cn } from "../../utils/cn";

interface SpinnerProps {
  label?: string;
  className?: string;
}

// Loading indicator. Pass a label to show text next to it.
export default function Spinner({ label, className }: SpinnerProps) {
  return (
    <div role="status" className={cn("flex items-center justify-center gap-2 text-ink-500", className)}>
      <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
      <span className={label ? "text-sm" : "sr-only"}>{label ?? "Loading"}</span>
    </div>
  );
}
