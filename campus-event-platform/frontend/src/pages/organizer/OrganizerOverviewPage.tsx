import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function OrganizerOverviewPage() {
  return (
    <>
      <PageHeader title="Overview" description="Your events at a glance" />
      <PhaseNotice
        title="Overview"
        phase={10}
        description="Bookings, tickets sold, remaining capacity and attendance for your events, from real booking data."
      />
    </>
  );
}
