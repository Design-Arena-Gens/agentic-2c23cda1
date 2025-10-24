"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type GlowCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  index?: number;
  className?: string;
  cta?: string;
};

export default function GlowCard({ title, description, icon, className, index = 0, cta }: GlowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ delay: 0.08 * index, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -16, scale: 1.01 }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500",
        "before:absolute before:inset-0 before:-translate-y-full before:bg-gradient-to-b before:from-white/40 before:to-transparent before:opacity-0 before:transition-all before:duration-700 before:content-['']",
        "hover:shadow-glow hover:before:translate-y-0 hover:before:opacity-80",
        className
      )}
    >
      <div className="absolute -inset-x-20 -top-24 h-40 rounded-full bg-gradient-to-r from-brand-primary/20 via-brand-secondary/20 to-brand-accent/20 blur-3xl transition-opacity duration-700 group-hover:opacity-80" />
      <div className="relative z-10 space-y-6">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-brand-secondary shadow-lg shadow-brand-primary/30">
          {icon}
        </div>
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-white md:text-3xl">{title}</h3>
          <p className="text-base text-white/70 md:text-lg">{description}</p>
        </div>
        {cta ? (
          <div className="inline-flex items-center gap-2 text-sm font-medium text-brand-secondary transition-all duration-300 group-hover:tracking-widest">
            <span>{cta}</span>
            <motion.span
              initial={{ x: -4 }}
              whileHover={{ x: 4 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.6 }}
            >
              →
            </motion.span>
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
