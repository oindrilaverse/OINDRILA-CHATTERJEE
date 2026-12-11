"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Briefcase,
  User,
  Award,
  Mail,
  Download,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import MagneticButton from "@/components/ui/MagneticButton";
import EditorialReveal from "@/components/ui/EditorialReveal";
import { PROFILE } from "@/data/portfolio";

const QUICK_NAV = [
  { label: "Skills", icon: <Code2 size={14} />, href: "/skills" },
  { label: "Experience", icon: <Briefcase size={14} />, href: "/experience" },
  { label: "Projects", icon: <User size={14} />, href: "/projects" },
  { label: "Certifications", icon: <Award size={14} />, href: "/skills#certifications" },
  { label: "Contact", icon: <Mail size={14} />, href: "/contact" },
];

export default function Hero() {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-28 pb-24 px-4 bg-black z-20"
    >
      {/* Ambient Video Background — strictly scoped to Home Hero */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#04070B]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-poster.webp"
          className="video-bg opacity-80"
        >
          <source src={PROFILE.heroVideo} type="video/mp4" />
        </video>
        {/* Radial vignette + vertical fade into pure black starfield */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.22)_0%,rgba(4,7,11,0.58)_62%,rgba(0,0,0,0.92)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-b from-black/55 via-transparent to-black"
        />
      </div>

      {/* Hero Foreground */}
      <div className="container-premium relative z-20 text-center">
        {/* Recruiter Quick Nav */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-12"
        >
          {QUICK_NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full glass border border-white/15 hover:border-accent-cyan/45 transition-all text-[10px] uppercase tracking-[0.2em] font-medium text-white/75 hover:text-white hover:shadow-[0_0_20px_rgba(0,242,255,0.16)]"
            >
              <span className="text-accent-cyan/85 group-hover:text-accent-cyan transition-colors">
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </motion.div>

        <div className="max-w-5xl mx-auto flex flex-col items-center">
          <EditorialReveal delay={0.08}>
            <h1 className="heading-xl mb-8 tracking-[-0.07em] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/60 leading-[0.86] drop-shadow-[0_12px_36px_rgba(0,0,0,0.85)]">
              OINDRILA <br /> CHATTERJEE
            </h1>
          </EditorialReveal>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <h2 className="text-xs sm:text-sm md:text-base font-medium tracking-[0.3em] sm:tracking-[0.42em] text-accent-cyan uppercase mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              {PROFILE.headline}
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-white/75 max-w-2xl mx-auto mb-12 font-light italic leading-relaxed drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              {PROFILE.tagline}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          >
            <MagneticButton>
              <Link
                href="/projects"
                className="px-9 sm:px-11 py-4 sm:py-5 bg-white text-black rounded-full font-bold transition-all hover:bg-accent-cyan hover:text-black active:scale-95 flex items-center gap-3 text-sm tracking-tight shadow-[0_18px_40px_rgba(0,242,255,0.18)]"
              >
                Explore My Work
                <ArrowRight size={18} />
              </Link>
            </MagneticButton>

            <div className="flex items-center gap-5 px-7 py-4 sm:py-5 rounded-full border border-white/15 bg-[#05080a]/80 backdrop-blur-xl hover:border-accent-cyan/40 transition-all shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-white/65 hover:text-white transition-colors"
              >
                <GitHubIcon size={20} />
              </a>
              <div className="w-[1px] h-5 bg-white/15" />
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/65 hover:text-accent-cyan transition-colors"
              >
                <LinkedInIcon size={20} />
              </a>
              <div className="w-[1px] h-5 bg-white/15" />
              <a
                href={PROFILE.resumeHref}
                download={PROFILE.resumeFilename}
                aria-label="Download Résumé"
                className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-white/75 hover:text-accent-cyan transition-colors"
              >
                <Download size={15} className="text-accent-cyan" />
                <span className="hidden sm:inline">Résumé</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.42, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-45 hover:opacity-90 transition-opacity z-20"
      >
        <span className="text-[9px] uppercase tracking-[0.55em] text-white font-mono">
          Scroll Architecture
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-accent-cyan" size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}
