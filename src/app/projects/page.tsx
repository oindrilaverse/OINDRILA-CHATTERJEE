import type { Metadata } from "next";
import ProjectsShowcase from "@/components/projects/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects & Systems Architecture",
  description:
    "Autonomous multi-agent orchestration (ExpenseAuditor), Crystal People Lite, HireReady.AI, AttireSense, and Student Performance Analysis.",
};

export default function ProjectsPage() {
  return <ProjectsShowcase />;
}
