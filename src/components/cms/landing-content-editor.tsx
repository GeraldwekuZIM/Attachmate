"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MessageSquareQuote, Plus, Sparkles, Trash2 } from "lucide-react";
import { useEffect } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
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
import type { LandingContent } from "@/types";

const landingContentSchema = z.object({
  heroEyebrow: z.string().min(2, "Add an eyebrow."),
  heroTitle: z.string().min(12, "Add a stronger headline."),
  heroDescription: z.string().min(20, "Add a fuller subheadline."),
  finalCtaEyebrow: z.string().min(2, "Add a CTA eyebrow."),
  finalCtaTitle: z.string().min(12, "Add a CTA title."),
  finalCtaDescription: z.string().min(20, "Add a CTA description."),
  metrics: z
    .array(
      z.object({
        label: z.string().min(2, "Add a label."),
        value: z.string().min(1, "Add a value."),
      }),
    )
    .min(1),
  howItWorksSteps: z
    .array(
      z.object({
        title: z.string().min(2, "Add a step title."),
        description: z.string().min(12, "Add a step description."),
      }),
    )
    .min(1),
  testimonials: z
    .array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(2, "Add a name."),
        role: z.string().min(2, "Add a role."),
        quote: z.string().min(12, "Add a better testimonial."),
      }),
    )
    .min(1),
});

type LandingContentValues = z.infer<typeof landingContentSchema>;

interface LandingContentEditorProps {
  content: LandingContent;
  onSave: (content: LandingContent) => void;
}

export function LandingContentEditor({
  content,
  onSave,
}: LandingContentEditorProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<LandingContentValues>({
    resolver: zodResolver(landingContentSchema),
    defaultValues: content,
  });

  useEffect(() => {
    reset(content);
  }, [content, reset]);

  const metricsFieldArray = useFieldArray({
    control,
    name: "metrics",
  });
  const stepsFieldArray = useFieldArray({
    control,
    name: "howItWorksSteps",
  });
  const testimonialsFieldArray = useFieldArray({
    control,
    name: "testimonials",
  });

  const heroEyebrow = useWatch({ control, name: "heroEyebrow" });
  const heroTitle = useWatch({ control, name: "heroTitle" });
  const heroDescription = useWatch({ control, name: "heroDescription" });
  const finalCtaTitle = useWatch({ control, name: "finalCtaTitle" });
  const finalCtaDescription = useWatch({
    control,
    name: "finalCtaDescription",
  });
  const metrics = useWatch({ control, name: "metrics" });
  const testimonials = useWatch({ control, name: "testimonials" });

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.08fr)_320px]">
      <Card className="bg-surface/92">
        <CardHeader className="space-y-2">
          <div className="eyebrow-pill w-fit">Landing content</div>
          <CardTitle>Edit the public-facing story</CardTitle>
          <CardDescription>
            Keep the homepage fresh without scattering copy changes across the codebase.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="grid gap-6"
            onSubmit={handleSubmit((values) => onSave(values))}
          >
            <section className="inset-card grid gap-5 p-5">
              <div className="space-y-1">
                <p className="text-lg font-semibold tracking-tight text-foreground">
                  Hero section
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  The first impression should be clear, specific, and confident.
                </p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="heroEyebrow">Eyebrow</Label>
                <Input id="heroEyebrow" {...register("heroEyebrow")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="heroTitle">Headline</Label>
                <Textarea id="heroTitle" {...register("heroTitle")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="heroDescription">Subheadline</Label>
                <Textarea id="heroDescription" {...register("heroDescription")} />
              </div>
            </section>

            <section className="inset-card grid gap-5 p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-lg font-semibold tracking-tight text-foreground">
                    Metrics
                  </p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Small proof points that make the product feel alive.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    metricsFieldArray.append({
                      label: "New metric",
                      value: "0",
                    })
                  }
                >
                  <Plus className="size-4" />
                  Add metric
                </Button>
              </div>
              <div className="grid gap-4">
                {metricsFieldArray.fields.map((field, index) => (
                  <div key={field.id} className="rounded-[24px] border border-border/80 bg-white/72 p-4">
                    <div className="grid gap-4 md:grid-cols-[1fr_140px_auto]">
                      <div className="grid gap-2">
                        <Label htmlFor={`metrics.${index}.label`}>Label</Label>
                        <Input
                          id={`metrics.${index}.label`}
                          {...register(`metrics.${index}.label`)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor={`metrics.${index}.value`}>Value</Label>
                        <Input
                          id={`metrics.${index}.value`}
                          {...register(`metrics.${index}.value`)}
                        />
                      </div>
                      <div className="flex items-end">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => metricsFieldArray.remove(index)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="inset-card grid gap-5 p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-lg font-semibold tracking-tight text-foreground">
                    How it works
                  </p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Keep the journey short and student-friendly.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    stepsFieldArray.append({
                      title: "New step",
                      description: "Describe the workflow clearly.",
                    })
                  }
                >
                  <Plus className="size-4" />
                  Add step
                </Button>
              </div>
              <div className="grid gap-4">
                {stepsFieldArray.fields.map((field, index) => (
                  <div key={field.id} className="rounded-[24px] border border-border/80 bg-white/72 p-4">
                    <div className="grid gap-4">
                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => stepsFieldArray.remove(index)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor={`howItWorksSteps.${index}.title`}>Title</Label>
                        <Input
                          id={`howItWorksSteps.${index}.title`}
                          {...register(`howItWorksSteps.${index}.title`)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor={`howItWorksSteps.${index}.description`}>
                          Description
                        </Label>
                        <Textarea
                          id={`howItWorksSteps.${index}.description`}
                          {...register(`howItWorksSteps.${index}.description`)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="inset-card grid gap-5 p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-lg font-semibold tracking-tight text-foreground">
                    Testimonials
                  </p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Credible placeholders for demos, pilots, and early proof.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    testimonialsFieldArray.append({
                      id: `t-${crypto.randomUUID().slice(0, 8)}`,
                      name: "New person",
                      role: "New role",
                      quote: "Add a believable quote.",
                    })
                  }
                >
                  <Plus className="size-4" />
                  Add testimonial
                </Button>
              </div>
              <div className="grid gap-4">
                {testimonialsFieldArray.fields.map((field, index) => (
                  <div key={field.id} className="rounded-[24px] border border-border/80 bg-white/72 p-4">
                    <div className="grid gap-4">
                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => testimonialsFieldArray.remove(index)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="grid gap-2">
                          <Label htmlFor={`testimonials.${index}.name`}>Name</Label>
                          <Input
                            id={`testimonials.${index}.name`}
                            {...register(`testimonials.${index}.name`)}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor={`testimonials.${index}.role`}>Role</Label>
                          <Input
                            id={`testimonials.${index}.role`}
                            {...register(`testimonials.${index}.role`)}
                          />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor={`testimonials.${index}.quote`}>Quote</Label>
                        <Textarea
                          id={`testimonials.${index}.quote`}
                          {...register(`testimonials.${index}.quote`)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="inset-card grid gap-5 p-5">
              <div className="space-y-1">
                <p className="text-lg font-semibold tracking-tight text-foreground">
                  Final CTA
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  The closing message should feel strong but not salesy.
                </p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="finalCtaEyebrow">Eyebrow</Label>
                <Input id="finalCtaEyebrow" {...register("finalCtaEyebrow")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="finalCtaTitle">Title</Label>
                <Textarea id="finalCtaTitle" {...register("finalCtaTitle")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="finalCtaDescription">Description</Label>
                <Textarea
                  id="finalCtaDescription"
                  {...register("finalCtaDescription")}
                />
              </div>
            </section>

            <div className="flex justify-end">
              <Button type="submit" disabled={isSubmitting}>
                Save content
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle>Landing preview cues</CardTitle>
            <CardDescription>
              A quick read before you refresh the public-facing story.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="inset-card space-y-4 p-5">
              <Badge>{heroEyebrow || "Hero eyebrow"}</Badge>
              <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                {heroTitle || "Headline preview"}
              </h3>
              <p className="text-sm leading-7 text-muted-foreground">
                {heroDescription || "Subheadline preview"}
              </p>
              <div className="grid gap-3">
                {metrics?.slice(0, 3).map((metric) => (
                  <div key={`${metric.label}-${metric.value}`} className="rounded-[20px] border border-border/80 bg-white/72 px-4 py-3">
                    <p className="text-xl font-semibold tracking-tight text-foreground">
                      {metric.value}
                    </p>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="inset-card space-y-4 p-5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                <MessageSquareQuote className="size-4 text-primary" />
                Testimonial quality bar
              </p>
              <p className="text-sm leading-6 text-muted-foreground">
                The best demo testimonials sound specific, plausible, and grounded
                in actual user behavior.
              </p>
              <div className="grid gap-3">
                {testimonials?.slice(0, 2).map((testimonial) => (
                  <div key={testimonial.id} className="rounded-[20px] border border-border/80 bg-white/72 px-4 py-3">
                    <p className="text-sm leading-6 text-muted-foreground">
                      &quot;{testimonial.quote}&quot;
                    </p>
                    <p className="mt-2 text-sm font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                  </div>
                ))}
              </div>
              <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="size-4 text-primary" />
                Closing CTA preview: {finalCtaTitle || "Add a CTA title"}
              </p>
              <p className="text-sm leading-6 text-muted-foreground">
                {finalCtaDescription || "Add a CTA description"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
