import { Geist } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import AskKesav from "@/components/assistant/AskKesav";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Footer from "@/components/layout/Footer";
import { profile } from "@/data/profile";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | ${profile.title}`,
    template: "%s | Kesav Bonthu",
  },
  description: profile.summary,
  keywords: [
    "Kesav Bonthu",
    "Product Manager",
    "AI Product Manager",
    "Product Manager MBA",
    "UW Foster MBA",
    "FinTech Product Manager",
    "Healthcare AI Product Manager",
    "Product Portfolio",
    "Enterprise Product Management",
    "AI Workflow Automation",
  ],
  authors: [{ name: "Kesav Bonthu" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Kesav Bonthu",
    description: profile.summary,
    siteName: "Kesav Bonthu Portfolio",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="portfolio-shell min-h-screen flex flex-col antialiased font-sans">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <ScrollProgress />
        <AskKesav>
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
        </AskKesav>
      </body>
    </html>
  );
}
