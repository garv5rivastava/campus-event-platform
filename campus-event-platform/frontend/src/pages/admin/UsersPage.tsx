import PageHeader from "../../components/common/PageHeader";
import PhaseNotice from "../../components/common/PhaseNotice";

export default function UsersPage() {
  return (
    <>
      <PageHeader title="Users" description="Accounts and roles" />
      <PhaseNotice
        title="Users"
        phase={4}
        description="All accounts. Create organizer and volunteer accounts here."
      />
    </>
  );
}
