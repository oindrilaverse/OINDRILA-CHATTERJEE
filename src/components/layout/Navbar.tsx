"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const ROUTE_TAGS: Record<string, string> = {
  "/": "SYSTEMS CORE • HOME",
  "/projects": "SYSTEMS LAB • PROJECTS",
  "/skills": "ARSENAL • SKILLS",
  "/experience": "TIMELINE • EXPERIENCE",
  "/contact": "DIRECT LINK • CONTACT",
};

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentTag = ROUTE_TAGS[pathname] ?? "PORTFOLIO";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6",
        isScrolled
          ? "py-2.5 bg-[#05080a]/80 backdrop-blur-2xl border-b border-white/[0.06]"
          : "py-4 bg-gradient-to-b from-black/75 to-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Brand Monogram & Route Node */}
        <Link href="/" className="group flex items-center gap-3 shrink-0">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#0a0f14] border border-accent-cyan/30 text-accent-cyan font-heading font-extrabold text-sm tracking-tight group-hover:border-accent-cyan/60 group-hover:shadow-[0_0_16px_rgba(0,242,255,0.28)] transition-all">
            {PROFILE.monogram}
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="text-xs font-heading font-bold tracking-[0.12em] text-white uppercase">
              <span className="text-white/40 mr-1.5">{"//"}</span>
              {PROFILE.name}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[9px] font-mono tracking-[0.22em] text-accent-cyan/75 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
              [ {currentTag} ]
            </span>
          </div>
        </Link>

        {/* Center Pill Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-[#05080a]/85 backdrop-blur-2xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors",
                  isActive ? "text-white" : "text-white/60 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-accent-cyan/[0.12] border border-accent-cyan/40 shadow-[0_0_18px_rgba(0,242,255,0.18)]"
                  />
                )}
                <span className="relative z-10">{item.name}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute bottom-0.5 left-4 right-4 h-[1.5px] bg-accent-cyan rounded-full shadow-[0_0_8px_#00f2ff]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Recruiter HUD + Resume Action */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <div className="hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#05080a]/90 border border-accent-cyan/20">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-accent-cyan/85">
              {PROFILE.hudLabel}
            </span>
          </div>

          <a
            href={PROFILE.resumeHref}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a0f14] border border-white/15 hover:border-accent-cyan/50 text-[10px] font-mono uppercase tracking-[0.22em] text-white hover:text-accent-cyan transition-all hover:shadow-[0_0_20px_rgba(0,242,255,0.18)]"
          >
            <Download size={12} className="text-accent-cyan" />
            Résumé
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#05080a]/90 border border-white/10 text-white hover:border-accent-cyan/40 transition-colors"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-3 mx-auto max-w-7xl rounded-2xl bg-[#05080a]/95 backdrop-blur-2xl border border-white/10 p-5 flex flex-col gap-2 shadow-2xl"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-medium flex items-center justify-between transition-colors",
                    isActive
                      ? "bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan"
                      : "text-white/75 hover:bg-white/[0.04] hover:text-white"
                  )}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                  )}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-white/[0.06] flex items-center justify-between gap-3">
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-accent-cyan/75">
                ● {PROFILE.hudLabel}
              </span>
              <a
                href={PROFILE.resumeHref}
                download={PROFILE.resumeFilename}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-bold text-xs"
              >
                <Download size={13} />
                Download Résumé
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
