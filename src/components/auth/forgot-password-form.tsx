"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/env";

const forgotPasswordSchema = z.object({
  email: z.email(),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(values: ForgotPasswordValues) {
    setIsSubmitting(true);

    try {
      if (isSupabaseConfigured) {
        const supabase = createSupabaseBrowserClient();

        await supabase?.auth.resetPasswordForEmail(values.email, {
          redirectTo: "http://localhost:3000/login",
        });
      }

      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="inset-card border-primary/12 bg-[linear-gradient(135deg,rgba(52,89,242,0.08),rgba(255,255,255,0.78))] p-5 text-sm leading-6 text-muted-foreground shadow-[0_22px_40px_-34px_rgba(52,89,242,0.42)]">
        If that email exists, a reset link has been prepared. In demo mode, this
        screen acts as a polished placeholder until Supabase email templates are
        fully wired.
      </div>
    );
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-2">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          type="email"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        {errors.email ? (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        ) : null}
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : null}
        Send reset instructions
      </Button>
    </form>
  );
}
