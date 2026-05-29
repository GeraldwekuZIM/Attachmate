"use client";

import { Building2, Search } from "lucide-react";
import { useState } from "react";
import { CompanyEditor } from "@/components/cms/company-editor";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function CmsCompaniesPage() {
  const { companies, internships, upsertCompany } = useAttachmate();
  const [query, setQuery] = useState("");
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    companies[0]?.id ?? null,
  );

  const filteredCompanies = companies.filter((company) =>
    [company.name, company.industry, company.location]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  const hasSelectedCompany = companies.some(
    (company) => company.id === selectedCompanyId,
  );
  const effectiveSelectedCompanyId = isCreatingNew
    ? null
    : hasSelectedCompany
      ? selectedCompanyId
      : filteredCompanies[0]?.id ?? null;

  const selectedCompany = isCreatingNew
    ? undefined
    : companies.find((company) => company.id === effectiveSelectedCompanyId);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="CMS companies"
        title="Maintain the employer layer behind the feed"
        description="Strong company profiles make the marketplace more credible and help internship cards feel far less generic."
        actions={
          <Button
            onClick={() => {
              setIsCreatingNew(true);
              setSelectedCompanyId(null);
            }}
          >
            Create company
          </Button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="grid gap-4">
          <Card className="bg-surface/92">
            <CardHeader className="space-y-3">
              <div className="space-y-1">
                <CardTitle>Company directory</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Search and edit the organizations feeding the marketplace.
                </p>
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-10"
                  placeholder="Search companies"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="grid gap-3">
              {filteredCompanies.map((company) => {
                const companyInternshipCount = internships.filter(
                  (internship) => internship.companyId === company.id,
                ).length;

                return (
                  <button
                    key={company.id}
                    type="button"
                    onClick={() => {
                      setIsCreatingNew(false);
                      setSelectedCompanyId(company.id);
                    }}
                    className={`inset-card text-left transition ${
                      !isCreatingNew &&
                      effectiveSelectedCompanyId === company.id
                        ? "border-primary/30 shadow-[0_24px_40px_-30px_rgba(52,89,242,0.42)]"
                        : "hover:-translate-y-0.5"
                    }`}
                  >
                    <div className="space-y-3 p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 font-semibold text-primary">
                          {company.logoLetters}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{company.name}</p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {company.industry}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {company.location} / {companyInternshipCount} internships
                      </p>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card className="bg-surface/92">
            <CardContent className="space-y-3 p-5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                <Building2 className="size-4 text-primary" />
                Editorial note
              </p>
              <p className="text-sm leading-6 text-muted-foreground">
                Company descriptions should explain why the employer is relevant
                to students, not just repeat a corporate slogan.
              </p>
            </CardContent>
          </Card>
        </div>

        <CompanyEditor
          company={selectedCompany}
          internshipCount={
            selectedCompany
              ? internships.filter(
                  (internship) => internship.companyId === selectedCompany.id,
                ).length
              : 0
          }
          onSave={(company) => {
            upsertCompany(company);
            setIsCreatingNew(false);
            setSelectedCompanyId(company.id);
          }}
        />
      </div>
    </div>
  );
}
