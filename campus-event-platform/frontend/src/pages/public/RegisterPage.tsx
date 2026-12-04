import PhaseNotice from "../../components/common/PhaseNotice";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PhaseNotice
        title="Create a student account"
        phase={4}
        description="Register with your @gla.ac.in email and verify it with a one-time code."
      />
    </div>
  );
}
