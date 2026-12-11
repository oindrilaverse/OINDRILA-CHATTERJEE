"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Download, Copy, Check, ArrowUpRight, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import SpotlightCard from "@/components/ui/SpotlightCard";
import MagneticButton from "@/components/ui/MagneticButton";
import EditorialReveal from "@/components/ui/EditorialReveal";
import { PROFILE } from "@/data/portfolio";

export default function ContactHub() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="pt-32 pb-28 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto text-center">
        <span className="inline-block text-[10px] font-mono uppercase tracking-[0.45em] text-accent-cyan mb-4">
          [ DIRECT COMMUNICATION &amp; RÉSUMÉ HUB ]
        </span>
        <EditorialReveal>
          <h1 className="heading-lg mb-6 text-white">
            Let&apos;s build the <span className="text-accent-cyan italic">next.</span>
          </h1>
        </EditorialReveal>
        <p className="text-base sm:text-xl text-white/50 font-light max-w-xl mx-auto mb-14 leading-relaxed">
          Ready to collaborate on AI-powered applications and data-driven solutions.
        </p>

        {/* Primary Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="p-7 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center text-accent-cyan">
                    <Mail size={22} />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, "email")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#04070B] border border-white/10 hover:border-accent-cyan/40 text-[10px] font-mono uppercase tracking-widest text-white/65 hover:text-accent-cyan transition-colors cursor-pointer"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check size={12} className="text-accent-cyan" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} /> Copy
                      </>
                    )}
                  </button>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 block mb-1">
                  Email
                </span>
                <a
                  href={PROFILE.emailHref}
                  className="text-xl sm:text-2xl font-heading font-bold text-white hover:text-accent-cyan transition-colors break-all inline-flex items-center gap-2"
                >
                  {PROFILE.email}
                  <ArrowUpRight size={18} className="text-accent-cyan shrink-0" />
                </a>
              </div>
              <p className="mt-4 text-xs text-white/45 font-light">
                Direct inbox for SDE / AI Engineering roles, internships, and technical
                collaborations.
              </p>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="p-7 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-accent-blue/10 border border-accent-blue/25 flex items-center justify-center text-accent-cyan">
                    <Phone size={22} />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, "phone")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#04070B] border border-white/10 hover:border-accent-cyan/40 text-[10px] font-mono uppercase tracking-widest text-white/65 hover:text-accent-cyan transition-colors cursor-pointer"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check size={12} className="text-accent-cyan" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} /> Copy
                      </>
                    )}
                  </button>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 block mb-1">
                  Call
                </span>
                <a
                  href={PROFILE.phoneHref}
                  className="text-xl sm:text-2xl font-heading font-bold text-white hover:text-accent-cyan transition-colors inline-flex items-center gap-2"
                >
                  {PROFILE.phone}
                  <ArrowUpRight size={18} className="text-accent-cyan shrink-0" />
                </a>
              </div>
              <p className="mt-4 text-xs text-white/45 font-light inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-accent-cyan/75" />
                Based in {PROFILE.location}
              </p>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Social & Profiles Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-14 text-left">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <SpotlightCard className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#04070B] border border-white/10 flex items-center justify-center text-accent-cyan">
                  <LinkedInIcon size={20} />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 block">
                    LinkedIn
                  </span>
                  <span className="text-base font-heading font-bold text-white group-hover:text-accent-cyan transition-colors">
                    Oindrila Chatterjee
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-white/40 group-hover:text-accent-cyan transition-colors" />
            </SpotlightCard>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <SpotlightCard className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#04070B] border border-white/10 flex items-center justify-center text-white">
                  <GitHubIcon size={20} />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 block">
                    GitHub
                  </span>
                  <span className="text-base font-heading font-bold text-white group-hover:text-accent-cyan transition-colors">
                    github.com/oindrilaverse
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-white/40 group-hover:text-accent-cyan transition-colors" />
            </SpotlightCard>
          </a>
        </div>

        {/* Magnetic Résumé Download CTA */}
        <SpotlightCard className="p-8 sm:p-10 text-center">
          <span className="text-[10px] font-mono uppercase tracking-[0.38em] text-accent-cyan block mb-3">
            [ OFFICIAL CURRICULUM VITAE ]
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3">
            Ready for Technical Interviews
          </h2>
          <p className="text-sm text-white/55 font-light max-w-lg mx-auto mb-8">
            Download the latest ATS-ready PDF résumé covering MCA/BCA credentials,
            internships, Oracle PL/SQL, Python, and AI engineering projects.
          </p>
          <MagneticButton>
            <a
              href={PROFILE.resumeHref}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-3 px-9 py-4 rounded-full bg-white text-black font-bold text-sm hover:bg-accent-cyan transition-colors shadow-[0_16px_40px_rgba(0,242,255,0.16)]"
            >
              <Download size={17} />
              Download Full Résumé
            </a>
          </MagneticButton>
        </SpotlightCard>
      </div>
    </div>
  );
}
