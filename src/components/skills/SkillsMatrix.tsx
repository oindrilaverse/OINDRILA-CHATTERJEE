"use client";

import { motion } from "framer-motion";
import {
  Terminal,
  Database,
  Cpu,
  MessageSquare,
  Globe,
  Lightbulb,
  Zap,
  Users,
  Search,
  Layout,
  Server,
  ShieldCheck,
  Brain,
  Rocket,
  Award,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import EditorialReveal from "@/components/ui/EditorialReveal";
import {
  CORE_ARSENAL,
  SOFT_SKILLS,
  TECH_STACK_CATEGORIES,
  CERTIFICATIONS,
} from "@/data/portfolio";

const CORE_ICONS = {
  terminal: <Terminal size={22} />,
  database: <Database size={22} />,
  cpu: <Cpu size={22} />,
};

const SOFT_ICONS = {
  zap: <Zap size={18} />,
  search: <Search size={18} />,
  globe: <Globe size={18} />,
  message: <MessageSquare size={18} />,
  lightbulb: <Lightbulb size={18} />,
  users: <Users size={18} />,
};

const STACK_ICONS = {
  terminal: <Terminal size={19} className="text-accent-cyan" />,
  layout: <Layout size={19} className="text-accent-cyan" />,
  server: <Server size={19} className="text-accent-blue" />,
  database: <Database size={19} className="text-accent-cyan" />,
  shield: <ShieldCheck size={19} className="text-accent-teal" />,
  brain: <Brain size={19} className="text-accent-cyan" />,
  rocket: <Rocket size={19} className="text-accent-blue" />,
  cpu: <Cpu size={19} className="text-accent-teal" />,
};

export default function SkillsMatrix() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[10px] font-mono uppercase tracking-[0.45em] text-accent-cyan mb-4">
            [ TECHNICAL MASTERY &amp; VALIDATED EXPERTISE ]
          </span>
          <EditorialReveal>
            <h1 className="heading-lg tracking-tight text-white uppercase mb-5">
              Core Arsenal &amp; Tech Stack
            </h1>
          </EditorialReveal>
          <p className="text-sm sm:text-base text-white/55 font-light leading-relaxed">
            Recruiter-optimized competencies across Python, Oracle PL/SQL, Generative AI
            orchestration, full-stack TypeScript engineering, and relational databases.
          </p>
        </div>

        {/* Core Arsenal (Python, Oracle PL/SQL, SQL) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {CORE_ARSENAL.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="p-8 text-center flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center text-accent-cyan mb-5">
                  {CORE_ICONS[skill.iconKey]}
                </div>
                <h2 className="text-lg font-heading font-bold uppercase tracking-[0.18em] text-white mb-2">
                  {skill.name}
                </h2>
                <p className="text-xs font-mono text-white/50">{skill.detail}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Bento Tech Stack Grid */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-white">
              Technical Stack Matrix
            </h2>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent-cyan/80">
              8 Engineering Domains
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TECH_STACK_CATEGORIES.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/[0.06]">
                    <h3 className="text-sm font-heading font-bold tracking-tight text-white">
                      {category.title}
                    </h3>
                    <div className="p-2 rounded-xl bg-[#04070B] border border-white/[0.06]">
                      {STACK_ICONS[category.iconKey]}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1.5 rounded-lg bg-[#04070B] border border-white/[0.06] text-white/70 hover:border-accent-cyan/40 hover:text-accent-cyan transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Transferable Soft Skills */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <span className="text-[10px] font-mono tracking-[0.45em] uppercase text-accent-cyan/80">
              Transferable Soft Skills
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {SOFT_SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.28, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="p-5 flex flex-col items-center text-center gap-3">
                  <div className="text-accent-cyan/80">{SOFT_ICONS[skill.iconKey]}</div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-white/65">
                    {skill.name}
                  </span>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Validated Expertise / Certifications */}
        <section id="certifications" className="p-0 pt-10 border-t border-white/[0.06] block">
          <div className="text-center mb-12">
            <span className="text-[10px] font-mono uppercase tracking-[0.45em] text-accent-cyan block mb-3">
              [ VALIDATED EXPERTISE ]
            </span>
            <h2 className="heading-lg text-white mb-2">Technical Certifications</h2>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/45">
              Verified AI, Prompt Engineering &amp; Enterprise Simulation Credentials
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {CERTIFICATIONS.map((cert, idx) => {
              const cardInner = (
                <SpotlightCard className="p-7 h-full flex flex-col items-center text-center justify-between">
                  <div className="flex flex-col items-center">
                    <div className="p-4 rounded-2xl bg-[#04070B] border border-accent-cyan/25 text-accent-cyan mb-6 group-hover:scale-105 transition-transform">
                      <Award size={26} />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                      {cert.name}
                    </h3>
                    <p className="text-[10px] font-mono uppercase tracking-[0.28em] text-accent-cyan/75">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-white/[0.06] w-full flex items-center justify-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/50">
                    {cert.link ? (
                      <span className="inline-flex items-center gap-1.5 text-accent-cyan">
                        Verify Credential <ExternalLink size={12} />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-white/55">
                        <CheckCircle2 size={12} className="text-accent-cyan" />
                        {cert.credentialNote}
                      </span>
                    )}
                  </div>
                </SpotlightCard>
              );

              return (
                <motion.div
                  key={`${cert.issuer}-${cert.name}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <div className="h-full">{cardInner}</div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
