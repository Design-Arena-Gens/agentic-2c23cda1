"use client";

import { motion } from "framer-motion";
import { Compass, Cpu, Rocket, Users } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";

const steps = [
  {
    icon: <Compass className="h-6 w-6" />,
    title: "Discover & Strategise",
    description:
      "Immersive workshops, competitor benchmarking and analytics deep dives to outline user journeys and market positioning tailored for India.",
    stats: "2-week product roadmapping"
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Design with Motion",
    description:
      "Design sprints, design systems, micro-interactions and prototyping to create immersive brand-led visuals and narratives.",
    stats: "200+ prototype iterations"
  },
  {
    icon: <Cpu className="h-6 w-6" />,
    title: "Engineering & Integrations",
    description:
      "Agile pods build full-stack features, stitch APIs, set up DevOps and automate deployments with zero-downtime releases.",
    stats: "CI/CD + performance audits"
  },
  {
    icon: <Rocket className="h-6 w-6" />,
    title: "Launch & Growth",
    description:
      "SEO, CRO, marketing automation, heatmaps and data insights power continuous optimisation, experiments and scaling.",
    stats: "Avg 37% conversion uplift"
  }
];

export default function ProcessSection() {
  return (
    <AnimatedSection id="process" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-16 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-brand-secondary">Process</p>
        <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
          A transparent playbook from <span className="gradient-text">idea to scale</span>
        </h2>
      </div>

      <div className="relative grid gap-12 lg:grid-cols-2">
        <div className="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/20 to-transparent lg:block" />
        <div className="space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
              className="group relative grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl lg:grid-cols-[auto_1fr]"
            >
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-secondary/30 bg-brand-secondary/20 text-brand-secondary">
                {step.icon}
                <div className="absolute inset-0 rounded-2xl bg-brand-secondary/20 blur-xl opacity-60" />
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-white/40">Phase {index + 1}</p>
                  <h3 className="text-2xl font-semibold text-white">{step.title}</h3>
                </div>
                <p className="text-base text-white/70">{step.description}</p>
                <p className="text-sm uppercase tracking-[0.35em] text-brand-secondary">{step.stats}</p>
              </div>
              <div className="absolute -left-10 top-1/2 hidden h-20 w-20 -translate-y-1/2 rounded-full border border-white/20 bg-white/5 blur-2xl transition-opacity duration-700 group-hover:opacity-100 lg:block" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl"
        >
          <video
            className="video-mask h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Digital process animation"
          >
            <source src="https://storage.googleapis.com/coverr-main/mp4/A_Simple_Loop.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#050510]/60 via-[#050510]/40 to-[#050510]/90" />
          <div className="absolute inset-0 p-10 text-white">
            <div className="max-w-md space-y-5">
              <span className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/60">
                Motion-first Journey Mapping
              </span>
              <h3 className="text-3xl font-semibold">Immersive visual storytelling for every sprint milestone.</h3>
              <p className="text-base text-white/80">
                Weekly motion decks, stakeholder demo videos and KPI dashboards ensure collaboration stays fluid and data-driven.
              </p>
              <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-white/60">
                <span className="rounded-full bg-white/10 px-4 py-2">Journeys</span>
                <span className="rounded-full bg-white/10 px-4 py-2">Design QA</span>
                <span className="rounded-full bg-white/10 px-4 py-2">Performance Labs</span>
                <span className="rounded-full bg-white/10 px-4 py-2">Growth Retro</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
