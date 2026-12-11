"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import type { ProjectItem } from "@/data/portfolio";

interface BlueprintModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function BlueprintModal({ project, onClose }: BlueprintModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blueprint-title"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#05080a] border border-accent-cyan/30 shadow-[0_24px_80px_rgba(0,242,255,0.16)] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-5 mb-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent-cyan block mb-2">
                  [ {project.code} {"//"} SYSTEM BLUEPRINT ]
                </span>
                <h3
                  id="blueprint-title"
                  className="text-2xl sm:text-3xl font-heading font-bold text-white"
                >
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-white/55 mt-1">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close blueprint modal"
                className="p-2.5 rounded-xl bg-[#0a0f14] border border-white/10 text-white/60 hover:text-white hover:border-accent-cyan/40 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent-cyan mb-2">
                  Architecture Overview
                </h4>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed font-light">
                  {project.blueprint.overview}
                </p>
              </div>

              {/* Pipeline Flow */}
              <div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent-cyan mb-3">
                  Data &amp; Execution Pipeline
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {project.blueprint.pipeline.map((node, index) => (
                    <div
                      key={node.label}
                      className="relative rounded-2xl bg-[#0a0f14] border border-accent-cyan/20 p-3.5"
                    >
                      <div className="text-[9px] font-mono text-accent-cyan/75 mb-1">
                        STAGE 0{index + 1}
                      </div>
                      <div className="text-xs font-semibold text-white">{node.label}</div>
                      <div className="text-[11px] font-mono text-white/50 mt-1">
                        {node.sublabel}
                      </div>
                      {index < project.blueprint.pipeline.length - 1 && (
                        <ArrowRight
                          size={12}
                          className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-accent-cyan/60 z-10"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Decisions */}
              <div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent-cyan mb-3">
                  Key Engineering Decisions
                </h4>
                <ul className="space-y-2.5">
                  {project.blueprint.engineeringDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2.5 text-sm text-white/70 font-light leading-relaxed"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-accent-cyan shrink-0 mt-0.5"
                      />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/45 mb-2.5 flex items-center gap-1.5">
                  <Cpu size={12} className="text-accent-cyan" />
                  Verified Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#0a0f14] border border-white/10 text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              {(project.liveUrl || project.repoUrl) && (
                <div className="pt-5 border-t border-white/[0.07] flex flex-wrap items-center gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs hover:bg-accent-cyan transition-colors"
                    >
                      {project.liveLabel ?? "Live Platform"}
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0a0f14] border border-white/15 hover:border-accent-cyan/45 text-white text-xs font-mono transition-colors"
                    >
                      <GitHubIcon size={14} />
                      {project.repoLabel ?? "Source Code"}
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
