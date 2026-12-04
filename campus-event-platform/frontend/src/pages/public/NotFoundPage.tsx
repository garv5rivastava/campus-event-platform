import { TicketX } from "lucide-react";
import Button from "../../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <TicketX className="h-7 w-7" aria-hidden />
      </div>
      <h1 className="mt-5 text-3xl font-bold text-ink-900">This page doesn’t exist</h1>
      <p className="mt-2 text-ink-500">The link may be wrong, or the page was moved. Check the address or go back to events.</p>
      <div className="mt-7 flex gap-2">
        <Button to="/events">Browse events</Button>
        <Button to="/" variant="secondary">
          Go home
        </Button>
      </div>
    </div>
  );
}
