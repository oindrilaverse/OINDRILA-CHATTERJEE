import type { Metadata } from "next";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Experience & Education",
  description:
    "AI Web Developer Intern at InAmigos Foundation, Operations & Data Intern at Orange Securitas, MCA at Techno Main Salt Lake (WBJECA Rank 797), and BCA at KIIT University.",
};

export default function ExperiencePage() {
  return <ExperienceTimeline />;
}
