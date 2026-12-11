import type { Metadata } from "next";
import SkillsMatrix from "@/components/skills/SkillsMatrix";

export const metadata: Metadata = {
  title: "Skills & Certifications",
  description:
    "Python, Oracle PL/SQL, SQL, Next.js, TypeScript, Node.js, Google Gemini API, transferable soft skills, and IBM, Vanderbilt & Deloitte certifications.",
};

export default function SkillsPage() {
  return <SkillsMatrix />;
}
