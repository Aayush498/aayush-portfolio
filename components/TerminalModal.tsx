"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Terminal as TerminalIcon, CornerDownLeft } from "lucide-react";
import { profile, skillGroups, experience, projects } from "@/lib/data";
import { soundFx } from "@/lib/sound";

type HistoryItem = {
  command: string;
  output: React.ReactNode;
};

export default function TerminalModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "init",
      output: (
        <div className="space-y-1 text-cyan-400">
          <p>⚡ AAYUSH_OS [Version 2025.4.0-HYPERLINK]</p>
          <p>Connected to Data Pipeline Subsystem (ZS Associates & Beyond)</p>
          <p className="text-muted">
            Type <span className="text-accent font-bold">&quot;help&quot;</span> to display available cyber commands.
          </p>
        </div>
      ),
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdIndex, setCmdIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    soundFx.playTerminalKey();
    if (e.key === "Enter") {
      executeCommand(input.trim());
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = cmdIndex + 1 < cmdHistory.length ? cmdIndex + 1 : cmdIndex;
        setCmdIndex(nextIdx);
        setInput(cmdHistory[cmdHistory.length - 1 - nextIdx] || "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdIndex > 0) {
        const nextIdx = cmdIndex - 1;
        setCmdIndex(nextIdx);
        setInput(cmdHistory[cmdHistory.length - 1 - nextIdx] || "");
      } else if (cmdIndex === 0) {
        setCmdIndex(-1);
        setInput("");
      }
    }
  };

  const executeCommand = (cmdStr: string) => {
    const cmd = cmdStr.toLowerCase();
    let output: React.ReactNode = null;

    if (cmdStr) {
      setCmdHistory((prev) => [...prev, cmdStr]);
      setCmdIndex(-1);
    }

    switch (cmd) {
      case "help":
        output = (
          <div className="grid grid-cols-[120px_1fr] gap-y-1.5 text-xs">
            <span className="text-accent font-bold">help</span>
            <span className="text-muted">Display list of cyber commands</span>

            <span className="text-accent font-bold">whoami / bio</span>
            <span className="text-muted">Candidate bio summary</span>

            <span className="text-accent font-bold">skills</span>
            <span className="text-muted">Show tech stack & expertise matrix</span>

            <span className="text-accent font-bold">projects</span>
            <span className="text-muted">List top engineering projects</span>

            <span className="text-accent font-bold">exp</span>
            <span className="text-muted">View work experience timeline</span>

            <span className="text-accent font-bold">contact</span>
            <span className="text-muted">Display connection links & email</span>

            <span className="text-accent font-bold">matrix</span>
            <span className="text-muted">Trigger holographic data stream</span>

            <span className="text-accent font-bold">sudo hire</span>
            <span className="text-muted">Execute fast-track hire sequence</span>

            <span className="text-accent font-bold">clear</span>
            <span className="text-muted">Clear terminal screen</span>
          </div>
        );
        break;

      case "whoami":
      case "bio":
        output = (
          <div className="space-y-2">
            <p className="text-accent font-bold">{profile.name} — {profile.role}</p>
            <p className="text-muted leading-relaxed">{profile.tagline}</p>
            <p className="text-cyan-400">📍 Location: {profile.location}</p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-3 text-xs">
            {skillGroups.map((group) => (
              <div key={group.label} className="border-l-2 border-accent pl-3">
                <p className="text-accent font-bold uppercase tracking-wider">{group.label}</p>
                <p className="text-foreground mt-0.5">{group.skills.join(" • ")}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-3">
            {projects.map((p, i) => (
              <div key={p.title} className="rounded border border-border/60 bg-surface/50 p-2 text-xs">
                <p className="font-bold text-cyan-400">[0{i + 1}] {p.title} — <span className="text-muted font-normal">{p.subtitle}</span></p>
                <p className="text-muted mt-1">{p.description}</p>
                <p className="text-accent mt-1">Tech: {p.tech.join(", ")}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "exp":
      case "experience":
        output = (
          <div className="space-y-3 text-xs">
            {experience.map((exp) => (
              <div key={exp.company} className="border-l-2 border-cyan-400 pl-3">
                <p className="font-bold text-cyan-400">{exp.company} — <span className="text-accent">{exp.role}</span> ({exp.period})</p>
                <p className="text-muted mt-1">{exp.bullets[0]}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="space-y-1 text-xs">
            <p className="text-accent">✉️ Email: <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a></p>
            <p className="text-cyan-400">🔗 LinkedIn: <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline">{profile.linkedin}</a></p>
            <p className="text-muted">💻 LeetCode: <a href={profile.leetcode} target="_blank" rel="noreferrer" className="underline">{profile.leetcode}</a></p>
          </div>
        );
        break;

      case "matrix":
        soundFx.playWarp();
        output = (
          <div className="font-mono text-xs text-green-400 overflow-hidden space-y-0.5 animate-pulse">
            <p>01000001 01000001 01011001 01010101 01010011 01001000 [DATA_STREAM_ACTIVE]</p>
            <p>11001010 10101100 00110101 11010101 10010100 11011010 [PYSPARK_CLUSTER_CONNECTED]</p>
            <p>00110100 11011000 00011111 01010101 11100101 01010001 [AWS_S3_4.8B_RECORDS_INDEXED]</p>
            <p className="text-accent">🟢 HOLOGRAPHIC PIPELINE STREAM STABLE // SYSTEM READY</p>
          </div>
        );
        break;

      case "sudo hire":
      case "hire":
        soundFx.playWarp();
        output = (
          <div className="rounded border border-accent bg-accent/10 p-4 text-accent text-xs space-y-2">
            <p className="font-bold text-sm">🎉 FAST-TRACK RECRUITMENT PROTOCOL UNLOCKED!</p>
            <p>Offer pipeline initiated. Aayush Jha is ready to engineer robust backend & big data systems for your team.</p>
            <p className="text-foreground">Direct Dispatch: <a href={`mailto:${profile.email}`} className="underline text-accent">{profile.email}</a></p>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        return;

      case "":
        output = null;
        break;

      default:
        output = (
          <p className="text-red-400 text-xs">
            Command not recognized: &quot;{cmdStr}&quot;. Type <span className="text-accent font-bold">&quot;help&quot;</span> for valid commands.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: cmdStr, output }]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="cyber-glass relative w-full max-w-2xl rounded-2xl border border-cyan-500/30 bg-[#070b14] shadow-[0_0_50px_rgba(0,240,255,0.2)] overflow-hidden font-mono"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-cyan-500/20 bg-surface/80 px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-cyan-400">
                <TerminalIcon size={14} />
                <span className="font-bold tracking-wider uppercase">AAYUSH_CLI_v2025.4</span>
                <span className="h-2 w-2 rounded-full bg-accent animate-ping" />
              </div>
              <button
                onClick={onClose}
                className="rounded p-1 text-muted transition-colors hover:bg-surface-hover hover:text-accent"
                data-cursor-pointer
              >
                <X size={16} />
              </button>
            </div>

            {/* Terminal Body */}
            <div
              className="h-[360px] overflow-y-auto p-4 text-sm leading-relaxed space-y-4"
              onClick={() => inputRef.current?.focus()}
            >
              {history.map((item, index) => (
                <div key={index} className="space-y-1.5">
                  {item.command && (
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <span className="text-accent font-bold">aayush@system:~$</span>
                      <span className="text-foreground">{item.command}</span>
                    </div>
                  )}
                  {item.output}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Terminal Input */}
            <div className="flex items-center gap-2 border-t border-cyan-500/20 bg-surface/50 px-4 py-3 text-xs">
              <span className="text-accent font-bold">aayush@system:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type command ('help' for options)..."
                className="flex-1 bg-transparent text-foreground placeholder-muted outline-none"
              />
              <CornerDownLeft size={14} className="text-muted" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
