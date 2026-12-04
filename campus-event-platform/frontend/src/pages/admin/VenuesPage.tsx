import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function VenuesPage() {
  return (
    <>
      <PageHeader title="Venues" description="Seat layouts and capacities" />
      <PhaseNotice
        title="Venues"
        phase={5}
        description="Auditoriums and grounds with their seat layouts, zones and safe capacities."
      />
    </>
  );
}
