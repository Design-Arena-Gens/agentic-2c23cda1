"use client";

import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, PlayCircle, Sparkles } from "lucide-react";

const videoSrc = "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4";

const highlightPoints = [
  "Python & Django Platforms",
  "MERN Commerce & SaaS",
  "SEO & Growth Playbooks",
  "Scalable Cloud Hosting"
];

export default function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <video
          className="h-full w-full object-cover opacity-80"
          aria-label="Futuristic technology animation"
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050510]/70 via-[#050510]/60 to-[#050510]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-20 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.38em] text-white/70">
              <Sparkles className="h-4 w-4 text-brand-secondary" />
              End-to-End Web Innovation Studio
            </div>
            <h1 className="text-4xl font-semibold leading-[1.1] text-white md:text-6xl">
              <span className="gradient-text">Divinoft Developers</span> crafts iconic digital products for fast-scaling brands in India.
            </h1>
            <p className="max-w-2xl text-lg text-white/70 md:text-xl">
              From design sprints to full-stack engineering and SEO growth, our Salem-based experts architect high-performing
              experiences that convert, delight, and scale nationwide.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-brand-secondary/60 bg-brand-secondary/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-white shadow-glow"
              >
                Launch Your Project
                <ArrowRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="#case-studies"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-white/80"
              >
                <PlayCircle className="h-5 w-5" /> View Launch Reels
              </motion.a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlightPoints.map((item) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  className="glass-panel relative flex items-center gap-3 rounded-2xl px-4 py-3"
                >
                  <BadgeCheck className="h-5 w-5 text-brand-secondary" />
                  <span className="text-sm text-white/80">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-2xl"
          >
            <div className="absolute -left-24 -top-32 h-48 w-48 rounded-full bg-brand-secondary/40 blur-3xl" />
            <div className="relative space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">Why India&apos;s founders partner with us</p>
              <div className="space-y-4 text-sm text-white/70">
                <p>
                  • Dedicated pods for FinTech, HealthTech, D2C and education verticals.
                  <br />• 40+ engineers specialised in Python, Django REST, Next.js, React Native and DevOps.
                </p>
                <p>
                  • Rapid 8-week launch blueprints with CRO, SEO and analytics wired in.
                  <br />• ISO-aligned delivery, 24/7 support hubs across IST & global timezones.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Across India</p>
                <div className="mt-3 grid grid-cols-2 gap-3 text-white">
                  <div>
                    <p className="text-3xl font-semibold">120+</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">Digital Products</p>
                  </div>
                  <div>
                    <p className="text-3xl font-semibold">98%</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">Client Retention</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
