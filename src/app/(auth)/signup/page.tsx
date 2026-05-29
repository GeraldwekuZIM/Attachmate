import { AuthFormShell } from "@/components/auth/auth-form-shell";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <AuthFormShell
      title="Create your AttachMate workspace"
      description="Set up your account, personalize your goals, and build an internship pipeline that finally feels manageable."
      footerLabel="Already have an account?"
      footerHref="/login"
      footerAction="Log in"
    >
      <SignupForm />
    </AuthFormShell>
  );
}
