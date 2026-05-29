"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { PreferenceChipGroup } from "@/components/profile/preference-chip-group";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getCvCompletionScore } from "@/lib/cv-utils";
import { internshipFields, internshipLocations } from "@/lib/demo-data";

const profileSchema = z.object({
  fullName: z.string().min(2),
  school: z.string().min(2),
  degree: z.string().min(2),
  graduationYear: z.number().min(2025).max(2032),
  preferredLocation: z.string().min(2),
  phone: z.string().optional(),
  preferredFields: z.array(z.string()).min(1),
  skills: z.string().min(2),
  interests: z.string().min(2),
  about: z.string().optional(),
});

type ProfileValues = z.output<typeof profileSchema>;

export default function ProfilePage() {
  const { profile, updateProfile, cv } = useAttachmate();
  const cvScore = getCvCompletionScore(cv);
  const { register, control, handleSubmit } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: profile.fullName,
      school: profile.school,
      degree: profile.degree,
      graduationYear: profile.graduationYear,
      preferredLocation: profile.preferredLocation,
      phone: profile.phone,
      preferredFields: profile.preferredFields,
      skills: profile.skills.join(", "),
      interests: profile.interests.join(", "),
      about: profile.about,
    },
  });

  function onSubmit(values: ProfileValues) {
    updateProfile({
      ...profile,
      fullName: values.fullName,
      school: values.school,
      degree: values.degree,
      graduationYear: values.graduationYear,
      preferredLocation: values.preferredLocation,
      phone: values.phone,
      preferredFields: values.preferredFields as typeof profile.preferredFields,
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
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Profile"
        title="Keep your recommendations accurate"
        description="Update your personal information, interests, and study details so AttachMate keeps surfacing the right opportunities."
        actions={<Button onClick={handleSubmit(onSubmit)}>Save profile</Button>}
      />

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle>Personal details and preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label>Full name</Label>
                  <Input {...register("fullName")} />
                </div>
                <div className="grid gap-2">
                  <Label>Phone number</Label>
                  <Input {...register("phone")} />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label>School or university</Label>
                  <Input {...register("school")} />
                </div>
                <div className="grid gap-2">
                  <Label>Degree or program</Label>
                  <Input {...register("degree")} />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label>Graduation year</Label>
                  <Input
                    type="number"
                    {...register("graduationYear", { valueAsNumber: true })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Preferred location</Label>
                  <Select {...register("preferredLocation")}>
                    {internshipLocations.map((location) => (
                      <option key={location}>{location}</option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="grid gap-2">
                <Label>Preferred fields</Label>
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
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label>Skills</Label>
                  <Input {...register("skills")} />
                </div>
                <div className="grid gap-2">
                  <Label>Interests</Label>
                  <Input {...register("interests")} />
                </div>
              </div>

              <div className="grid gap-2">
                <Label>About you</Label>
                <Textarea {...register("about")} />
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card className="bg-surface/92">
            <CardHeader>
              <CardTitle>Current profile snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="inset-card p-4">
                <p className="font-semibold text-foreground">{profile.fullName}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {profile.degree} / {profile.school}
                </p>
              </div>
              <div className="inset-card p-4">
                <p className="text-sm text-muted-foreground">Preferred fields</p>
                <p className="mt-2 text-sm leading-6 text-foreground">
                  {profile.preferredFields.join(", ")}
                </p>
              </div>
              <div className="inset-card p-4">
                <p className="text-sm text-muted-foreground">CV progress</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                  {cvScore}%
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-surface/92">
            <CardHeader>
              <CardTitle>Recommendation logic</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                AttachMate uses your preferred fields, location, graduation
                year, and skill tags to prioritize internship matches.
              </p>
              <p>
                Refresh these preferences when your interests or availability
                change so the dashboard stays useful.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
