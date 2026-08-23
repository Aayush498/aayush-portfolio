"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { ArrowDown, Cpu, Activity, ShieldCheck } from "lucide-react";
import HeroPhoto from "./HeroPhoto";
import { useContactModal } from "@/lib/contact-modal-context";
import { soundFx } from "@/lib/sound";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

export default function Hero() {
  const { open: openContactModal } = useContactModal();

  return (
    <section
      id="home"
      className="cyber-grid relative flex min-h-screen flex-col justify-center overflow-hidden border-b border-cyan-500/15 px-6 py-32 md:px-16"
    >
      <div className="absolute inset-0 -z-0 opacity-90">
        <Scene3D blobOffsetX={1.9} />
      </div>

      {/* Cyber Background Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />

      <div className="relative z-10 grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div className="pointer-events-none">
          {/* Sci-Fi Diagnostic Telemetry Readout */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="pointer-events-auto mb-6 flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-wider text-muted"
          >
            <span className="flex items-center gap-1.5 rounded border border-cyan-500/30 bg-surface/80 px-2.5 py-1 text-cyan-400 backdrop-blur-md">
              <Activity size={12} className="animate-pulse" />
              <span>4.8B+ ROWS PROCESSED</span>
            </span>
            <span className="flex items-center gap-1.5 rounded border border-accent/30 bg-surface/80 px-2.5 py-1 text-accent backdrop-blur-md">
              <Cpu size={12} />
              <span>ZS ASSOCIATES // PLATFORM SERVICES</span>
            </span>
            <span className="hidden items-center gap-1.5 rounded border border-border bg-surface/80 px-2.5 py-1 text-muted backdrop-blur-md sm:flex">
              <ShieldCheck size={12} className="text-emerald-400" />
              <span>DELHI [28.61° N, 77.20° E]</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-accent font-semibold"
          >
            // {profile.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[15vw] font-bold leading-[0.9] tracking-tighter sm:text-[12vw] md:text-[6.5vw]"
          >
            <span className="text-foreground">{profile.name.split(" ")[0]}</span>
            <br />
            <span className="text-outline-cyan glow-text-cyan">{profile.name.split(" ")[1]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 max-w-xl text-lg text-muted md:text-xl leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="pointer-events-auto mt-10 flex flex-wrap items-center gap-4 font-mono text-sm"
          >
            <a
              href="#projects"
              onClick={() => soundFx.playWarp()}
              onMouseEnter={() => soundFx.playHover()}
              className="cyber-cut rounded bg-accent px-6 py-3.5 font-bold text-black transition-all hover:scale-105 hover:bg-accent/90 glow-accent"
              data-cursor-pointer
            >
              🚀 VIEW PROJECTS
            </a>
            <button
              onClick={() => {
                soundFx.playClick();
                openContactModal();
              }}
              onMouseEnter={() => soundFx.playHover()}
              className="cyber-cut rounded border border-cyan-500/40 bg-surface/80 px-6 py-3.5 font-bold text-cyan-400 transition-all hover:border-cyan-400 hover:bg-cyan-500/10 glow-cyan"
              data-cursor-pointer
            >
              💬 GET IN TOUCH
            </button>
          </motion.div>
        </div>

        <HeroPhoto />
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-8 left-6 z-10 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted md:left-16"
      >
        <ArrowDown size={14} className="text-cyan-400" />
        <span className="text-cyan-400">SCROLL TO INITIALIZE</span>
      </motion.div>
    </section>
  );
}
