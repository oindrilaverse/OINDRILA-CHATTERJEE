import Hero from "@/components/home/Hero";
import ProjectsShowcase from "@/components/projects/ProjectsShowcase";
import HomeOverview from "@/components/home/HomeOverview";

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <ProjectsShowcase embedded />
      <HomeOverview />
    </div>
  );
}
