import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function AdminOverviewPage() {
  return (
    <>
      <PageHeader title="Overview" description="Platform activity" />
      <PhaseNotice
        title="Overview"
        phase={10}
        description="Total users, events, pending approvals, bookings and check-ins, counted from the database."
      />
    </>
  );
}
