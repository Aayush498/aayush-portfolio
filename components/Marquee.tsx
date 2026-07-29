"use client";

import { motion } from "framer-motion";

export default function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-border py-4">
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap font-mono text-sm uppercase tracking-widest text-muted"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8">
            {item}
            <span className="text-accent">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
