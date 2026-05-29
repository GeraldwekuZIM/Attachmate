import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(52,89,242,0.18),transparent_28%),linear-gradient(180deg,#f4f7fc_0%,#eef4fb_100%)] px-5 py-10 lg:px-8">
      <div className="mx-auto max-w-6xl">{children}</div>
    </div>
  );
}
