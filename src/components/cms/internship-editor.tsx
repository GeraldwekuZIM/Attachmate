"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, Globe } from "lucide-react";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { CmsStatusBadge } from "@/components/cms/cms-status-badge";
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
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  parseCommaSeparatedList,
  parseLineSeparatedList,
  serializeCommaSeparatedList,
  serializeLineSeparatedList,
} from "@/lib/cms-utils";
import { internshipFields } from "@/lib/demo-data";
import { slugify } from "@/lib/utils";
import type {
  CmsInternshipStatus,
  Company,
  InternshipListing,
} from "@/types";

const internshipEditorSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(2),
  title: z.string().min(2, "Enter a role title."),
  companyId: z.string().min(1, "Select a company."),
  location: z.string().min(2, "Enter a location."),
  country: z.string().min(2, "Enter a country."),
  mode: z.enum(["Remote", "Hybrid", "On-site"]),
  compensation: z.enum(["Paid", "Unpaid"]),
  field: z.string().min(2, "Choose a field."),
  duration: z.string().min(2, "Enter a duration."),
  deadline: z.string().min(2, "Add a deadline."),
  postedAt: z.string().min(2, "Add a posted date."),
  summary: z.string().min(10, "Add a concise summary."),
  description: z.string().min(20, "Add a fuller description."),
  requirementsText: z.string().min(10, "Add at least one requirement."),
  preferredQualificationsText: z
    .string()
    .min(10, "Add at least one preferred qualification."),
  skillsText: z.string().min(2, "Add at least one skill."),
  applicationUrl: z.string().url("Enter a valid URL."),
  targetGraduationYearsText: z
    .string()
    .min(4, "Add at least one graduation year."),
  featured: z.boolean(),
  status: z.enum(["Published", "Draft", "Archived"]),
});

type InternshipEditorValues = z.infer<typeof internshipEditorSchema>;

function getEmptyInternshipValues(companies: Company[]): InternshipEditorValues {
  const now = new Date().toISOString().slice(0, 10);

  return {
    id: `internship-${crypto.randomUUID().slice(0, 8)}`,
    slug: "",
    title: "",
    companyId: companies[0]?.id ?? "",
    location: companies[0]?.location ?? "Harare",
    country: "Zimbabwe",
    mode: "Hybrid",
    compensation: "Paid",
    field: "Software Engineering",
    duration: "6 months",
    deadline: now,
    postedAt: now,
    summary: "",
    description: "",
    requirementsText: "",
    preferredQualificationsText: "",
    skillsText: "",
    applicationUrl: "https://example.com/jobs/",
    targetGraduationYearsText: "2026, 2027",
    featured: false,
    status: "Draft",
  };
}

function getInternshipValues(internship: InternshipListing): InternshipEditorValues {
  return {
    id: internship.id,
    slug: internship.slug,
    title: internship.title,
    companyId: internship.companyId,
    location: internship.location,
    country: internship.country,
    mode: internship.mode,
    compensation: internship.compensation,
    field: internship.field,
    duration: internship.duration,
    deadline: internship.deadline,
    postedAt: internship.postedAt,
    summary: internship.summary,
    description: internship.description,
    requirementsText: serializeLineSeparatedList(internship.requirements),
    preferredQualificationsText: serializeLineSeparatedList(
      internship.preferredQualifications,
    ),
    skillsText: serializeCommaSeparatedList(internship.skills),
    applicationUrl: internship.applicationUrl,
    targetGraduationYearsText: internship.targetGraduationYears.join(", "),
    featured: internship.featured ?? false,
    status: internship.status ?? "Published",
  };
}

interface InternshipEditorProps {
  internship?: InternshipListing;
  companies: Company[];
  onSave: (internship: InternshipListing) => void;
  onDuplicate?: (internshipId: string) => void;
  onStatusChange?: (internshipId: string, status: CmsInternshipStatus) => void;
}

export function InternshipEditor({
  internship,
  companies,
  onSave,
  onDuplicate,
  onStatusChange,
}: InternshipEditorProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<InternshipEditorValues>({
    resolver: zodResolver(internshipEditorSchema),
    defaultValues: internship
      ? getInternshipValues(internship)
      : getEmptyInternshipValues(companies),
  });

  useEffect(() => {
    reset(
      internship
        ? getInternshipValues(internship)
        : getEmptyInternshipValues(companies),
    );
  }, [companies, internship, reset]);

  const title = useWatch({ control, name: "title" });
  const companyId = useWatch({ control, name: "companyId" });
  const summary = useWatch({ control, name: "summary" });
  const status = useWatch({ control, name: "status" });
  const featured = useWatch({ control, name: "featured" });
  const field = useWatch({ control, name: "field" });
  const mode = useWatch({ control, name: "mode" });
  const compensation = useWatch({ control, name: "compensation" });
  const location = useWatch({ control, name: "location" });
  const selectedCompany = companies.find((item) => item.id === companyId);

  function onSubmit(values: InternshipEditorValues) {
    const company = companies.find((item) => item.id === values.companyId);

    if (!company) {
      return;
    }

    onSave({
      id: values.id,
      slug: values.slug || slugify(`${values.title}-${company.name}`),
      title: values.title,
      companyId: values.companyId,
      company: company.name,
      location: values.location,
      country: values.country,
      mode: values.mode,
      compensation: values.compensation,
      field: values.field as InternshipListing["field"],
      duration: values.duration,
      deadline: values.deadline,
      postedAt: values.postedAt,
      summary: values.summary,
      description: values.description,
      requirements: parseLineSeparatedList(values.requirementsText),
      preferredQualifications: parseLineSeparatedList(
        values.preferredQualificationsText,
      ),
      skills: parseCommaSeparatedList(values.skillsText),
      applicationUrl: values.applicationUrl,
      targetGraduationYears: parseCommaSeparatedList(
        values.targetGraduationYearsText,
      ).map((year) => Number(year)),
      featured: values.featured,
      status: values.status,
      updatedAt: new Date().toISOString(),
    });
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.08fr)_320px]">
      <Card className="bg-surface/92">
        <CardHeader className="space-y-2">
          <div className="eyebrow-pill w-fit">Internship editor</div>
          <CardTitle>
            {internship ? "Edit internship" : "Create internship"}
          </CardTitle>
          <CardDescription>
            Keep the form practical: enough structure for quality control, but
            nothing a small team will hate maintaining.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="title">Role title</Label>
                <Input id="title" aria-invalid={!!errors.title} {...register("title")} />
                {errors.title ? (
                  <p className="text-sm text-destructive">{errors.title.message}</p>
                ) : null}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="slug">Slug</Label>
                <Input id="slug" aria-invalid={!!errors.slug} {...register("slug")} />
                {errors.slug ? (
                  <p className="text-sm text-destructive">{errors.slug.message}</p>
                ) : null}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <div className="grid gap-2 xl:col-span-2">
                <Label htmlFor="companyId">Company</Label>
                <Select
                  id="companyId"
                  aria-invalid={!!errors.companyId}
                  {...register("companyId")}
                >
                  {companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="field">Field</Label>
                <Select id="field" aria-invalid={!!errors.field} {...register("field")}>
                  {internshipFields.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select id="status" {...register("status")}>
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
                </Select>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" {...register("location")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="country">Country</Label>
                <Input id="country" {...register("country")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mode">Mode</Label>
                <Select id="mode" {...register("mode")}>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="compensation">Compensation</Label>
                <Select id="compensation" {...register("compensation")}>
                  <option value="Paid">Paid</option>
                  <option value="Unpaid">Unpaid</option>
                </Select>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <div className="grid gap-2">
                <Label htmlFor="duration">Duration</Label>
                <Input id="duration" {...register("duration")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="postedAt">Posted date</Label>
                <Input id="postedAt" type="date" {...register("postedAt")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="deadline">Deadline</Label>
                <Input id="deadline" type="date" {...register("deadline")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="targetGraduationYearsText">Graduation years</Label>
                <Input
                  id="targetGraduationYearsText"
                  placeholder="2026, 2027"
                  {...register("targetGraduationYearsText")}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="applicationUrl">Application URL</Label>
              <Input id="applicationUrl" {...register("applicationUrl")} />
              {errors.applicationUrl ? (
                <p className="text-sm text-destructive">
                  {errors.applicationUrl.message}
                </p>
              ) : null}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="summary">Summary</Label>
              <Textarea id="summary" {...register("summary")} />
              {errors.summary ? (
                <p className="text-sm text-destructive">{errors.summary.message}</p>
              ) : null}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" {...register("description")} />
              {errors.description ? (
                <p className="text-sm text-destructive">
                  {errors.description.message}
                </p>
              ) : null}
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="requirementsText">Requirements</Label>
                <Textarea
                  id="requirementsText"
                  placeholder="One requirement per line"
                  {...register("requirementsText")}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="preferredQualificationsText">
                  Preferred qualifications
                </Label>
                <Textarea
                  id="preferredQualificationsText"
                  placeholder="One qualification per line"
                  {...register("preferredQualificationsText")}
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-[1fr_auto]">
              <div className="grid gap-2">
                <Label htmlFor="skillsText">Skills</Label>
                <Input
                  id="skillsText"
                  placeholder="TypeScript, React, APIs"
                  {...register("skillsText")}
                />
              </div>
              <div className="grid gap-2">
                <Label>Featured</Label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant={featured ? "default" : "outline"}
                    onClick={() => setValue("featured", true)}
                  >
                    Highlight
                  </Button>
                  <Button
                    type="button"
                    variant={!featured ? "secondary" : "outline"}
                    onClick={() => setValue("featured", false)}
                  >
                    Standard
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {internship ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onDuplicate?.(internship.id)}
                    >
                      <Copy className="size-4" />
                      Duplicate as draft
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() =>
                        onStatusChange?.(
                          internship.id,
                          status === "Archived" ? "Draft" : "Archived",
                        )
                      }
                    >
                      {status === "Archived" ? "Restore to draft" : "Archive"}
                    </Button>
                  </>
                ) : null}
              </div>
              <Button type="submit" disabled={isSubmitting}>
                Save internship
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <Card className="bg-surface/92">
          <CardHeader className="space-y-2">
            <CardTitle>Live preview</CardTitle>
            <CardDescription>
              A fast sense check before you publish the role to students.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="inset-card space-y-4 p-5">
              <div className="flex flex-wrap gap-2">
                <CmsStatusBadge status={status ?? "Draft"} />
                {featured ? <Badge>Featured</Badge> : null}
                <Badge variant="secondary">{mode ?? "Hybrid"}</Badge>
                <Badge variant="outline">{compensation ?? "Paid"}</Badge>
              </div>
              <div>
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {title || "Untitled internship"}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {selectedCompany?.name || "Select a company"} / {field ?? "Field"}
                </p>
              </div>
              <p className="text-sm leading-7 text-muted-foreground">
                {summary || "Add a concise summary for students to scan quickly."}
              </p>
            </div>

            <div className="inset-card space-y-3 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Globe className="size-4 text-primary" />
                Publishing cues
              </div>
              <p className="text-sm leading-6 text-muted-foreground">
                Good internship cards are clear in three places: role title,
                summary, and the first few requirements. Keep those especially
                readable.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{selectedCompany?.name || "Company"}</Badge>
                <Badge variant="secondary">{location || "Location"}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
