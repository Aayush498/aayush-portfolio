"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const badges = [
  { label: "Python", className: "-left-6 top-10 md:-left-10" },
  { label: "PySpark", className: "-right-4 top-4 md:-right-10" },
  { label: "AWS", className: "-left-4 bottom-24 md:-left-14" },
  { label: "Node.js", className: "-right-6 bottom-32 md:-right-16" },
  { label: "SQL", className: "-right-2 bottom-2 md:-right-8" },
];

export default function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 150 };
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
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="pointer-events-auto relative mx-auto w-full max-w-xs md:max-w-sm"
    >
      {/* ambient glow */}
      <div className="absolute inset-8 -z-10 rounded-full bg-accent/25 blur-3xl" />

      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="group relative aspect-[4/5] w-full cursor-pointer"
        data-cursor-pointer
      >
        <div className="absolute -inset-3 -z-10 rounded-[28px] border border-border transition-colors duration-500 group-hover:border-accent group-active:border-accent" />

        <div className="relative h-full w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_0_60px_-15px_rgba(212,255,63,0.35)] transition-shadow duration-500 group-hover:shadow-[0_0_90px_-10px_rgba(212,255,63,0.55)]">
          <Image
            src="/images/aayush.jpg"
            alt="Aayush Jha"
            fill
            sizes="(min-width: 768px) 384px, 320px"
            priority
            className="object-cover grayscale contrast-125 brightness-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-110 group-active:scale-105 group-active:grayscale-0 group-active:brightness-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent mix-blend-multiply transition-opacity duration-500 group-hover:opacity-40 group-active:opacity-40" />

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

        <span className="absolute -left-1 -top-1 h-6 w-6 border-l-2 border-t-2 border-accent" />
        <span className="absolute -right-1 -top-1 h-6 w-6 border-r-2 border-t-2 border-accent" />
        <span className="absolute -bottom-1 -left-1 h-6 w-6 border-b-2 border-l-2 border-accent" />
        <span className="absolute -bottom-1 -right-1 h-6 w-6 border-b-2 border-r-2 border-accent" />

        {badges.map((badge, i) => (
          <motion.span
            key={badge.label}
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
            className={`absolute z-10 hidden rounded-full border border-border bg-background/80 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-foreground backdrop-blur-sm md:block ${badge.className}`}
          >
            {badge.label}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}
