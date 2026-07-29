"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useContactModal } from "@/lib/contact-modal-context";
import { profile } from "@/lib/data";

export default function ContactModal() {
  const { isOpen, close } = useContactModal();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background/80 p-6 backdrop-blur-md"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl border border-border bg-surface p-8 text-center shadow-[0_0_80px_-10px_rgba(212,255,63,0.35)]"
          >
            <button
              onClick={close}
              aria-label="Close"
              data-cursor-pointer
              className="absolute right-4 top-4 rounded-full border border-border p-2 text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <X size={16} />
            </button>

            <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              Scan to Connect
            </span>

            <div className="relative mx-auto mt-6 aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/whatsapp-qr.jpg"
                alt="WhatsApp QR code for Aayush Jha"
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>

            <p className="mt-6 text-sm text-muted">
              Scan with your phone&apos;s camera to message me directly on WhatsApp.
            </p>
            <p className="mt-2 font-mono text-xs text-muted">
              Prefer email?{" "}
              <a
                href={`mailto:${profile.email}`}
                className="text-accent hover:underline"
                data-cursor-pointer
              >
                {profile.email}
              </a>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="pointer-events-none absolute bottom-8 font-mono text-xs uppercase tracking-widest text-muted"
          >
            Click anywhere to exit
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
