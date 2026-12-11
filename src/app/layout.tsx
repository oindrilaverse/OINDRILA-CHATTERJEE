import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import StarfieldCanvas from "@/components/background/StarfieldCanvas";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Oindrila Chatterjee | SDE & AI Engineer Portfolio",
    template: "%s | Oindrila Chatterjee",
  },
  description:
    "MCA Candidate at Techno Main Salt Lake & BCA Graduate from KIIT University building scalable AI-powered SaaS, autonomous multi-agent systems, and Oracle PL/SQL architectures.",
  keywords: [
    "Oindrila Chatterjee",
    "AI Engineer",
    "SDE Portfolio",
    "Python",
    "Oracle PL/SQL",
    "Google Gemini API",
    "Next.js",
    "TypeScript",
    "ExpenseAuditor",
    "Crystal People",
    "HireReady.AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-black text-white selection:bg-accent-cyan selection:text-black min-h-screen flex flex-col">
        <SmoothScroll>
          <StarfieldCanvas />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
