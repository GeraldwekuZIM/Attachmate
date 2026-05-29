import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { CvDocument } from "@/types";

interface CvPreviewProps {
  cv: CvDocument;
}

function PreviewSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-700">
          {title}
        </h3>
        <div className="h-px flex-1 bg-slate-200" />
      </div>
      {children}
    </section>
  );
}

export function CvPreview({ cv }: CvPreviewProps) {
  const wrapperClass =
    cv.template === "classic"
      ? "border-t-8 border-slate-900"
      : cv.template === "impact"
        ? "border-t-8 border-primary bg-[linear-gradient(180deg,#eff5ff_0%,#ffffff_26%)]"
        : "border-l-[10px] border-primary";

  return (
    <div
      className={cn(
        "rounded-[32px] border border-border bg-white p-8 shadow-[0_24px_60px_-40px_rgba(19,33,59,0.34)]",
        wrapperClass,
      )}
    >
      <div className="space-y-8">
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight text-foreground">
                {cv.personalDetails.fullName}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {cv.personalDetails.location}
              </p>
            </div>
            <div className="rounded-[24px] border border-border bg-muted/35 px-4 py-3 text-sm leading-6 text-muted-foreground">
              <p>{cv.personalDetails.email}</p>
              <p>{cv.personalDetails.phone}</p>
              <p>{cv.personalDetails.links}</p>
            </div>
          </div>
          <p className="text-sm leading-7 text-muted-foreground">{cv.summary}</p>
        </header>

        <PreviewSection title="Skills">
          <div className="flex flex-wrap gap-2">
            {cv.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </PreviewSection>

        <PreviewSection title="Education">
          <div className="grid gap-4">
            {cv.education.map((item, index) => (
              <div key={`${item.institution}-${index}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold text-foreground">{item.qualification}</p>
                  <p className="text-sm text-muted-foreground">{item.dateRange}</p>
                </div>
                <p className="text-sm text-muted-foreground">{item.institution}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </PreviewSection>

        <PreviewSection title="Projects">
          <div className="grid gap-4">
            {cv.projects.map((item, index) => (
              <div key={`${item.title}-${index}`} className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">{item.detail}</p>
                <p className="text-sm text-slate-600">{item.technologies}</p>
              </div>
            ))}
          </div>
        </PreviewSection>

        <PreviewSection title="Experience">
          <div className="grid gap-4">
            {cv.workExperience.map((item, index) => (
              <div key={`${item.company}-${index}`} className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold text-foreground">
                    {item.role} / {item.company}
                  </p>
                  <p className="text-sm text-muted-foreground">{item.dateRange}</p>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">
                  {item.highlights}
                </p>
              </div>
            ))}
          </div>
        </PreviewSection>

        <section className="grid gap-6 lg:grid-cols-2">
          <PreviewSection title="Certifications">
            <div className="grid gap-4">
              {cv.certifications.map((item, index) => (
                <div key={`${item.title}-${index}`}>
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.issuer} / {item.year}
                  </p>
                </div>
              ))}
            </div>
          </PreviewSection>

          <PreviewSection title="Achievements">
            <div className="grid gap-4">
              {cv.achievements.map((item, index) => (
                <div key={`${item.title}-${index}`}>
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </PreviewSection>
        </section>

        {cv.references.length > 0 ? (
          <PreviewSection title="References">
            <div className="grid gap-3 lg:grid-cols-2">
              {cv.references.map((item, index) => (
                <div
                  key={`${item.name}-${index}`}
                  className="rounded-[24px] border border-border bg-muted/35 p-4"
                >
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.contact}</p>
                </div>
              ))}
            </div>
          </PreviewSection>
        ) : null}
      </div>
    </div>
  );
}
