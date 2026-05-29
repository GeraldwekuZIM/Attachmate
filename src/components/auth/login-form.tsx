"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { AuthUser } from "@/types";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const { setAuthUser } = useAttachmate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "demo@attachmate.app",
      password: "attachmate",
    },
  });

  async function onSubmit(values: LoginValues) {
    setIsSubmitting(true);

    try {
      if (isSupabaseConfigured) {
        const supabase = createSupabaseBrowserClient();

        if (supabase) {
          const { error } = await supabase.auth.signInWithPassword(values);
          if (error) {
            throw error;
          }

          setAuthUser({
            email: values.email,
            mode: "supabase",
          } satisfies AuthUser);
        }
      } else {
        setAuthUser({
          email: values.email,
          mode: "demo",
        });
      }

      router.push("/dashboard");
    } catch {
      setAuthUser({
        email: values.email,
        mode: "demo",
      });
      router.push("/dashboard");
    } finally {
      setIsSubmitting(false);
    }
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
      <div className="grid gap-2">
        <div className="flex items-center justify-between gap-3">
          <Label htmlFor="password">Password</Label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <Input
          id="password"
          type="password"
          aria-invalid={!!errors.password}
          {...register("password")}
        />
        {errors.password ? (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        ) : null}
      </div>
      <div className="inset-card px-4 py-3 text-sm leading-6 text-muted-foreground">
        Demo credentials are prefilled so you can explore the product quickly,
        even before Supabase auth is fully configured.
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : null}
        Continue to dashboard
      </Button>
    </form>
  );
}
