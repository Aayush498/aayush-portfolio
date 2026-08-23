"use client";

import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { profile } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";
import { soundFx } from "@/lib/sound";
import TerminalModal from "./TerminalModal";
import { Terminal, Volume2, VolumeX } from "lucide-react";

const links = [
  { href: "#about", label: "// About" },
  { href: "#experience", label: "// Experience" },
  { href: "#projects", label: "// Projects" },
  { href: "#contact", label: "// Contact" },
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const { open: openContactModal } = useContactModal();
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        soundFx.playWarp();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleToggleSound = () => {
    const newState = soundFx.toggleSound();
    setSoundEnabled(newState);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-[2px] origin-left bg-gradient-to-r from-accent via-accent-cyan to-accent"
        />
        <nav className="flex items-center justify-between border-b border-cyan-500/15 bg-[#06070a]/80 px-4 py-3 backdrop-blur-xl md:px-12 font-mono text-xs">
          {/* Logo + Live Status */}
          <div className="flex items-center gap-4">
            <a
              href="#home"
              onClick={() => soundFx.playClick()}
              onMouseEnter={() => soundFx.playHover()}
              className="font-bold tracking-tight text-foreground transition-colors hover:text-accent flex items-center gap-2"
              data-cursor-pointer
            >
              <span className="text-accent">&gt;</span> {profile.name}
            </a>

            <span className="hidden items-center gap-2 rounded-full border border-cyan-500/20 bg-surface px-3 py-1 text-[11px] text-cyan-400 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
              <span>SYSTEM: PIPELINES_ACTIVE</span>
            </span>
          </div>

          {/* Navigation Links */}
          <ul className="hidden gap-6 text-muted md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => soundFx.playClick()}
                  onMouseEnter={() => soundFx.playHover()}
                  className="transition-colors hover:text-accent-cyan"
                  data-cursor-pointer
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions: Sound, CLI, Contact */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleToggleSound}
              className={`flex items-center gap-1.5 rounded border px-2.5 py-1 transition-colors ${
                soundEnabled
                  ? "border-accent text-accent bg-accent/10"
                  : "border-border text-muted hover:border-accent/40 hover:text-foreground"
              }`}
              title="Toggle Audio Feedback"
              data-cursor-pointer
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span className="hidden sm:inline">{soundEnabled ? "SFX: ON" : "SFX: OFF"}</span>
            </button>

            <button
              onClick={() => {
                soundFx.playWarp();
                setTerminalOpen(true);
              }}
              className="flex items-center gap-1.5 rounded border border-cyan-500/40 bg-surface px-3 py-1 text-cyan-400 transition-all hover:bg-cyan-500/10 hover:border-cyan-400 glow-cyan"
              data-cursor-pointer
            >
              <Terminal size={13} />
              <span>[CLI]</span>
              <kbd className="hidden rounded bg-border/60 px-1 text-[10px] text-muted sm:inline">⌘K</kbd>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                openContactModal();
              }}
              onMouseEnter={() => soundFx.playHover()}
              className="rounded bg-accent/90 px-3 py-1 font-semibold text-black transition-transform hover:scale-105 hover:bg-accent"
              data-cursor-pointer
            >
              Connect ↗
            </button>
          </div>
        </nav>
      </header>

      <TerminalModal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
}
