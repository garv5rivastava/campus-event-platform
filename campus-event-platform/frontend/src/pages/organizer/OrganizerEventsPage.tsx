import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function OrganizerEventsPage() {
  return (
    <>
      <PageHeader title="My events" description="Events you have created" />
      <PhaseNotice
        title="My events"
        phase={5}
        description="Every event you created, with its approval status: draft, pending, approved or rejected."
      />
    </>
  );
}
