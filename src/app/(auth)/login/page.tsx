import { AuthFormShell } from "@/components/auth/auth-form-shell";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <AuthFormShell
      title="Log back in and pick up where you left off"
      description="Return to your internship tracker, saved roles, and CV drafts without losing momentum."
      footerLabel="Need an account?"
      footerHref="/signup"
      footerAction="Create one"
    >
      <LoginForm />
    </AuthFormShell>
  );
}
