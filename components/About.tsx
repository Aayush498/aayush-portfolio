"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { about, skillGroups, education } from "@/lib/data";
import Reveal from "./Reveal";
import Marquee from "./Marquee";
import PhotoFrame from "./PhotoFrame";
import { soundFx } from "@/lib/sound";
import { Code2, GraduationCap, Cpu } from "lucide-react";

export default function About() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const allSkills = skillGroups.flatMap((g) => g.skills);

  const categories = ["All", ...skillGroups.map((g) => g.label)];

  const displayedGroups =
    selectedCategory === "All"
      ? skillGroups
      : skillGroups.filter((g) => g.label === selectedCategory);

  return (
    <section id="about" className="cyber-grid relative border-b border-cyan-500/15 py-28 px-6 md:px-16 overflow-hidden">
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.3em] text-accent">
          <span>01 / System Overview</span>
          <span className="h-[1px] flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
        </div>
      </Reveal>

      <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,340px)_1fr]">
        <PhotoFrame />

        <div className="flex flex-col gap-10">
          <Reveal delay={0.1}>
            <div className="cyber-glass relative rounded-2xl border border-cyan-500/20 p-8 shadow-[0_0_40px_rgba(0,240,255,0.08)]">
              {/* Corner accent brackets */}
              <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-accent-cyan" />
              <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-accent-cyan" />
              <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-accent-cyan" />
              <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-accent-cyan" />

              <p className="text-xl leading-relaxed text-foreground md:text-2xl font-light">
                {about}
              </p>
            </div>
          </Reveal>

          {/* Education Telemetry Panel */}
          <Reveal delay={0.2}>
            <div className="cyber-glass relative rounded-2xl border border-border p-6 font-mono text-xs">
              <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-widest">
                <GraduationCap size={16} />
                <span>Academic Record & Credentials</span>
              </div>
              <p className="mt-3 text-base font-semibold text-foreground font-sans">{education.school}</p>
              <p className="mt-1 text-muted font-sans text-sm">{education.degree}</p>
              <div className="mt-4 flex justify-between border-t border-border/60 pt-3 text-muted">
                <span>PERIOD: {education.period}</span>
                <span className="text-accent font-bold">GPA: {education.gpa}</span>
              </div>
            </div>
          </Reveal>

          {/* Interactive Skill Matrix */}
          <Reveal delay={0.3}>
            <div className="cyber-glass relative rounded-2xl border border-cyan-500/20 p-6">
              <div className="flex items-center justify-between border-b border-border/60 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-accent font-bold">
                  <Cpu size={16} />
                  <span>Interactive Skill Matrix</span>
                </div>
                <span className="font-mono text-[11px] text-muted hidden sm:inline">
                  [{allSkills.length} MODULES LOADED]
                </span>
              </div>

              {/* Filter Tabs */}
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      soundFx.playClick();
                      setSelectedCategory(cat);
                    }}
                    onMouseEnter={() => soundFx.playHover()}
                    className={`rounded px-3 py-1.5 font-mono text-xs transition-all ${
                      selectedCategory === cat
                        ? "bg-accent font-bold text-black glow-accent"
                        : "border border-border bg-surface text-muted hover:border-cyan-500/40 hover:text-cyan-400"
                    }`}
                    data-cursor-pointer
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Matrix Badges */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="mt-6 space-y-6"
                >
                  {displayedGroups.map((group) => (
                    <div key={group.label} className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase text-cyan-400">
                        <Code2 size={13} />
                        <span>{group.label}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            onMouseEnter={() => soundFx.playHover()}
                            className="rounded border border-cyan-500/30 bg-surface/80 px-3 py-1 font-mono text-xs text-foreground transition-all hover:border-accent hover:text-accent hover:scale-105"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-16">
        <Marquee items={allSkills} />
      </div>
    </section>
  );
}
