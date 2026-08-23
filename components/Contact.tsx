"use client";

import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import { useContactModal } from "@/lib/contact-modal-context";
import { soundFx } from "@/lib/sound";
import { Code2, QrCode, Send, ShieldAlert, Globe } from "lucide-react";

export default function Contact() {
  const year = new Date().getFullYear();
  const { open: openContactModal } = useContactModal();

  return (
    <section id="contact" className="cyber-grid relative py-28 px-6 md:px-16 overflow-hidden">
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.3em] text-accent">
          <span>05 / Establish Connection & Transmission</span>
          <span className="h-[1px] flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
        </div>
      </Reveal>

      <div className="mt-12 rounded-3xl border border-cyan-500/30 bg-surface/90 p-8 md:p-12 backdrop-blur-xl relative overflow-hidden shadow-[0_0_80px_rgba(0,240,255,0.08)]">
        {/* Decorative corner borders */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent" />

        <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
          <ShieldAlert size={14} className="text-accent animate-pulse" />
          <span>STATUS: SECURE COMMUNICATION PORTAL OPEN</span>
        </div>

        <Reveal delay={0.1}>
          <a
            href={`mailto:${profile.email}`}
            onMouseEnter={() => soundFx.playHover()}
            data-cursor-pointer
            className="mt-6 block break-all text-[8vw] font-black leading-[0.95] tracking-tighter transition-all hover:text-accent hover:drop-shadow-[0_0_35px_rgba(212,255,63,0.5)] md:text-[5vw]"
          >
            {profile.email}
          </a>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center gap-4 font-mono text-sm">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => soundFx.playHover()}
              className="flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-black/50 px-5 py-3 text-foreground transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_20px_rgba(212,255,63,0.2)]"
              data-cursor-pointer
            >
              <Globe size={16} className="text-cyan-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={profile.leetcode}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => soundFx.playHover()}
              className="flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-black/50 px-5 py-3 text-foreground transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_20px_rgba(212,255,63,0.2)]"
              data-cursor-pointer
            >
              <Code2 size={16} className="text-cyan-400" />
              <span>LeetCode</span>
            </a>

            <button
              onClick={() => {
                soundFx.playClick();
                openContactModal();
              }}
              onMouseEnter={() => soundFx.playHover()}
              className="flex items-center gap-2 rounded-xl border border-accent bg-accent/10 px-5 py-3 font-semibold text-accent transition-all hover:bg-accent hover:text-black hover:shadow-[0_0_25px_rgba(212,255,63,0.4)]"
              data-cursor-pointer
            >
              <QrCode size={16} />
              <span>WhatsApp QR Transmission</span>
            </button>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-cyan-500/20 pt-8 font-mono text-xs text-muted md:flex-row">
          <span className="flex items-center gap-2">
            <Send size={12} className="text-accent" />
            © {year} {profile.name} // ALL DATA PIPELINES OPERATIONAL
          </span>
          <span className="text-cyan-400/80">
            ENGINEERED WITH NEXT.JS 16, THREE.JS, TAILWIND V4 & SHADCN/UI
          </span>
        </div>
      </div>
    </section>
  );
}
