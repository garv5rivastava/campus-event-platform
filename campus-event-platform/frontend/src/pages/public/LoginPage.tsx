import PhaseNotice from "../../components/common/PhaseNotice";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PhaseNotice
        title="Sign in"
        phase={4}
        description="Sign in with your college email and password. Students, organizers, admins and volunteers all use this page."
      />
    </div>
  );
}
