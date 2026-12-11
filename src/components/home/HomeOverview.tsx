"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail, Cpu, Layers, Briefcase, Award } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import MagneticButton from "@/components/ui/MagneticButton";
import {
  PROFILE,
  SUMMARY_TECHNICAL_LINES,
  WORK_EXPERIENCE,
  EDUCATION,
} from "@/data/portfolio";

export default function HomeOverview() {
  return (
    <div className="relative z-10">
      {/* Professional Summary & Technical Skills (Preserves 100% of live #about content over Starfield) */}
      <section id="about" className="py-24 sm:py-32 border-t border-white/[0.05]">
        <div className="container-premium text-center">
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-accent-cyan font-mono text-[10px] uppercase tracking-[0.5em] mb-8 block"
          >
            [ Professional Summary ]
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="heading-lg mb-12 max-w-4xl"
          >
            {PROFILE.summaryLead}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-3xl mx-auto space-y-8"
          >
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-mono text-white/65">
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#05080a]/85 border border-white/[0.08] hover:border-accent-cyan/40 transition-colors"
              >
                <Phone size={14} className="text-accent-cyan" />
                Phone: {PROFILE.phone}
              </a>
              <a
                href={PROFILE.emailHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#05080a]/85 border border-white/[0.08] hover:border-accent-cyan/40 transition-colors"
              >
                <Mail size={14} className="text-accent-cyan" />
                {PROFILE.email}
              </a>
            </div>

            <p className="text-base sm:text-lg md:text-xl text-white/55 leading-relaxed font-light">
              {PROFILE.summaryBody}
            </p>

            <SpotlightCard className="p-6 sm:p-8 text-left">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4 mb-5">
                <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-accent-cyan">
                  Technical Skills
                </span>
                <Link
                  href="/skills"
                  className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/50 hover:text-accent-cyan inline-flex items-center gap-1.5 transition-colors"
                >
                  Full Arsenal <ArrowRight size={12} />
                </Link>
              </div>
              <ul className="space-y-3 text-sm sm:text-base text-white/65 font-light">
                {SUMMARY_TECHNICAL_LINES.map((item) => (
                  <li key={item.label} className="flex flex-col sm:flex-row sm:gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan/85 shrink-0 sm:min-w-[165px]">
                      {item.label}:
                    </span>
                    <span className="text-white/70">{item.value}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
        </div>
      </section>

      {/* Experience, Education & Credentials Route Cards */}
      <section className="py-24 border-t border-white/[0.05]">
        <div className="container-premium">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <SpotlightCard className="p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center text-accent-cyan mb-5">
                  <Briefcase size={18} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-2">
                  Industry Experience
                </h3>
                <p className="text-sm text-white/55 font-light mb-5">
                  {WORK_EXPERIENCE[0].role} at {WORK_EXPERIENCE[0].organization} &amp;{" "}
                  {WORK_EXPERIENCE[1].role} at {WORK_EXPERIENCE[1].organization} (25% data
                  accessibility boost, 20% error reduction).
                </p>
              </div>
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-accent-cyan hover:underline"
              >
                View Timeline <ArrowRight size={13} />
              </Link>
            </SpotlightCard>

            <SpotlightCard className="p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center text-accent-cyan mb-5">
                  <Layers size={18} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-2">
                  Academic Foundation
                </h3>
                <p className="text-sm text-white/55 font-light mb-5">
                  {EDUCATION[0].degree} ({EDUCATION[0].period}) at {EDUCATION[0].institution}{" "}
                  · {EDUCATION[0].highlight}. {EDUCATION[1].degree} ({EDUCATION[1].institution}).
                </p>
              </div>
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-accent-cyan hover:underline"
              >
                Academic &amp; Work <ArrowRight size={13} />
              </Link>
            </SpotlightCard>

            <SpotlightCard className="p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center text-accent-cyan mb-5">
                  <Award size={18} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-2">
                  Skills &amp; 4 Certifications
                </h3>
                <p className="text-sm text-white/55 font-light mb-5">
                  Python, Oracle PL/SQL, Next.js, TypeScript &amp; Google Gemini API alongside
                  IBM, Vanderbilt University, and Deloitte credentials.
                </p>
              </div>
              <Link
                href="/skills"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-accent-cyan hover:underline"
              >
                Explore Skills <ArrowRight size={13} />
              </Link>
            </SpotlightCard>
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.35em] text-white/40 mb-4">
              <Cpu size={13} className="text-accent-cyan" />
              Ready for SDE &amp; AI Engineering Roles
            </div>
            <div>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-bold text-sm hover:bg-accent-cyan transition-colors"
                >
                  Let&apos;s Connect <ArrowRight size={16} />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
