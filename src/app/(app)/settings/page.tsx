"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BellRing, DatabaseZap, ShieldCheck } from "lucide-react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isSupabaseConfigured } from "@/lib/supabase/env";

type SettingToggle = {
  label: string;
  enabled: boolean;
  onToggle: () => void;
};

export default function SettingsPage() {
  const router = useRouter();
  const { authUser, setAuthUser } = useAttachmate();
  const [deadlineAlerts, setDeadlineAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const toggles: SettingToggle[] = [
    {
      label: "Deadline reminders",
      enabled: deadlineAlerts,
      onToggle: () => setDeadlineAlerts((current) => !current),
    },
    {
      label: "Weekly summary",
      enabled: weeklyDigest,
      onToggle: () => setWeeklyDigest((current) => !current),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Settings"
        title="Manage account basics and product preferences"
        description="Keep the experience aligned to your workflow, notification habits, and backend readiness."
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-primary" />
              Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="inset-card p-4">
              <p className="text-sm text-muted-foreground">Signed in as</p>
              <p className="mt-2 font-semibold text-foreground">
                {authUser?.email ?? "demo@attachmate.app"}
              </p>
            </div>
            <div className="flex gap-3">
              <Badge>{authUser?.mode ?? "demo"}</Badge>
              <Badge variant={isSupabaseConfigured ? "success" : "secondary"}>
                {isSupabaseConfigured ? "Supabase ready" : "Demo mode"}
              </Badge>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setAuthUser(null);
                router.push("/login");
              }}
            >
              Sign out
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BellRing className="size-5 text-primary" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {toggles.map(({ label, enabled, onToggle }) => (
              <button
                key={label}
                type="button"
                onClick={onToggle}
                className="inset-card flex w-full items-center justify-between px-4 py-4 text-left transition hover:-translate-y-0.5"
              >
                <div>
                  <p className="font-semibold text-foreground">{label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Demo preference toggle for the MVP settings surface.
                  </p>
                </div>
                <div
                  className={
                    enabled
                      ? "rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white"
                      : "rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground"
                  }
                >
                  {enabled ? "On" : "Off"}
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DatabaseZap className="size-5 text-primary" />
              Backend status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
            <p>
              Supabase auth, database, and storage utilities are scaffolded.
              AttachMate currently falls back to local demo data so the whole
              product remains usable before backend credentials are supplied.
            </p>
            <div className="inset-card p-4">
              <p className="font-semibold text-foreground">Required env vars</p>
              <p className="mt-2">
                <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
                  NEXT_PUBLIC_SUPABASE_URL
                </code>{" "}
                and{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
                  NEXT_PUBLIC_SUPABASE_ANON_KEY
                </code>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
