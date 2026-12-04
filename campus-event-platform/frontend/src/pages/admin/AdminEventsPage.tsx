import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function AdminEventsPage() {
  return (
    <>
      <PageHeader title="All events" description="All events on the platform" />
      <PhaseNotice
        title="All events"
        phase={5}
        description="Every event on the platform, filterable by status and organizer."
      />
    </>
  );
}
