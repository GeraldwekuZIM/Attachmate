"use client";

import { useState } from "react";
import { Plus, Printer, Save } from "lucide-react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { CvPreview } from "@/components/cv/cv-preview";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { getCvCompletionScore, getCvSuggestions } from "@/lib/cv-utils";
import type {
  CvAchievementItem,
  CvCertificationItem,
  CvDocument,
  CvEducationItem,
  CvExperienceItem,
  CvProjectItem,
  CvReferenceItem,
} from "@/types";

type ArraySectionKey =
  | "education"
  | "projects"
  | "workExperience"
  | "certifications"
  | "achievements"
  | "references";

const emptyEducation: CvEducationItem = {
  institution: "",
  qualification: "",
  dateRange: "",
  detail: "",
};

const emptyProject: CvProjectItem = {
  title: "",
  role: "",
  detail: "",
  technologies: "",
};

const emptyExperience: CvExperienceItem = {
  company: "",
  role: "",
  dateRange: "",
  highlights: "",
};

const emptyCertification: CvCertificationItem = {
  title: "",
  issuer: "",
  year: "",
};

const emptyAchievement: CvAchievementItem = {
  title: "",
  detail: "",
};

const emptyReference: CvReferenceItem = {
  name: "",
  role: "",
  contact: "",
};

export default function CvBuilderPage() {
  const { cv, updateCv } = useAttachmate();
  const [draft, setDraft] = useState<CvDocument>(() => cv);

  const completionScore = getCvCompletionScore(draft);
  const suggestions = getCvSuggestions(draft);

  function updatePersonalField(
    field: keyof CvDocument["personalDetails"],
    value: string,
  ) {
    setDraft((current) => ({
      ...current,
      personalDetails: {
        ...current.personalDetails,
        [field]: value,
      },
    }));
  }

  function updateArraySection<T extends ArraySectionKey>(
    section: T,
    index: number,
    field: keyof CvDocument[T][number],
    value: string,
  ) {
    setDraft((current) => ({
      ...current,
      [section]: current[section].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  }

  function removeArrayItem(section: ArraySectionKey, index: number) {
    setDraft((current) => ({
      ...current,
      [section]: current[section].filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  function addArrayItem(section: ArraySectionKey) {
    const nextItemMap = {
      education: emptyEducation,
      projects: emptyProject,
      workExperience: emptyExperience,
      certifications: emptyCertification,
      achievements: emptyAchievement,
      references: emptyReference,
    } satisfies Record<ArraySectionKey, unknown>;

    setDraft((current) => ({
      ...current,
      [section]: [...current[section], structuredClone(nextItemMap[section])],
    }));
  }

  function handleSave() {
    updateCv(draft);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="CV builder"
        title="Build a stronger internship-ready CV"
        description="Edit your draft section by section, switch templates, and use the live preview to tighten your final output."
        actions={
          <>
            <Button variant="outline" onClick={() => window.print()}>
              <Printer className="size-4" />
              Print / Save PDF
            </Button>
            <Button onClick={handleSave}>
              <Save className="size-4" />
              Save draft
            </Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.02fr_0.98fr]">
        <Card className="bg-surface/92">
          <CardHeader className="flex flex-row items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle>Editor</CardTitle>
              <p className="text-sm text-muted-foreground">
                Focus on clarity, evidence, and concise storytelling.
              </p>
            </div>
            <Select
              value={draft.template}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  template: event.target.value as CvDocument["template"],
                }))
              }
            >
              <option value="modern">Modern</option>
              <option value="classic">Classic</option>
              <option value="impact">Impact</option>
            </Select>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="basics">
              <TabsList className="flex w-full flex-wrap justify-start gap-2 rounded-[24px] bg-muted/70 p-2">
                <TabsTrigger value="basics">Basics</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="projects">Projects</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="extras">Extras</TabsTrigger>
              </TabsList>

              <TabsContent value="basics">
                <div className="grid gap-4">
                  <div className="inset-card p-4 text-sm leading-6 text-muted-foreground">
                    Focus on clarity and evidence. Strong internship CVs usually
                    win on readability before they win on quantity.
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label>Full name</Label>
                      <Input
                        value={draft.personalDetails.fullName}
                        onChange={(event) =>
                          updatePersonalField("fullName", event.target.value)
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Email</Label>
                      <Input
                        type="email"
                        value={draft.personalDetails.email}
                        onChange={(event) =>
                          updatePersonalField("email", event.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="grid gap-2">
                      <Label>Phone</Label>
                      <Input
                        value={draft.personalDetails.phone}
                        onChange={(event) =>
                          updatePersonalField("phone", event.target.value)
                        }
                      />
                    </div>
                    <div className="grid gap-2 md:col-span-2">
                      <Label>Location</Label>
                      <Input
                        value={draft.personalDetails.location}
                        onChange={(event) =>
                          updatePersonalField("location", event.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label>Links</Label>
                    <Input
                      value={draft.personalDetails.links}
                      onChange={(event) =>
                        updatePersonalField("links", event.target.value)
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Professional summary</Label>
                    <Textarea
                      value={draft.summary}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          summary: event.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Skills</Label>
                    <Input
                      value={draft.skills.join(", ")}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          skills: event.target.value
                            .split(",")
                            .map((item) => item.trim())
                            .filter(Boolean),
                        }))
                      }
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="education">
                <div className="space-y-4">
                  {draft.education.map((item, index) => (
                    <div
                      key={`education-${index}`}
                      className="inset-card p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <p className="font-semibold text-foreground">
                          Education item {index + 1}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeArrayItem("education", index)}
                        >
                          Remove
                        </Button>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          placeholder="Institution"
                          value={item.institution}
                          onChange={(event) =>
                            updateArraySection(
                              "education",
                              index,
                              "institution",
                              event.target.value,
                            )
                          }
                        />
                        <Input
                          placeholder="Qualification"
                          value={item.qualification}
                          onChange={(event) =>
                            updateArraySection(
                              "education",
                              index,
                              "qualification",
                              event.target.value,
                            )
                          }
                        />
                      </div>
                      <Input
                        className="mt-4"
                        placeholder="Date range"
                        value={item.dateRange}
                        onChange={(event) =>
                          updateArraySection(
                            "education",
                            index,
                            "dateRange",
                            event.target.value,
                          )
                        }
                      />
                      <Textarea
                        className="mt-4"
                        placeholder="Relevant modules, distinctions, or context"
                        value={item.detail}
                        onChange={(event) =>
                          updateArraySection(
                            "education",
                            index,
                            "detail",
                            event.target.value,
                          )
                        }
                      />
                    </div>
                  ))}
                  <Button variant="outline" onClick={() => addArrayItem("education")}>
                    <Plus className="size-4" />
                    Add education item
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="projects">
                <div className="space-y-4">
                  {draft.projects.map((item, index) => (
                    <div
                      key={`project-${index}`}
                      className="inset-card p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <p className="font-semibold text-foreground">
                          Project {index + 1}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeArrayItem("projects", index)}
                        >
                          Remove
                        </Button>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          placeholder="Project title"
                          value={item.title}
                          onChange={(event) =>
                            updateArraySection(
                              "projects",
                              index,
                              "title",
                              event.target.value,
                            )
                          }
                        />
                        <Input
                          placeholder="Role"
                          value={item.role}
                          onChange={(event) =>
                            updateArraySection(
                              "projects",
                              index,
                              "role",
                              event.target.value,
                            )
                          }
                        />
                      </div>
                      <Input
                        className="mt-4"
                        placeholder="Technologies"
                        value={item.technologies}
                        onChange={(event) =>
                          updateArraySection(
                            "projects",
                            index,
                            "technologies",
                            event.target.value,
                          )
                        }
                      />
                      <Textarea
                        className="mt-4"
                        placeholder="What did you build and what changed because of it?"
                        value={item.detail}
                        onChange={(event) =>
                          updateArraySection(
                            "projects",
                            index,
                            "detail",
                            event.target.value,
                          )
                        }
                      />
                    </div>
                  ))}
                  <Button variant="outline" onClick={() => addArrayItem("projects")}>
                    <Plus className="size-4" />
                    Add project
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="experience">
                <div className="space-y-4">
                  {draft.workExperience.map((item, index) => (
                    <div
                      key={`experience-${index}`}
                      className="inset-card p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <p className="font-semibold text-foreground">
                          Experience {index + 1}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeArrayItem("workExperience", index)}
                        >
                          Remove
                        </Button>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          placeholder="Company"
                          value={item.company}
                          onChange={(event) =>
                            updateArraySection(
                              "workExperience",
                              index,
                              "company",
                              event.target.value,
                            )
                          }
                        />
                        <Input
                          placeholder="Role"
                          value={item.role}
                          onChange={(event) =>
                            updateArraySection(
                              "workExperience",
                              index,
                              "role",
                              event.target.value,
                            )
                          }
                        />
                      </div>
                      <Input
                        className="mt-4"
                        placeholder="Date range"
                        value={item.dateRange}
                        onChange={(event) =>
                          updateArraySection(
                            "workExperience",
                            index,
                            "dateRange",
                            event.target.value,
                          )
                        }
                      />
                      <Textarea
                        className="mt-4"
                        placeholder="Highlights, outcomes, and evidence"
                        value={item.highlights}
                        onChange={(event) =>
                          updateArraySection(
                            "workExperience",
                            index,
                            "highlights",
                            event.target.value,
                          )
                        }
                      />
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    onClick={() => addArrayItem("workExperience")}
                  >
                    <Plus className="size-4" />
                    Add experience
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="extras">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-semibold">
                        Certifications
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem("certifications")}
                      >
                        <Plus className="size-4" />
                        Add
                      </Button>
                    </div>
                    {draft.certifications.map((item, index) => (
                      <div
                        key={`certification-${index}`}
                        className="inset-card grid gap-4 p-4 md:grid-cols-3"
                      >
                        <Input
                          placeholder="Certification title"
                          value={item.title}
                          onChange={(event) =>
                            updateArraySection(
                              "certifications",
                              index,
                              "title",
                              event.target.value,
                            )
                          }
                        />
                        <Input
                          placeholder="Issuer"
                          value={item.issuer}
                          onChange={(event) =>
                            updateArraySection(
                              "certifications",
                              index,
                              "issuer",
                              event.target.value,
                            )
                          }
                        />
                        <Input
                          placeholder="Year"
                          value={item.year}
                          onChange={(event) =>
                            updateArraySection(
                              "certifications",
                              index,
                              "year",
                              event.target.value,
                            )
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-semibold">
                        Achievements or leadership
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem("achievements")}
                      >
                        <Plus className="size-4" />
                        Add
                      </Button>
                    </div>
                    {draft.achievements.map((item, index) => (
                      <div
                        key={`achievement-${index}`}
                        className="inset-card p-4"
                      >
                        <Input
                          placeholder="Achievement title"
                          value={item.title}
                          onChange={(event) =>
                            updateArraySection(
                              "achievements",
                              index,
                              "title",
                              event.target.value,
                            )
                          }
                        />
                        <Textarea
                          className="mt-4"
                          placeholder="Describe the leadership or outcome"
                          value={item.detail}
                          onChange={(event) =>
                            updateArraySection(
                              "achievements",
                              index,
                              "detail",
                              event.target.value,
                            )
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-semibold">
                        References
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem("references")}
                      >
                        <Plus className="size-4" />
                        Add
                      </Button>
                    </div>
                    {draft.references.map((item, index) => (
                      <div
                        key={`reference-${index}`}
                        className="inset-card grid gap-4 p-4 md:grid-cols-3"
                      >
                        <Input
                          placeholder="Name"
                          value={item.name}
                          onChange={(event) =>
                            updateArraySection(
                              "references",
                              index,
                              "name",
                              event.target.value,
                            )
                          }
                        />
                        <Input
                          placeholder="Role"
                          value={item.role}
                          onChange={(event) =>
                            updateArraySection(
                              "references",
                              index,
                              "role",
                              event.target.value,
                            )
                          }
                        />
                        <Input
                          placeholder="Contact"
                          value={item.contact}
                          onChange={(event) =>
                            updateArraySection(
                              "references",
                              index,
                              "contact",
                              event.target.value,
                            )
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="grid gap-4 xl:sticky xl:top-28 xl:self-start">
          <Card className="bg-surface/92">
            <CardHeader>
              <CardTitle>CV quality insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="inset-card p-4">
                <p className="text-sm text-muted-foreground">Completion score</p>
                <p className="mt-2 text-4xl font-semibold tracking-tight text-foreground">
                  {completionScore}%
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>{draft.template} template</Badge>
                <Badge variant="secondary">
                  {draft.skills.length} core skills
                </Badge>
              </div>
              <div className="grid gap-3">
                {suggestions.map((suggestion) => (
                  <div
                    key={suggestion}
                    className="inset-card px-4 py-3 text-sm leading-6 text-muted-foreground"
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-surface/92">
            <CardHeader>
              <CardTitle>Live preview</CardTitle>
            </CardHeader>
            <CardContent className="soft-scrollbar max-h-[920px] overflow-y-auto">
              <CvPreview cv={draft} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
