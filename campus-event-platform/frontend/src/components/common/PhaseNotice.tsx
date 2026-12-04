// Honest marker for screens whose feature is not built yet.
// It names the phase, so nobody mistakes it for a finished feature during the demo.
import { Construction } from "lucide-react";
import Badge from "../ui/Badge";

interface PhaseNoticeProps {
  title: string;
  phase: number;
  description: string;
}

export default function PhaseNotice({ title, phase, description }: PhaseNoticeProps) {
  return (
    <div className="rounded-[var(--radius-panel)] border border-dashed border-ink-300 bg-white px-6 py-14 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-warning-50 text-warning-700">
        <Construction className="h-6 w-6" aria-hidden />
      </div>
      <Badge tone="warning">Planned for Phase {phase}</Badge>
      <h2 className="mt-3 text-xl font-bold text-ink-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink-500">{description}</p>
    </div>
  );
}
