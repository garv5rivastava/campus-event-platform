import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function ScannerPage() {
  return (
    <>
      <PageHeader title="Scan tickets" description="Gate entry check" />
      <PhaseNotice
        title="Scan tickets"
        phase={9}
        description="Point the camera at a ticket QR. The server checks it and shows Admitted, Already used, Cancelled or Invalid."
      />
    </>
  );
}
