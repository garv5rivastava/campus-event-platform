import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function ScanHistoryPage() {
  return (
    <>
      <PageHeader title="Scan history" description="Your recent scans" />
      <PhaseNotice
        title="Scan history"
        phase={9}
        description="Every scan you made at your gate, with its result and time."
      />
    </>
  );
}
