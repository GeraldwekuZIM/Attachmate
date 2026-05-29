import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import { AttachmateProvider } from "@/components/providers/attachmate-provider";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AttachMate",
    template: "%s | AttachMate",
  },
  description:
    "Find internships, track every application, and build stronger CVs with a demo-ready student career platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full">
        <AttachmateProvider>
          <div className="min-h-screen">{children}</div>
          <Toaster
            richColors
            position="top-right"
            toastOptions={{
              classNames: {
                toast: "rounded-2xl border border-border bg-card text-foreground shadow-xl",
                title: "font-display text-sm",
                description: "text-sm text-muted-foreground",
              },
            }}
          />
        </AttachmateProvider>
      </body>
    </html>
  );
}
