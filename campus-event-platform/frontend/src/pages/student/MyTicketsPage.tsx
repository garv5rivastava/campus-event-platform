import PhaseNotice from "../../components/common/PhaseNotice";

export default function MyTicketsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PhaseNotice
        title="My tickets"
        phase={8}
        description="Your booked tickets with their QR codes, booking status and a printable view."
      />
    </div>
  );
}
