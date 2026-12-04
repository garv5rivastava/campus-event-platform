import PhaseNotice from "../../components/common/PhaseNotice";

export default function EventDetailsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PhaseNotice
        title="Event details"
        phase={6}
        description="Banner, date, venue, description and ticket availability for one event, with the button to book."
      />
    </div>
  );
}
