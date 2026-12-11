import Link from "next/link";
import { Download, Mail, Phone } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#05080a]/75 backdrop-blur-xl py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <Link
              href="/"
              className="text-lg font-heading font-bold tracking-tight text-white inline-flex items-center gap-2"
            >
              <span>{PROFILE.name}</span>
              <span className="text-accent-cyan">.</span>
            </Link>
            <p className="mt-2 text-xs text-white/45 max-w-md leading-relaxed">
              {PROFILE.headline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/45 hover:text-accent-cyan transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 py-6 border-y border-white/[0.05]">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.emailHref}
              className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-accent-cyan transition-colors"
            >
              <Mail size={14} className="text-accent-cyan/70" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-accent-cyan transition-colors"
            >
              <Phone size={14} className="text-accent-cyan/70" />
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-accent-cyan transition-colors"
            >
              <LinkedInIcon size={14} />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-white transition-colors"
            >
              <GitHubIcon size={14} />
              GitHub
            </a>
          </div>

          <a
            href={PROFILE.resumeHref}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-2.5 text-[10px] font-mono uppercase tracking-[0.3em] text-white/65 hover:text-accent-cyan transition-colors"
          >
            <Download size={14} className="text-accent-cyan" />
            Download Full Résumé
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-[0.45em] text-white/30">
          <span>{PROFILE.footerSignoff}</span>
          <span>{PROFILE.footerRole}</span>
        </div>
      </div>
    </footer>
  );
}
