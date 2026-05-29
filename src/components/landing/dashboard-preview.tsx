import { ArrowRight, Bookmark, BriefcaseBusiness, FileBadge2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function DashboardPreview() {
  return (
    <div className="relative animate-float-up">
      <div className="absolute inset-0 -z-10 rounded-[36px] bg-[radial-gradient(circle_at_top_right,rgba(52,89,242,0.16),transparent_48%)] blur-2xl" />
      <Card className="surface-card-dark overflow-hidden">
        <CardHeader className="border-b border-white/10 pb-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">AttachMate Dashboard</p>
              <CardTitle className="mt-1 text-2xl text-white">
                Stay ahead of every deadline
              </CardTitle>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              Demo preview
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 p-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  label: "Recommended",
                  value: "12",
                  icon: <BriefcaseBusiness className="size-4" />,
                },
                {
                  label: "Saved",
                  value: "6",
                  icon: <Bookmark className="size-4" />,
                },
                {
                  label: "CV score",
                  value: "84%",
                  icon: <FileBadge2 className="size-4" />,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[24px] border border-white/10 bg-white/5 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs uppercase tracking-[0.22em]">
                      {item.label}
                    </span>
                    {item.icon}
                  </div>
                  <p className="mt-5 text-3xl font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Pipeline momentum</p>
                  <p className="mt-1 text-lg font-semibold">
                    3 applications moved this week
                  </p>
                </div>
                <ArrowRight className="size-5 text-slate-400" />
              </div>
              <div className="mt-4 space-y-3">
                {[
                  ["Interested", 4],
                  ["Applied", 3],
                  ["Interview", 1],
                  ["Offer", 1],
                ].map(([label, count]) => (
                  <div key={label} className="grid grid-cols-[94px_1fr_30px] gap-3 text-sm">
                    <span className="text-slate-400">{label}</span>
                    <div className="h-2 rounded-full bg-white/10">
                      <div
                        className="h-2 rounded-full bg-[linear-gradient(90deg,#5b7cff,#82a5ff)]"
                        style={{ width: `${Number(count) * 22}%` }}
                      />
                    </div>
                    <span className="text-right text-white">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">CV quality tracker</p>
                <p className="mt-1 text-lg font-semibold">Modern template</p>
              </div>
              <div className="rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-300">
                Strong
              </div>
            </div>
            <Progress value={84} className="mt-5 bg-white/10" />
            <div className="mt-5 space-y-4">
              {[
                "Professional summary is concise and clear",
                "Projects include measurable impact",
                "Add one more certification to strengthen credibility",
              ].map((item, index) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/8 bg-slate-900/60 px-4 py-3 text-sm text-slate-300"
                >
                  <span className="mr-2 font-semibold text-white">0{index + 1}</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
