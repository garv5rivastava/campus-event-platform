import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function ApprovalsPage() {
  return (
    <>
      <PageHeader title="Approvals" description="Events waiting for your review" />
      <PhaseNotice
        title="Approvals"
        phase={5}
        description="Events waiting for review. Approve to publish them to students, or reject with a reason."
      />
    </>
  );
}
