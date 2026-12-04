import PhaseNotice from "../../components/common/PhaseNotice";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PhaseNotice
        title="Profile"
        phase={4}
        description="Your name, college email and roll number."
      />
    </div>
  );
}
