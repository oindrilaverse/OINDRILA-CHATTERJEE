"use client";

import { motion } from "framer-motion";
import type { ProjectItem } from "@/data/portfolio";

interface ArchitecturePreviewProps {
  type: ProjectItem["previewType"];
}

export default function ArchitecturePreview({ type }: ArchitecturePreviewProps) {
  if (type === "agent") {
    return (
      <div className="relative h-48 sm:h-52 rounded-2xl bg-[#04070B] border border-accent-cyan/20 overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.22em] text-accent-cyan/80">
          <span>ReAct Execution Graph</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            SP_EVALUATE_BUDGET
          </span>
        </div>

        {/* Multi-Agent Node Graph */}
        <div className="grid grid-cols-4 gap-2 items-center my-auto relative">
          <div className="col-span-4 h-[1px] bg-gradient-to-r from-accent-cyan/20 via-accent-cyan/60 to-accent-cyan/20 absolute top-1/2 left-4 right-4 -translate-y-1/2 pointer-events-none" />
          {[
            { title: "Extract", sub: "Gemini Vision" },
            { title: "Reason", sub: "ReAct Loop" },
            { title: "Oracle", sub: "PL/SQL Check" },
            { title: "HITL", sub: "Risk Guard" },
          ].map((node, i) => (
            <motion.div
              key={node.title}
              initial={{ opacity: 0.75 }}
              animate={{ borderColor: ["rgba(0,242,255,0.2)", "rgba(0,242,255,0.55)", "rgba(0,242,255,0.2)"] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.45 }}
              className="relative z-10 rounded-xl bg-[#070d14] border border-accent-cyan/25 px-2 py-2.5 text-center"
            >
              <div className="text-[10px] font-mono font-semibold text-white">
                {node.title}
              </div>
              <div className="text-[8px] font-mono text-accent-cyan/70 mt-0.5 truncate">
                {node.sub}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-white/45 border-t border-white/[0.05] pt-2">
          <span>SQL Guard: SELECT-only</span>
          <span className="text-accent-cyan">Eval: 20/20 (100%)</span>
        </div>
      </div>
    );
  }

  if (type === "crystal") {
    return (
      <div className="relative h-48 sm:h-52 rounded-2xl bg-[#04070B] border border-accent-cyan/20 overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.22em] text-accent-cyan/80">
          <span>Crystal Telemetry Matrix</span>
          <span>Role: Manager ⇄ Employee</span>
        </div>

        <div className="grid grid-cols-12 gap-3 items-center my-auto">
          {/* Crystalline Isometric Lattice SVG */}
          <div className="col-span-4 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-20 h-20 text-accent-cyan">
              <polygon
                points="50,8 88,30 88,70 50,92 12,70 12,30"
                fill="rgba(0,242,255,0.06)"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M50 8 L50 50 L88 30 M50 50 L88 70 M50 50 L50 92 M50 50 L12 70 M50 50 L12 30"
                fill="none"
                stroke="rgba(0,242,255,0.55)"
                strokeWidth="1.1"
              />
              {[
                [50, 8],
                [88, 30],
                [88, 70],
                [50, 92],
                [12, 70],
                [12, 30],
                [50, 50],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="3" fill="#00f2ff" />
              ))}
            </svg>
          </div>

          {/* Trajectory Sparkline & AI Consistency Checks */}
          <div className="col-span-8 space-y-2">
            <svg viewBox="0 0 200 62" className="w-full h-16 overflow-visible">
              <polyline
                fill="none"
                stroke="rgba(0, 242, 255, 0.2)"
                strokeWidth="1"
                points="0,55 200,55"
              />
              <motion.polyline
                fill="none"
                stroke="#00f2ff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.2 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                points="8,46 52,38 98,30 144,18 192,12"
              />
              <polyline
                fill="none"
                stroke="#008b99"
                strokeWidth="1.4"
                strokeDasharray="3 3"
                points="8,50 52,44 98,40 144,29 192,24"
              />
              {[
                [8, 46],
                [52, 38],
                [98, 30],
                [144, 18],
                [192, 12],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="2.8" fill="#00f2ff" />
              ))}
            </svg>
            <div className="grid grid-cols-3 gap-1.5 text-[8px] font-mono">
              <span className="px-2 py-1 rounded bg-white/[0.03] border border-white/[0.06] text-white/70 text-center">
                /ai/polish
              </span>
              <span className="px-2 py-1 rounded bg-white/[0.03] border border-white/[0.06] text-white/70 text-center">
                /ai/summary
              </span>
              <span className="px-2 py-1 rounded bg-white/[0.03] border border-white/[0.06] text-white/70 text-center">
                /ai/ask
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-white/45 border-t border-white/[0.05] pt-2">
          <span>20 Employees · 3 Dimensions</span>
          <span className="text-accent-cyan">Supabase + Local Demo</span>
        </div>
      </div>
    );
  }

  if (type === "ats") {
    return (
      <div className="relative h-48 sm:h-52 rounded-2xl bg-[#04070B] border border-accent-cyan/20 overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.22em] text-accent-cyan/80">
          <span>ATS Parsing &amp; Vector Pipeline</span>
          <span>PostgreSQL + Prisma</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-auto">
          <div className="rounded-xl bg-[#070d14] border border-white/[0.07] p-2.5 flex flex-col justify-between">
            <span className="text-[8px] font-mono text-white/45 uppercase">PDF Parser</span>
            <div className="space-y-1.5 my-2">
              <div className="h-1.5 w-full rounded bg-accent-cyan/40" />
              <div className="h-1.5 w-4/5 rounded bg-accent-cyan/25" />
              <div className="h-1.5 w-3/5 rounded bg-white/15" />
            </div>
            <span className="text-[8px] font-mono text-accent-cyan">Extracted</span>
          </div>

          <div className="rounded-xl bg-[#070d14] border border-accent-cyan/30 p-2.5 flex flex-col items-center justify-center">
            <span className="text-[8px] font-mono text-white/45 uppercase mb-1">Match Matrix</span>
            <div className="grid grid-cols-3 gap-1">
              {[0.9, 0.4, 0.85, 0.75, 0.95, 0.5, 0.8, 0.6, 0.9].map((op, i) => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-sm bg-accent-cyan"
                  style={{ opacity: op * 0.75 }}
                />
              ))}
            </div>
            <span className="text-[8px] font-mono text-accent-cyan mt-1.5">Gemini Scoring</span>
          </div>

          <div className="rounded-xl bg-[#070d14] border border-white/[0.07] p-2.5 flex flex-col justify-between">
            <span className="text-[8px] font-mono text-white/45 uppercase">Skill Gaps</span>
            <svg viewBox="0 0 80 32" className="w-full h-8">
              <polyline
                fill="none"
                stroke="#00f2ff"
                strokeWidth="1.8"
                points="2,26 20,20 38,22 56,10 78,4"
              />
            </svg>
            <span className="text-[8px] font-mono text-white/70">Job Match Ready</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-white/45 border-t border-white/[0.05] pt-2">
          <span>Supabase Auth · Zustand</span>
          <span className="text-accent-cyan">Vercel + Render</span>
        </div>
      </div>
    );
  }

  if (type === "fashion") {
    return (
      <div className="relative h-48 sm:h-52 rounded-2xl bg-[#04070B] border border-accent-cyan/20 overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.22em] text-accent-cyan/80">
          <span>Style Embedding Matrix</span>
          <span>Three.js + AI Logic</span>
        </div>

        <div className="grid grid-cols-12 gap-3 items-center my-auto">
          <div className="col-span-5 rounded-xl bg-[#070d14] border border-white/[0.06] p-2.5 space-y-1.5">
            <div className="text-[8px] font-mono text-white/45 uppercase">Input Vectors</div>
            {["Skin Tone", "Body Shape", "Occasion"].map((attr, idx) => (
              <div key={attr} className="flex items-center justify-between text-[9px] font-mono">
                <span className="text-white/70">{attr}</span>
                <span className="text-accent-cyan">0.{86 + idx * 4}</span>
              </div>
            ))}
          </div>

          <div className="col-span-7 rounded-xl bg-[#070d14] border border-accent-cyan/25 p-2.5">
            <div className="text-[8px] font-mono text-white/45 uppercase mb-2">
              Personalized Lookbook Grid
            </div>
            <div className="grid grid-cols-6 gap-1">
              {[
                0.2, 0.7, 0.4, 0.9, 0.5, 0.8,
                0.6, 0.3, 0.85, 0.45, 0.95, 0.35,
                0.4, 0.75, 0.5, 0.65, 0.3, 0.9,
              ].map((val, i) => (
                <div
                  key={i}
                  className="h-3.5 rounded-[3px]"
                  style={{
                    backgroundColor:
                      val > 0.65
                        ? `rgba(0, 242, 255, ${val * 0.75})`
                        : `rgba(0, 102, 255, ${val * 0.65})`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-white/45 border-t border-white/[0.05] pt-2">
          <span>Prompt-Engineered Styling</span>
          <span className="text-accent-cyan">Roadmap: Auth + Dashboards</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 sm:h-52 rounded-2xl bg-[#04070B] border border-accent-cyan/20 overflow-hidden p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.22em] text-accent-cyan/80">
        <span>Academic EDA Distribution</span>
        <span>Python · Pandas</span>
      </div>

      <div className="grid grid-cols-12 gap-3 items-end my-auto h-24 pt-2">
        <div className="col-span-7 flex items-end gap-1.5 h-full px-2 pb-1 rounded-xl bg-[#070d14] border border-white/[0.06]">
          {[36, 54, 48, 72, 65, 88, 79, 94].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-accent-teal/40 to-accent-cyan/85"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="col-span-5 h-full rounded-xl bg-[#070d14] border border-white/[0.06] p-2 flex flex-col justify-between">
          <span className="text-[8px] font-mono text-white/45 uppercase">Correlation</span>
          <svg viewBox="0 0 80 42" className="w-full h-11">
            {[
              [10, 34],
              [22, 28],
              [30, 25],
              [42, 19],
              [55, 14],
              [66, 9],
              [72, 6],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="2.5" fill="#00f2ff" />
            ))}
            <line
              x1="6"
              y1="36"
              x2="74"
              y2="5"
              stroke="rgba(0,242,255,0.45)"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
          </svg>
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] font-mono text-white/45 border-t border-white/[0.05] pt-2">
        <span>Pattern Recognition</span>
        <span className="text-accent-cyan">Trend Visualization</span>
      </div>
    </div>
  );
}
