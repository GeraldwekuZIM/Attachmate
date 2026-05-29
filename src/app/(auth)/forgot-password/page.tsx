import { AuthFormShell } from "@/components/auth/auth-form-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthFormShell
      title="Reset your password"
      description="We’ll get you back into your career workspace quickly. This flow is scaffolded for Supabase auth and works gracefully in demo mode."
      footerLabel="Remembered it?"
      footerHref="/login"
      footerAction="Back to login"
    >
      <ForgotPasswordForm />
    </AuthFormShell>
  );
}
