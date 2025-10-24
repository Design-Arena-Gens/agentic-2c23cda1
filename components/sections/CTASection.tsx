"use client";

import { motion } from "framer-motion";
import { ArrowRightCircle } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";

export default function CTASection() {
  return (
    <AnimatedSection id="cta" className="relative mx-auto max-w-6xl overflow-hidden px-6 py-24">
      <div className="relative rounded-[40px] border border-white/15 bg-gradient-to-br from-brand-primary/20 via-brand-secondary/20 to-brand-accent/20 p-16 shadow-glow backdrop-blur-2xl">
        <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-52 w-52 rounded-full bg-black/10" />
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative space-y-8 text-center"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-white/70">Let&apos;s architect your digital future</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            Partner with Divinoft Developers to <span className="gradient-text">accelerate growth</span> across India.
          </h2>
          <p className="mx-auto max-w-2xl text-base text-white/80 md:text-lg">
            We embed with your teams, plug in specialised pods, and deliver launch-ready products with ROI-focused execution. Tell us
            where you want to lead—our strategists will craft the blueprint in 48 hours.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-white"
            >
              Book a strategy workshop <ArrowRightCircle className="h-5 w-5" />
            </a>
            <a
              href="mailto:hello@divinoft.com"
              className="inline-flex items-center gap-3 rounded-full border border-brand-secondary/60 bg-brand-secondary/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-white shadow-glow"
            >
              Email our consultants →
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
