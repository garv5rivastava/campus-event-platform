import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function CreateEventPage() {
  return (
    <>
      <PageHeader title="Create event" description="New events are reviewed by an admin before students can see them" />
      <PhaseNotice
        title="Create event"
        phase={5}
        description="Title, description, date, venue, category, banner, indoor or outdoor type, prices and zone capacities. Submitted events go to the admin for approval."
      />
    </>
  );
}
