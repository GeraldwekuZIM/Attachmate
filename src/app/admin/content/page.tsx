"use client";

import { LayoutTemplate, Sparkles } from "lucide-react";
import { LandingContentEditor } from "@/components/cms/landing-content-editor";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";

export default function CmsContentPage() {
  const { landingContent, updateLandingContent } = useAttachmate();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="CMS content"
        title="Keep the public-facing product story sharp"
        description="AttachMate's landing page should feel alive, relevant, and demo-ready. This panel keeps that copy and proof layer easy to tune."
      />

      <div className="grid gap-4">
        <Card className="bg-surface/92">
          <CardContent className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                <LayoutTemplate className="size-4 text-primary" />
                Landing surface focus
              </p>
              <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
                Edit only the parts that change often: hero copy, proof metrics,
                how-it-works structure, and testimonials. That keeps the CMS
                useful without bloating it.
              </p>
            </div>
            <div className="inset-card px-4 py-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2 font-semibold text-foreground">
                <Sparkles className="size-4 text-primary" />
                Current testimonials:
              </span>{" "}
              {landingContent.testimonials.length}
            </div>
          </CardContent>
        </Card>

        <LandingContentEditor
          content={landingContent}
          onSave={updateLandingContent}
        />
      </div>
    </div>
  );
}
