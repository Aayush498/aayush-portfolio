"use client";

import { experience } from "@/lib/data";
import Reveal from "./Reveal";
import { soundFx } from "@/lib/sound";
import { Database, GitCommit, Zap } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="cyber-grid relative border-b border-cyan-500/15 py-28 px-6 md:px-16 overflow-hidden">
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.3em] text-accent">
          <span>02 / Data Pipeline & Engineering Timeline</span>
          <span className="h-[1px] flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
        </div>
      </Reveal>

      <div className="relative mt-16 space-y-12">
        {/* Vertical Pipeline Stream line */}
        <div className="absolute left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyan-400 via-accent to-cyan-500/20 md:left-1/2 md:-ml-[1px]" />

        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.15}>
            <div
              onMouseEnter={() => soundFx.playHover()}
              className="group relative grid gap-8 rounded-2xl border border-cyan-500/20 bg-surface/80 p-8 backdrop-blur-md transition-all duration-300 hover:border-accent hover:shadow-[0_0_50px_rgba(212,255,63,0.15)]"
            >
              {/* Node Header Tag */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-4 font-mono text-xs">
                <div className="flex items-center gap-2 text-cyan-400">
                  <Database size={15} className="animate-pulse" />
                  <span className="font-bold tracking-wider uppercase">NODE_0{i + 1} // {job.company}</span>
                </div>
                <span className="rounded border border-accent/40 bg-accent/10 px-3 py-1 font-bold text-accent">
                  {job.period}
                </span>
              </div>

              <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                <div>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                    {job.company}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-cyan-400 font-medium">{job.role}</p>
                  <p className="mt-2 text-xs text-muted leading-relaxed font-mono">{job.sub}</p>

                  <div className="mt-6 flex items-center gap-2 font-mono text-xs text-emerald-400">
                    <Zap size={14} />
                    <span>STATUS: HIGH IMPACT DEPLOYMENT</span>
                  </div>
                </div>

                <ul className="space-y-4">
                  {job.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                      <GitCommit size={16} className="mt-1 shrink-0 text-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
