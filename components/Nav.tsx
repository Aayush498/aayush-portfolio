"use client";

import { motion, useScroll } from "framer-motion";
import { profile } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const { open: openContactModal } = useContactModal();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-[2px] origin-left bg-accent"
      />
      <nav className="flex items-center justify-between border-b border-border bg-background/70 px-6 py-4 backdrop-blur-md md:px-16">
        <a href="#home" className="font-mono text-sm font-semibold tracking-tight" data-cursor-pointer>
          {profile.name}
        </a>
        <ul className="hidden gap-8 font-mono text-sm text-muted md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-accent"
                data-cursor-pointer
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={openContactModal}
          className="font-mono text-sm text-muted transition-colors hover:text-accent"
          data-cursor-pointer
        >
          Say hi ↗
        </button>
      </nav>
    </header>
  );
}
