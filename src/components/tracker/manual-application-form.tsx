"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarRange, Mail, NotebookPen, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const manualApplicationSchema = z.object({
  title: z.string().min(2, "Enter a role title."),
  company: z.string().min(2, "Enter a company."),
  location: z.string().min(2, "Enter a location."),
  deadline: z.string().optional(),
  followUpDate: z.string().optional(),
  contactName: z.string().optional(),
  contactEmail: z.email().optional().or(z.literal("")),
  notes: z.string().optional(),
});

type ManualApplicationValues = z.infer<typeof manualApplicationSchema>;

export function ManualApplicationForm() {
  const { addManualApplication } = useAttachmate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ManualApplicationValues>({
    resolver: zodResolver(manualApplicationSchema),
  });

  function onSubmit(values: ManualApplicationValues) {
    addManualApplication(values);
    reset();
  }

  return (
    <Card className="bg-surface/94">
      <CardHeader className="space-y-4">
        <div className="eyebrow-pill w-fit">
          <NotebookPen className="size-3.5" />
          Manual entry
        </div>
        <CardTitle>Add application manually</CardTitle>
        <CardDescription>
          Capture off-platform opportunities, referral leads, and emailed roles
          without losing them in your notes.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="inset-card space-y-4 p-4">
          <div className="flex flex-wrap gap-2">
            <Badge>Fast capture</Badge>
            <Badge variant="secondary">Follow-up ready</Badge>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            Save the essentials now, then move the application through your
            pipeline once the role starts progressing.
          </p>
        </div>
        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="inset-card grid gap-4 p-4 md:p-5">
            <div className="space-y-1">
              <p className="text-base font-semibold tracking-tight text-foreground">
                Role snapshot
              </p>
              <p className="text-sm leading-6 text-muted-foreground">
                Add the basics you will want to recognize at a glance later.
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="title">Role title</Label>
              <Input id="title" aria-invalid={!!errors.title} {...register("title")} />
              {errors.title ? (
                <p className="text-sm text-destructive">{errors.title.message}</p>
              ) : null}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  aria-invalid={!!errors.company}
                  {...register("company")}
                />
                {errors.company ? (
                  <p className="text-sm text-destructive">{errors.company.message}</p>
                ) : null}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  aria-invalid={!!errors.location}
                  {...register("location")}
                />
                {errors.location ? (
                  <p className="text-sm text-destructive">{errors.location.message}</p>
                ) : null}
              </div>
            </div>
          </div>
          <div className="inset-card grid gap-4 p-4 md:p-5">
            <div className="flex items-start gap-3">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <CalendarRange className="size-4" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold tracking-tight text-foreground">
                  Timing and reminders
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  Give yourself a better chance of applying and following up on
                  time.
                </p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="deadline">Deadline</Label>
                <Input id="deadline" type="date" {...register("deadline")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="followUpDate">Follow-up reminder</Label>
                <Input id="followUpDate" type="date" {...register("followUpDate")} />
              </div>
            </div>
          </div>
          <div className="inset-card grid gap-4 p-4 md:p-5">
            <div className="flex items-start gap-3">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Mail className="size-4" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold tracking-tight text-foreground">
                  Contact context
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  Save who shared the role or who you may need to follow up
                  with.
                </p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="contactName">Contact name</Label>
                <Input id="contactName" {...register("contactName")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="contactEmail">Contact email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  aria-invalid={!!errors.contactEmail}
                  {...register("contactEmail")}
                />
                {errors.contactEmail ? (
                  <p className="text-sm text-destructive">
                    {errors.contactEmail.message}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                placeholder="What should you remember before applying or following up?"
                {...register("notes")}
              />
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="size-4 text-primary" />
              You can update the status and add more context after saving.
            </p>
            <Button type="submit">Save application</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
