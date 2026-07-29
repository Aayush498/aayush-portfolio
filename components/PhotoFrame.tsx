"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function PhotoFrame() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="group relative aspect-[4/5] w-full max-w-sm cursor-pointer"
      data-cursor-pointer
    >
      <div className="absolute -inset-3 -z-10 rounded-3xl border border-border transition-colors duration-500 group-hover:border-accent group-active:border-accent" />

      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border bg-surface transition-shadow duration-500 group-hover:shadow-[0_0_70px_-15px_rgba(212,255,63,0.5)]">
        <Image
          src="/images/aayush.jpg"
          alt="Aayush Jha"
          fill
          sizes="(min-width: 768px) 384px, 90vw"
          priority
          className="object-cover grayscale contrast-125 brightness-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-110 group-active:scale-105 group-active:grayscale-0 group-active:brightness-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent mix-blend-multiply transition-opacity duration-500 group-hover:opacity-40 group-active:opacity-40" />

        {/* shine sweep */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-y-0 -left-2/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[calc(300%)] group-active:translate-x-[calc(300%)]" />
        </div>

        {/* hover hint */}
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-x-0 bottom-4 z-10 mx-auto w-fit rounded-full border border-accent/40 bg-background/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-0 group-active:opacity-0"
        >
          ✨ Hover for magic
        </motion.span>
      </div>

      {/* corner brackets */}
      <span className="absolute -left-1 -top-1 h-6 w-6 border-l-2 border-t-2 border-accent" />
      <span className="absolute -right-1 -top-1 h-6 w-6 border-r-2 border-t-2 border-accent" />
      <span className="absolute -bottom-1 -left-1 h-6 w-6 border-b-2 border-l-2 border-accent" />
      <span className="absolute -bottom-1 -right-1 h-6 w-6 border-b-2 border-r-2 border-accent" />

    </motion.div>
  );
}
