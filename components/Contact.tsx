"use client";

import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import { useContactModal } from "@/lib/contact-modal-context";

export default function Contact() {
  const year = new Date().getFullYear();
  const { open: openContactModal } = useContactModal();

  return (
    <section id="contact" className="py-28 px-6 md:px-16">
      <Reveal>
        <span className="font-mono text-sm uppercase tracking-[0.3em] text-accent">
          05 / Contact
        </span>
      </Reveal>

      <Reveal delay={0.1}>
        <a
          href={`mailto:${profile.email}`}
          data-cursor-pointer
          className="mt-8 block break-all text-[10vw] font-bold leading-[0.95] tracking-tighter transition-colors hover:text-accent md:text-[6vw]"
        >
          {profile.email}
        </a>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 font-mono text-sm uppercase tracking-widest text-muted">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent" data-cursor-pointer>
            LinkedIn ↗
          </a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer" className="hover:text-accent" data-cursor-pointer>
            LeetCode ↗
          </a>
          <button
            onClick={openContactModal}
            className="rounded-full border border-accent/40 px-4 py-2 normal-case tracking-normal text-accent transition-colors hover:bg-accent hover:text-black"
            data-cursor-pointer
          >
            ✨ Scan to WhatsApp
          </button>
        </div>
      </Reveal>

      <div className="mt-24 flex flex-col justify-between gap-4 border-t border-border pt-8 font-mono text-xs uppercase tracking-widest text-muted md:flex-row">
        <span>
          © {year} {profile.name}
        </span>
        <span>Built with Next.js, Three.js & Framer Motion</span>
      </div>
    </section>
  );
}
