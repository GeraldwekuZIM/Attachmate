"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, Globe, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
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
import { slugify } from "@/lib/utils";
import type { Company } from "@/types";

const companyEditorSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(2, "Enter a company name."),
  industry: z.string().min(2, "Enter an industry."),
  location: z.string().min(2, "Enter a location."),
  size: z.string().min(2, "Enter company size."),
  website: z.string().url("Enter a valid website URL."),
  description: z.string().min(20, "Add a helpful company description."),
  logoLetters: z
    .string()
    .min(1, "Add logo letters.")
    .max(3, "Use 1 to 3 characters."),
});

type CompanyEditorValues = z.infer<typeof companyEditorSchema>;

function getEmptyCompanyValues(): CompanyEditorValues {
  return {
    id: `company-${crypto.randomUUID().slice(0, 8)}`,
    name: "",
    industry: "",
    location: "Harare",
    size: "Large",
    website: "https://example.com",
    description: "",
    logoLetters: "",
  };
}

function getCompanyValues(company: Company): CompanyEditorValues {
  return {
    id: company.id,
    name: company.name,
    industry: company.industry,
    location: company.location,
    size: company.size,
    website: company.website,
    description: company.description,
    logoLetters: company.logoLetters,
  };
}

interface CompanyEditorProps {
  company?: Company;
  internshipCount: number;
  onSave: (company: Company) => void;
}

export function CompanyEditor({
  company,
  internshipCount,
  onSave,
}: CompanyEditorProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CompanyEditorValues>({
    resolver: zodResolver(companyEditorSchema),
    defaultValues: company ? getCompanyValues(company) : getEmptyCompanyValues(),
  });

  useEffect(() => {
    reset(company ? getCompanyValues(company) : getEmptyCompanyValues());
  }, [company, reset]);

  const name = useWatch({ control, name: "name" });
  const industry = useWatch({ control, name: "industry" });
  const location = useWatch({ control, name: "location" });
  const size = useWatch({ control, name: "size" });
  const website = useWatch({ control, name: "website" });
  const description = useWatch({ control, name: "description" });
  const logoLetters = useWatch({ control, name: "logoLetters" });

  function onSubmit(values: CompanyEditorValues) {
    onSave({
      id: values.id || slugify(values.name),
      name: values.name,
      industry: values.industry,
      location: values.location,
      size: values.size,
      website: values.website,
      description: values.description,
      logoLetters: values.logoLetters.toUpperCase(),
      updatedAt: new Date().toISOString(),
    });
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.02fr)_320px]">
      <Card className="bg-surface/92">
        <CardHeader className="space-y-2">
          <div className="eyebrow-pill w-fit">Company editor</div>
          <CardTitle>{company ? "Edit company" : "Create company"}</CardTitle>
          <CardDescription>
            Good company profiles make the internship feed feel much more
            trustworthy and complete.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-5 md:grid-cols-[1fr_140px]">
              <div className="grid gap-2">
                <Label htmlFor="name">Company name</Label>
                <Input id="name" aria-invalid={!!errors.name} {...register("name")} />
                {errors.name ? (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                ) : null}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="logoLetters">Logo letters</Label>
                <Input
                  id="logoLetters"
                  aria-invalid={!!errors.logoLetters}
                  {...register("logoLetters")}
                />
                {errors.logoLetters ? (
                  <p className="text-sm text-destructive">
                    {errors.logoLetters.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="industry">Industry</Label>
                <Input id="industry" {...register("industry")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" {...register("location")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="size">Size</Label>
                <Input id="size" {...register("size")} />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="website">Website</Label>
              <Input id="website" aria-invalid={!!errors.website} {...register("website")} />
              {errors.website ? (
                <p className="text-sm text-destructive">{errors.website.message}</p>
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

            <div className="flex justify-end">
              <Button type="submit" disabled={isSubmitting}>
                Save company
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle>Profile preview</CardTitle>
            <CardDescription>
              A quick read on how the company will appear throughout the app.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="inset-card p-5">
              <div className="flex items-center gap-4">
                <div className="flex size-14 items-center justify-center rounded-[22px] bg-primary/10 text-lg font-semibold text-primary">
                  {logoLetters || "AM"}
                </div>
                <div>
                  <p className="text-xl font-semibold tracking-tight text-foreground">
                    {name || "Company name"}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {industry || "Industry"} / {location || "Location"}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {description || "Add a clear description to help students understand the company context."}
              </p>
            </div>

            <div className="inset-card space-y-3 p-5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                <Building2 className="size-4 text-primary" />
                Current footprint
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge>{internshipCount} live internships</Badge>
                <Badge variant="secondary">{size || "Size"}</Badge>
              </div>
              <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Globe className="size-4 text-primary" />
                {website || "https://example.com"}
              </p>
              <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="size-4 text-primary" />
                Keep the description specific enough to feel credible in a demo.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
