"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Layers, Cpu } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import SpotlightCard from "@/components/ui/SpotlightCard";
import EditorialReveal from "@/components/ui/EditorialReveal";
import ArchitecturePreview from "@/components/projects/ArchitecturePreview";
import BlueprintModal from "@/components/projects/BlueprintModal";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectsShowcaseProps {
  embedded?: boolean;
}

export default function ProjectsShowcase({
  embedded = false,
}: ProjectsShowcaseProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("All Systems");
  const [selectedBlueprint, setSelectedBlueprint] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Systems") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const HeadingTag = embedded ? "h2" : "h1";

  return (
    <div
      id={embedded ? "projects" : undefined}
      className={cn(
        "px-4 sm:px-6",
        embedded ? "py-24 sm:py-28 scroll-mt-20" : "pt-32 pb-24"
      )}
    >
      <div className="max-w-7xl mx-auto">
        {/* Page Header matching Gemini Reference */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <span className="inline-block text-[10px] font-mono uppercase tracking-[0.42em] text-accent-cyan mb-4">
            [ PRODUCTION-GRADE AI SYSTEMS &amp; FULL-STACK ENGINE ]
          </span>
          <EditorialReveal>
            <HeadingTag className="heading-lg tracking-tight text-white uppercase mb-5">
              SYSTEMS ARCHITECTURE &amp; PROJECTS
            </HeadingTag>
          </EditorialReveal>
          <p className="text-sm sm:text-base md:text-lg text-white/55 font-light leading-relaxed max-w-3xl mx-auto">
            Autonomous multi-agent orchestration, enterprise Crystal people intelligence,
            intelligent SaaS, and data analytics systems optimized for top-tier
            production environments.
          </p>
        </div>

        {/* Category Segmented Control Bar */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#05080a]/90 border border-white/[0.08] backdrop-blur-2xl">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All Systems"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(category)).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative px-4 py-2 rounded-xl sm:rounded-full text-[11px] font-mono transition-colors cursor-pointer",
                    isActive ? "text-black font-semibold" : "text-white/60 hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-accent-cyan shadow-[0_0_20px_rgba(0,242,255,0.35)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={cn(
                        "text-[9px]",
                        isActive ? "text-black/75" : "text-accent-cyan/70"
                      )}
                    >
                      [{count}]
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Architecture Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                id={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "scroll-mt-28",
                  filteredProjects.length % 2 === 1 &&
                    idx === filteredProjects.length - 1
                    ? "lg:col-span-2"
                    : ""
                )}
              >
                <SpotlightCard className="p-6 sm:p-8 h-full flex flex-col justify-between">
                  <div className="space-y-5">
                    {/* Card Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-accent-cyan">
                        {project.categoryLabel}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-[0.22em] px-3 py-1 rounded-full bg-[#0a0f14] border border-white/10 text-white/55">
                        {project.code}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
                        {project.title}
                      </h2>
                      <p className="text-xs font-mono text-accent-cyan/75 uppercase tracking-[0.22em] mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Interactive Architecture Preview */}
                    <ArchitecturePreview type={project.previewType} />

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-[#0a0f14] border border-white/[0.08] text-white/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Telemetry Strip */}
                    <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-[#04070B] border border-white/[0.05]">
                      {project.telemetry.map((metric) => (
                        <div key={metric.label}>
                          <div className="text-[8px] font-mono uppercase tracking-wider text-white/40">
                            {metric.label}
                          </div>
                          <div className="text-[11px] font-mono text-accent-cyan font-medium truncate mt-0.5">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-sm text-white/65 font-light leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                      {project.highlights.map((feat) => (
                        <div key={feat} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/60 mt-1.5 shrink-0" />
                          <span className="text-xs text-white/60 font-light">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {project.roadmap && (
                      <div className="p-4 rounded-2xl bg-[#04070B] border border-white/[0.05]">
                        <span className="text-[9px] font-mono uppercase tracking-[0.28em] text-accent-cyan/75 block mb-1">
                          Future Evolution
                        </span>
                        <p className="text-xs text-white/55 font-light italic">
                          {project.roadmap}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="pt-6 mt-6 border-t border-white/[0.06] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedBlueprint(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a0f14] border border-accent-cyan/40 text-accent-cyan hover:bg-accent-cyan hover:text-black text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
                    >
                      <Layers size={14} />
                      Explore Architecture
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-accent-cyan font-bold text-xs transition-colors"
                      >
                        {project.liveLabel ?? "Live Platform"}
                        <ExternalLink size={13} />
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0a0f14] border border-white/15 hover:border-white/40 text-white/75 hover:text-white text-xs font-mono transition-colors"
                      >
                        <GitHubIcon size={14} />
                        {project.repoLabel ?? "Source Code"}
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom System Metrics Bar matching Reference Mockup */}
        <div className="mt-14 rounded-2xl bg-[#05080a]/90 border border-accent-cyan/20 px-5 py-4 flex flex-wrap items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-[0.25em] text-white/60">
          <span className="inline-flex items-center gap-2 text-accent-cyan">
            <Cpu size={14} />
            SYSTEM METRICS: {PROJECTS.length} Production-Ready Systems
          </span>
          <span>All Nodes Active • Vercel &amp; OCI Ready • Recruiter-Verified Specs</span>
        </div>
      </div>

      <BlueprintModal
        project={selectedBlueprint}
        onClose={() => setSelectedBlueprint(null)}
      />
    </div>
  );
}
