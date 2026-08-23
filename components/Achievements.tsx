import { achievements } from "@/lib/data";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { Activity, ShieldCheck, Zap } from "lucide-react";

export default function Achievements() {
  const icons = [Zap, Activity, ShieldCheck];

  return (
    <section id="achievements" className="cyber-grid relative border-b border-cyan-500/15 py-28 px-6 md:px-16 overflow-hidden">
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.3em] text-accent">
          <span>04 / System Metrics & Telemetry</span>
          <span className="h-[1px] flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
        </div>
      </Reveal>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {achievements.map((item, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={item.label} delay={i * 0.1}>
              <div className="relative rounded-2xl border border-cyan-500/20 bg-surface/80 p-8 backdrop-blur-md transition-all duration-300 hover:border-accent hover:shadow-[0_0_30px_rgba(212,255,63,0.15)]">
                <div className="flex items-center justify-between border-b border-border/40 pb-4 font-mono text-xs text-cyan-400">
                  <span className="flex items-center gap-2">
                    <Icon size={16} className="text-accent animate-pulse" />
                    METRIC_0{i + 1}
                  </span>
                  <span className="text-[10px] text-muted">LIVE_VERIFIED</span>
                </div>

                <p className="mt-6 text-6xl font-extrabold tracking-tighter text-accent md:text-7xl drop-shadow-[0_0_15px_rgba(212,255,63,0.3)]">
                  <Counter value={item.value} suffix={item.suffix} />
                </p>

                <p className="mt-4 font-mono text-sm text-foreground/80 leading-relaxed">{item.label}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
