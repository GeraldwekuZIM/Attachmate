"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  MapPinned,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { PreferenceChipGroup } from "@/components/profile/preference-chip-group";
import { AppLogo } from "@/components/shared/app-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { internshipFields, internshipLocations } from "@/lib/demo-data";

const onboardingSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  school: z.string().min(2, "Enter your school or university."),
  degree: z.string().min(2, "Enter your degree or program."),
  graduationYear: z.number().min(2025).max(2032),
  preferredFields: z.array(z.string()).min(1, "Choose at least one field."),
  preferredLocation: z.string().min(2, "Choose a preferred location."),
  phone: z.string().optional(),
  hasCv: z.enum(["yes", "no"]),
  skills: z.string().min(2, "Add at least one skill."),
  interests: z.string().min(2, "Add at least one interest."),
  about: z.string().max(240).optional(),
});

type OnboardingValues = z.output<typeof onboardingSchema>;

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, updateProfile } = useAttachmate();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<OnboardingValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      fullName: profile.fullName,
      school: profile.school,
      degree: profile.degree,
      graduationYear: profile.graduationYear,
      preferredFields: profile.preferredFields,
      preferredLocation: profile.preferredLocation,
      phone: profile.phone,
      hasCv: profile.hasCv ? "yes" : "no",
      skills: profile.skills.join(", "),
      interests: profile.interests.join(", "),
      about: profile.about,
    },
  });

  const watchedSkills = useWatch({
    control,
    name: "skills",
  });
  const watchedName = useWatch({
    control,
    name: "fullName",
  });
  const selectedFields = useWatch({
    control,
    name: "preferredFields",
  });
  const watchedInterests = useWatch({
    control,
    name: "interests",
  });
  const watchedLocation = useWatch({
    control,
    name: "preferredLocation",
  });
  const watchedHasCv = useWatch({
    control,
    name: "hasCv",
  });
  const skillsPreview =
    watchedSkills
      ?.split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 5) ?? [];
  const interestsPreview =
    watchedInterests
      ?.split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 4) ?? [];

  async function onSubmit(values: OnboardingValues) {
    setSubmitting(true);

    updateProfile({
      fullName: values.fullName,
      school: values.school,
      degree: values.degree,
      graduationYear: values.graduationYear,
      preferredFields: values.preferredFields as typeof profile.preferredFields,
      preferredLocation: values.preferredLocation,
      phone: values.phone,
      hasCv: values.hasCv === "yes",
      skills: values.skills
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      interests: values.interests
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      about: values.about,
    });

    router.push("/dashboard");
  }

  return (
    <div className="page-backdrop min-h-screen px-5 py-8 lg:px-8 lg:py-10">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[minmax(0,1.08fr)_360px]">
        <div className="space-y-5">
          <AppLogo />
          <Card className="bg-surface/94">
            <CardContent className="space-y-8 p-6 lg:p-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="eyebrow-pill">
                    <Sparkles className="size-3.5" />
                    Personalize AttachMate
                  </div>
                  <div className="rounded-full border border-white/75 bg-white/72 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground shadow-[0_16px_28px_-24px_rgba(19,33,59,0.3)]">
                    3 minute setup
                  </div>
                </div>

                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <h1 className="text-3xl font-semibold tracking-tight lg:text-4xl">
                      Shape an internship workspace that actually feels personal
                    </h1>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                      These answers tune your recommendations, dashboard nudges,
                      and CV guidance from day one. Nothing here is permanent,
                      so you can keep it practical and refine later.
                    </p>
                  </div>

                  <div className="grid min-w-[220px] gap-3 sm:grid-cols-2 lg:w-[260px] lg:grid-cols-1">
                    <div className="inset-card px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        Selected fields
                      </p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                        {selectedFields.length}
                      </p>
                    </div>
                    <div className="inset-card px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        Skills preview
                      </p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                        {skillsPreview.length}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      icon: GraduationCap,
                      title: "Education context",
                      copy: "School, degree, and graduation timing keep recommendations grounded.",
                    },
                    {
                      icon: MapPinned,
                      title: "Location fit",
                      copy: "AttachMate can surface roles that match how and where you want to work.",
                    },
                    {
                      icon: NotebookPen,
                      title: "CV support",
                      copy: "Your builder tips get better when we understand your skills and interests.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="inset-card space-y-3 p-4">
                      <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <item.icon className="size-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-foreground">
                          {item.title}
                        </p>
                        <p className="text-sm leading-6 text-muted-foreground">
                          {item.copy}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
                <section className="inset-card space-y-5 p-5 md:p-6">
                  <div className="space-y-1">
                    <p className="text-lg font-semibold tracking-tight text-foreground">
                      About you
                    </p>
                    <p className="text-sm leading-6 text-muted-foreground">
                      Start with the basics we need to personalize your
                      dashboard and profile surfaces.
                    </p>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="fullName">Full name</Label>
                      <Input
                        id="fullName"
                        aria-invalid={!!errors.fullName}
                        {...register("fullName")}
                      />
                      {errors.fullName ? (
                        <p className="text-sm text-destructive">
                          {errors.fullName.message}
                        </p>
                      ) : null}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone number</Label>
                      <Input
                        id="phone"
                        placeholder="+263 ..."
                        {...register("phone")}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="school">School or university</Label>
                      <Input
                        id="school"
                        aria-invalid={!!errors.school}
                        {...register("school")}
                      />
                      {errors.school ? (
                        <p className="text-sm text-destructive">
                          {errors.school.message}
                        </p>
                      ) : null}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="degree">Degree or program</Label>
                      <Input
                        id="degree"
                        aria-invalid={!!errors.degree}
                        {...register("degree")}
                      />
                      {errors.degree ? (
                        <p className="text-sm text-destructive">
                          {errors.degree.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="graduationYear">Graduation year</Label>
                      <Input
                        id="graduationYear"
                        type="number"
                        aria-invalid={!!errors.graduationYear}
                        {...register("graduationYear", { valueAsNumber: true })}
                      />
                      {errors.graduationYear ? (
                        <p className="text-sm text-destructive">
                          {errors.graduationYear.message}
                        </p>
                      ) : null}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="preferredLocation">Preferred location</Label>
                      <Select
                        id="preferredLocation"
                        aria-invalid={!!errors.preferredLocation}
                        {...register("preferredLocation")}
                      >
                        {internshipLocations.map((location) => (
                          <option key={location} value={location}>
                            {location}
                          </option>
                        ))}
                      </Select>
                      {errors.preferredLocation ? (
                        <p className="text-sm text-destructive">
                          {errors.preferredLocation.message}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </section>

                <section className="inset-card space-y-5 p-5 md:p-6">
                  <div className="space-y-1">
                    <p className="text-lg font-semibold tracking-tight text-foreground">
                      Opportunities you want to see
                    </p>
                    <p className="text-sm leading-6 text-muted-foreground">
                      Choose the fields, locations, and interests that should
                      influence your recommendations first.
                    </p>
                  </div>

                  <div className="grid gap-2">
                    <Label>Preferred internship fields</Label>
                    <Controller
                      name="preferredFields"
                      control={control}
                      render={({ field }) => (
                        <PreferenceChipGroup
                          options={internshipFields}
                          selected={field.value}
                          onToggle={(value) =>
                            field.onChange(
                              field.value.includes(value)
                                ? field.value.filter((item) => item !== value)
                                : [...field.value, value],
                            )
                          }
                        />
                      )}
                    />
                    {errors.preferredFields ? (
                      <p className="text-sm text-destructive">
                        {errors.preferredFields.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="skills">
                        Key skills
                        <span className="ml-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          comma separated
                        </span>
                      </Label>
                      <Input
                        id="skills"
                        aria-invalid={!!errors.skills}
                        placeholder="React, SQL, Figma"
                        {...register("skills")}
                      />
                      {errors.skills ? (
                        <p className="text-sm text-destructive">
                          {errors.skills.message}
                        </p>
                      ) : null}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="interests">
                        Interests
                        <span className="ml-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          comma separated
                        </span>
                      </Label>
                      <Input
                        id="interests"
                        aria-invalid={!!errors.interests}
                        placeholder="Product design, fintech"
                        {...register("interests")}
                      />
                      {errors.interests ? (
                        <p className="text-sm text-destructive">
                          {errors.interests.message}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </section>

                <section className="inset-card space-y-5 p-5 md:p-6">
                  <div className="space-y-1">
                    <p className="text-lg font-semibold tracking-tight text-foreground">
                      CV support and career story
                    </p>
                    <p className="text-sm leading-6 text-muted-foreground">
                      A short summary and your current CV status help the builder
                      generate smarter prompts and nudges.
                    </p>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="about">Short profile summary</Label>
                    <Textarea
                      id="about"
                      aria-invalid={!!errors.about}
                      placeholder="Share what kind of work excites you and what you want to grow in."
                      {...register("about")}
                    />
                    {errors.about ? (
                      <p className="text-sm text-destructive">
                        {errors.about.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid gap-2">
                    <Label>Do you already have a CV?</Label>
                    <Controller
                      name="hasCv"
                      control={control}
                      render={({ field }) => (
                        <div className="flex flex-wrap gap-3">
                          {[
                            ["yes", "Yes, I have one"],
                            ["no", "No, I need help building one"],
                          ].map(([value, label]) => {
                            const active = field.value === value;

                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => field.onChange(value)}
                                className={
                                  active
                                    ? "rounded-full border border-primary/20 bg-[linear-gradient(135deg,#3459f2,#4d7aff)] px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_18px_30px_-18px_rgba(52,89,242,0.72)]"
                                    : "rounded-full border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(248,251,255,0.78))] px-4 py-2.5 text-sm font-semibold text-foreground shadow-[0_16px_28px_-24px_rgba(19,33,59,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/18 hover:bg-white"
                                }
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    />
                  </div>
                </section>

                <div className="rounded-[28px] border border-primary/12 bg-[linear-gradient(135deg,rgba(52,89,242,0.08),rgba(255,255,255,0.78))] p-5 shadow-[0_24px_48px_-36px_rgba(52,89,242,0.46)]">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="space-y-2">
                      <p className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                        <CheckCircle2 className="size-4 text-primary" />
                        Your dashboard updates as soon as you continue
                      </p>
                      <p className="text-sm leading-6 text-muted-foreground">
                        Recommendations, tracker nudges, and CV prompts will
                        reflect your profile immediately after this step.
                      </p>
                    </div>
                    <Button type="submit" size="lg" disabled={submitting}>
                      Continue to dashboard
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 xl:sticky xl:top-8 xl:self-start">
          <Card className="surface-card-dark">
            <CardContent className="space-y-5 p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                <BriefcaseBusiness className="size-3.5" />
                Live personalization preview
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl font-semibold tracking-tight">
                  {watchedName?.trim() ? `${watchedName}'s` : "Your"} workspace
                  will feel more intentional immediately
                </h2>
                <p className="text-sm leading-6 text-slate-300">
                  AttachMate will bias recommendations toward your chosen
                  location, preferred fields, and the skills you want to grow.
                </p>
              </div>

              <div className="grid gap-3">
                <div className="rounded-[24px] border border-white/10 bg-white/6 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Focus fields
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedFields.length > 0 ? (
                      selectedFields.map((field) => (
                        <span
                          key={field}
                          className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-semibold text-slate-100"
                        >
                          {field}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-slate-300">
                        Pick at least one field to shape your feed.
                      </span>
                    )}
                  </div>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/6 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Skills preview
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {skillsPreview.length > 0 ? (
                      skillsPreview.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-semibold text-slate-100"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-slate-300">
                        Add a few skills to improve your CV guidance.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-surface/94">
            <CardContent className="space-y-5 p-6">
              <div className="space-y-1">
                <p className="text-lg font-semibold tracking-tight text-foreground">
                  What AttachMate will prioritize
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  These signals help the product feel useful immediately instead
                  of generic.
                </p>
              </div>

              <div className="grid gap-3">
                {[
                  `Preferred location: ${watchedLocation || "Select a location"}`,
                  `Career interests: ${interestsPreview.join(", ") || "Add a few interests"}`,
                  watchedHasCv === "yes"
                    ? "Existing CV detected, so the builder can focus more on improving and tailoring."
                    : "No CV yet, so the builder will lead with structure and step-by-step suggestions.",
                ].map((item) => (
                  <div key={item} className="inset-card px-4 py-3 text-sm leading-6 text-muted-foreground">
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="inset-card subtle-grid p-5">
            <div className="rounded-[24px] bg-white/74 p-5 shadow-[0_18px_36px_-30px_rgba(19,33,59,0.28)]">
              <p className="text-sm font-semibold text-foreground">
                Tip for a stronger start
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Keep the summary practical, list real skills you can defend, and
                choose fields you would genuinely apply for this week.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
