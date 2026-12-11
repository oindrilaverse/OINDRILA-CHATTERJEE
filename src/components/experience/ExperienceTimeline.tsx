"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Share2,
  Video,
  Megaphone,
  Heart,
  Palette,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import EditorialReveal from "@/components/ui/EditorialReveal";
import {
  WORK_EXPERIENCE,
  EDUCATION,
  CREATIVE_COLLABORATIONS,
  TRANSFERABLE_CREATIVE_SKILLS,
} from "@/data/portfolio";

const CREATIVE_ICONS = {
  video: <Video size={18} />,
  megaphone: <Megaphone size={18} />,
  heart: <Heart size={18} />,
  palette: <Palette size={18} />,
};

export default function ExperienceTimeline() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.75", "end 0.85"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-[10px] font-mono uppercase tracking-[0.45em] text-accent-cyan mb-4">
            [ PROFESSIONAL FOUNDATION ]
          </span>
          <EditorialReveal>
            <h1 className="heading-lg tracking-tight text-white uppercase mb-5">
              Experience &amp; Academic Trajectory
            </h1>
          </EditorialReveal>
          <p className="text-sm sm:text-base text-white/55 font-light leading-relaxed">
            Production AI web engineering, SAP compliance operations, and strong Computer
            Applications academic foundations.
          </p>
        </div>

        {/* Scroll-Linked Glowing Progress Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-16 space-y-12 mb-28">
          {/* Static Background Track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-5 top-2 bottom-2 w-[2px] bg-white/[0.06]"
          />
          {/* Scroll-Linked Glowing Cyan Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress, transformOrigin: "top" }}
            className="absolute left-2.5 sm:left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-accent-cyan via-accent-cyan to-accent-blue shadow-[0_0_16px_rgba(0,242,255,0.65)]"
          />

          {/* Work Experience Items */}
          {WORK_EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.34, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Node */}
              <div className="absolute -left-[29px] sm:-left-[53px] top-7 w-4 h-4 rounded-full bg-[#04070B] border-2 border-accent-cyan shadow-[0_0_14px_rgba(0,242,255,0.6)] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              </div>

              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.28em] text-accent-cyan">
                    <Briefcase size={13} />
                    {exp.organization}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#04070B] border border-accent-cyan/25 text-accent-cyan/90">
                    {exp.period}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight mb-5">
                  {exp.role}
                </h2>

                {"metrics" in exp && exp.metrics && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {exp.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl bg-[#04070B] border border-accent-cyan/20 px-4 py-3"
                      >
                        <div className="text-[9px] font-mono uppercase tracking-wider text-white/45">
                          {m.label}
                        </div>
                        <div className="text-lg font-heading font-bold text-accent-cyan mt-0.5">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="space-y-2.5 text-sm sm:text-base text-white/65 font-light leading-relaxed mb-6">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/70 mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#04070B] border border-white/[0.06] text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}

          {/* Education Items */}
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.34, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute -left-[29px] sm:-left-[53px] top-7 w-4 h-4 rounded-full bg-[#04070B] border-2 border-accent-blue shadow-[0_0_12px_rgba(0,102,255,0.5)] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              </div>

              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.28em] text-accent-cyan">
                    <GraduationCap size={14} />
                    Academic Credential
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#04070B] border border-white/10 text-white/65">
                    {edu.period}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight mb-2">
                  {edu.degree}
                </h2>
                <p className="text-base sm:text-lg text-white/75 font-light mb-3">
                  {edu.institution}
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#04070B] border border-accent-cyan/25 text-xs font-mono text-accent-cyan">
                  {edu.highlight}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Creative Media Experience (Preserved 100%) */}
        <section className="p-0 pt-16 border-t border-white/[0.06] block">
          <div className="text-center mb-12">
            <span className="text-[10px] font-mono uppercase tracking-[0.45em] text-accent-cyan block mb-3">
              [ STRATEGIC BRAND COLLABORATIONS &amp; MEDIA CREATION ]
            </span>
            <h2 className="heading-lg text-white">Creative Media Experience</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 w-full">
            {CREATIVE_COLLABORATIONS.map((collab, idx) => (
              <motion.div
                key={collab.brand}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <SpotlightCard className="p-8 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-accent-blue/10 border border-accent-blue/25 flex items-center justify-center mb-5 text-accent-cyan">
                    <Share2 size={22} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-2">
                    {collab.brand}
                  </h3>
                  <p className="text-accent-cyan/80 font-mono text-[10px] uppercase tracking-[0.25em] mb-3">
                    {collab.focus}
                  </p>
                  <p className="text-white/50 text-sm font-light italic">{collab.reach}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          <SpotlightCard className="p-8 w-full">
            <h3 className="text-center text-xs font-mono tracking-[0.45em] uppercase text-white/40 mb-8">
              Transferable Industry Skills
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {TRANSFERABLE_CREATIVE_SKILLS.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-3 text-center group"
                >
                  <div className="text-white/40 group-hover:text-accent-cyan transition-colors">
                    {CREATIVE_ICONS[item.iconKey]}
                  </div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-white/55 group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </section>
      </div>
    </div>
  );
}
