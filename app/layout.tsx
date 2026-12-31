// app/layout.tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import MobileTabBar from "@/components/MobileTabBar";
import { ToastProvider } from "@/components/ui/toast";
import { ThemeProvider } from "@/components/ThemeProvider";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export const metadata: Metadata = {
  metadataBase: new URL("https://gigmate-six.vercel.app"),
  title: "GigMate — Track gigs, see true profit",
  description:
    "GigMate helps ride-share & delivery drivers track earnings across platforms, factor in fuel, mileage & taxes, and see true profit.",
  applicationName: "GigMate",
  keywords: [
    "gig",
    "rideshare",
    "delivery",
    "uber",
    "doordash",
    "earnings",
    "mileage",
    "taxes",
    "profit",
  ],
  appleWebApp: { capable: true, statusBarStyle: "default", title: "GigMate" },
  formatDetection: { telephone: false },
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  openGraph: {
    title: "GigMate — Track gigs, see true profit",
    description:
      "Track earnings, mileage, fuel & taxes across gig platforms. Know your real hourly.",
    url: "/",
    siteName: "GigMate",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "GigMate — Track gigs, see true profit",
    description:
      "Track earnings, mileage, fuel & taxes across gig platforms. Know your real hourly.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0ea5e9",
};

import { Plus_Jakarta_Sans } from "next/font/google";
const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-app",
});

const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${font.className} min-h-screen bg-background text-foreground`}
      >
        <ThemeProvider>
          <ToastProvider>
            <Header />
            <main className="app-shell-main mx-auto max-w-5xl px-4 pb-8 pt-6">
              {children}
            </main>
            <MobileTabBar />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
