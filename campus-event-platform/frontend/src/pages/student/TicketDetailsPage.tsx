import PhaseNotice from "../../components/common/PhaseNotice";

export default function TicketDetailsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PhaseNotice
        title="Ticket"
        phase={8}
        description="One ticket with its QR code, seat or zone, and entry status."
      />
    </div>
  );
}
