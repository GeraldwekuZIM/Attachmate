"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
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

const signupSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  email: z.email(),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type SignupValues = z.infer<typeof signupSchema>;

export function SignupForm() {
  const router = useRouter();
  const { setAuthUser, profile, updateProfile } = useAttachmate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: profile.fullName,
      email: "demo@attachmate.app",
      password: "attachmate",
    },
  });

  async function onSubmit(values: SignupValues) {
    setIsSubmitting(true);

    try {
      if (isSupabaseConfigured) {
        const supabase = createSupabaseBrowserClient();

        if (supabase) {
          const { error } = await supabase.auth.signUp({
            email: values.email,
            password: values.password,
            options: {
              data: {
                full_name: values.fullName,
              },
            },
          });

          if (error) {
            throw error;
          }

          setAuthUser({
            email: values.email,
            mode: "supabase",
          });
        }
      } else {
        setAuthUser({
          email: values.email,
          mode: "demo",
        });
      }

      updateProfile({
        ...profile,
        fullName: values.fullName,
      });
      router.push("/onboarding");
    } catch {
      setAuthUser({
        email: values.email,
        mode: "demo",
      });
      updateProfile({
        ...profile,
        fullName: values.fullName,
      });
      router.push("/onboarding");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-2">
        <Label htmlFor="fullName">Full name</Label>
        <Input
          id="fullName"
          aria-invalid={!!errors.fullName}
          {...register("fullName")}
        />
        {errors.fullName ? (
          <p className="text-sm text-destructive">{errors.fullName.message}</p>
        ) : null}
      </div>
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
        <Label htmlFor="password">Create password</Label>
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
        You&apos;ll personalize your internship interests right after signup, so
        AttachMate can tailor the dashboard immediately.
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : null}
        Create account
      </Button>
    </form>
  );
}
