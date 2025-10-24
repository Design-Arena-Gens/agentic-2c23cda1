"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Technologies", href: "#technologies" },
  { label: "Process", href: "#process" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 20);
    };
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-40", scrolled ? "bg-[#050510]/90 backdrop-blur-xl shadow-2xl shadow-black/40" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:py-6">
        <a href="#hero" className="group inline-flex items-center gap-3 text-white">
          <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/40 via-brand-secondary/40 to-brand-accent/40" />
            <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold tracking-widest text-white">
              DD
            </span>
          </div>
          <div>
            <span className="text-sm uppercase tracking-[0.35em] text-white/60">Divinoft</span>
            <p className="text-lg font-semibold uppercase tracking-[0.25em] text-white">Developers</p>
          </div>
        </a>

        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-2 text-sm backdrop-blur-xl lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 font-medium text-white/70 transition-all duration-500 hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#contact"
            className="rounded-full border border-brand-secondary/40 bg-brand-secondary/20 px-5 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-glow transition-all duration-500 hover:scale-105 hover:bg-brand-secondary/40"
          >
            Let&apos;s Talk
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 p-3 text-white/90 backdrop-blur-lg transition hover:bg-white/20 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden"
          >
            <motion.nav
              initial={{ y: -24 }}
              animate={{ y: 0 }}
              exit={{ y: -24 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mx-6 mb-6 rounded-3xl border border-white/10 bg-[#080818]/95 p-6 text-base font-medium backdrop-blur-2xl shadow-glow"
            >
              <div className="grid gap-4">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl bg-white/5 px-4 py-3 text-white/80 transition hover:bg-white/10 hover:text-white"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-4">
                <a
                  href="tel:+919876543210"
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-center text-white"
                >
                  +91 98765 43210
                </a>
                <a
                  href="mailto:hello@divinoft.com"
                  className="rounded-2xl border border-brand-secondary/60 bg-brand-secondary/30 px-4 py-3 text-center font-semibold uppercase tracking-[0.4em] text-white"
                >
                  Book a Discovery Call
                </a>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
