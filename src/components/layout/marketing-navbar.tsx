import Link from "next/link";
import { AppLogo } from "@/components/shared/app-logo";
import { Button } from "@/components/ui/button";

export function MarketingNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <AppLogo />
        <nav className="hidden items-center gap-2 rounded-full border border-border/80 bg-white/72 px-2 py-2 text-sm font-medium text-muted-foreground shadow-[0_18px_36px_-30px_rgba(19,33,59,0.34)] md:flex">
          <a
            href="#features"
            className="rounded-full px-3 py-1.5 transition hover:bg-white hover:text-foreground"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="rounded-full px-3 py-1.5 transition hover:bg-white hover:text-foreground"
          >
            How it works
          </a>
          <a
            href="#preview"
            className="rounded-full px-3 py-1.5 transition hover:bg-white hover:text-foreground"
          >
            Product preview
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild className="hidden sm:inline-flex">
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Get started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
