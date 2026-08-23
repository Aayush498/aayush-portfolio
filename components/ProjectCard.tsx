"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { soundFx } from "@/lib/sound";
import { ExternalLink, Terminal, Cpu } from "lucide-react";

type Project = {
  title: string;
  subtitle: string;
  tech: string[];
  description: string;
};

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => soundFx.playHover()}
      onMouseLeave={resetTilt}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-cyan-500/20 bg-surface/80 p-8 backdrop-blur-md transition-all duration-300 hover:border-accent hover:shadow-[0_0_40px_rgba(212,255,63,0.15)]"
      data-cursor-pointer
    >
      {/* Top HUD Row */}
      <div>
        <div className="flex items-center justify-between font-mono text-xs text-cyan-400/80">
          <div className="flex items-center gap-1.5">
            <Cpu size={14} className="text-accent" />
            <span className="tracking-widest uppercase">SYS_PRJ_0{index + 1}</span>
          </div>
          <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] text-cyan-300">
            ACTIVE
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-bold text-foreground transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-accent font-medium tracking-wide">{project.subtitle}</p>

        <p className="mt-4 leading-relaxed text-muted text-sm">{project.description}</p>
      </div>

      {/* Tech Tags & Footer */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded border border-cyan-500/20 bg-black/40 px-2.5 py-1 font-mono text-[11px] text-cyan-300 transition-colors group-hover:border-accent/40 group-hover:text-foreground"
            >
              #{t}
            </span>
          ))}
        </div>

        <div className="pt-2 border-t border-border/40 flex items-center justify-between font-mono text-xs text-muted">
          <span className="flex items-center gap-1 text-[10px] text-cyan-400">
            <Terminal size={12} /> READ_SPECS
          </span>
          <ExternalLink size={14} className="text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}
