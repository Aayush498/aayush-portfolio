"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { ArrowDown } from "lucide-react";
import HeroPhoto from "./HeroPhoto";
import { useContactModal } from "@/lib/contact-modal-context";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

export default function Hero() {
  const { open: openContactModal } = useContactModal();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden border-b border-border px-6 py-32 md:px-16"
    >
      <div className="absolute inset-0 -z-0 opacity-90">
        <Scene3D blobOffsetX={1.9} />
      </div>

      <div className="relative z-10 grid items-center gap-16 md:grid-cols-[1.1fr_0.9fr]">
        <div className="pointer-events-none">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-accent"
          >
            {profile.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[15vw] font-bold leading-[0.9] tracking-tighter sm:text-[12vw] md:text-[6.5vw]"
          >
            {profile.name.split(" ")[0]}
            <br />
            <span className="text-outline">{profile.name.split(" ")[1]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 max-w-xl text-lg text-muted md:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="pointer-events-auto mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 font-mono text-sm font-medium text-black transition-transform hover:scale-105"
              data-cursor-pointer
            >
              View Projects
            </a>
            <button
              onClick={openContactModal}
              className="rounded-full border border-border px-6 py-3 font-mono text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              data-cursor-pointer
            >
              Get In Touch
            </button>
          </motion.div>
        </div>

        <HeroPhoto />
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-8 left-6 z-10 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted md:left-16"
      >
        <ArrowDown size={14} />
        Scroll
      </motion.div>
    </section>
  );
}
