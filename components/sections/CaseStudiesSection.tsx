"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";

const caseStudies = [
  {
    title: "FinSage Wealth",
    industry: "WealthTech",
    impact: "4.2x organic leads in 6 months",
    description:
      "Designed and engineered a secure Python/Django advisory portal with React dashboards, biometric login and portfolio automation.",
    video: "https://storage.googleapis.com/coverr-main/mp4/Connected_World.mp4",
    href: "#"
  },
  {
    title: "AyurVerse",
    industry: "D2C Ayurveda",
    impact: "73% repeat purchasers",
    description:
      "Headless commerce on Next.js with regional storefronts, vernacular content, marketing automation and WhatsApp commerce flows.",
    video: "https://storage.googleapis.com/coverr-main/mp4/Industrial_Drone.mp4",
    href: "#"
  },
  {
    title: "EduSprint",
    industry: "EdTech",
    impact: "40% faster course deployment",
    description:
      "Modular MERN LMS powering immersive video classrooms, AI proctoring, analytics dashboards and India-wide CDN hosting.",
    video: "https://storage.googleapis.com/coverr-main/mp4/Futuristic_Cube.mp4",
    href: "#"
  }
];

export default function CaseStudiesSection() {
  return (
    <AnimatedSection id="case-studies" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-brand-secondary">Case Studies</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            Results that <span className="gradient-text">compound growth</span>
          </h2>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-white/70 transition hover:text-brand-secondary"
        >
          Request the full playbook
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {caseStudies.map((study, index) => (
          <motion.a
            key={study.title}
            href={study.href}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative h-56 overflow-hidden">
              <video
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              >
                <source src={study.video} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent" />
            </div>
            <div className="space-y-4 px-6 py-8">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/50">
                <span>{study.industry}</span>
                <span>{study.impact}</span>
              </div>
              <h3 className="text-2xl font-semibold text-white">{study.title}</h3>
              <p className="text-sm text-white/70">{study.description}</p>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-brand-secondary">
                View narrative
                <motion.span
                  initial={{ x: -6 }}
                  whileHover={{ x: 6 }}
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.8 }}
                >
                  →
                </motion.span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </AnimatedSection>
  );
}
