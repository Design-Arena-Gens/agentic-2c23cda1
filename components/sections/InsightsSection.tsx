"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";

const insights = [
  {
    title: "Building SEO-Ready Next.js experiences for India",
    date: "Aug 2024",
    readTime: "8 min read",
    summary:
      "A blueprint for crafting blazing-fast, schema-rich web experiences that rank across India&apos;s diverse linguistic markets.",
    href: "#"
  },
  {
    title: "Choosing between Django and MERN for marketplace builds",
    date: "Jul 2024",
    readTime: "6 min read",
    summary:
      "Decision frameworks, architecture tips and deployment checklists for commerce founders eyeing rapid growth.",
    href: "#"
  },
  {
    title: "Motion design patterns that amplify conversions",
    date: "Jun 2024",
    readTime: "7 min read",
    summary:
      "Leverage micro-interactions, 3D parallax and story-driven animations to maximise engagement on every scroll.",
    href: "#"
  }
];

export default function InsightsSection() {
  return (
    <AnimatedSection id="insights" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-16 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-brand-secondary">Insights & SEO resources</p>
        <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
          Stay ahead with <span className="gradient-text">India-first digital tactics</span>
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {insights.map((insight, index) => (
          <motion.a
            key={insight.title}
            href={insight.href}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 bg-prism opacity-0 transition-opacity duration-700 group-hover:opacity-60" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4" /> {insight.date}
                </span>
                <span>{insight.readTime}</span>
              </div>
              <h3 className="text-2xl font-semibold text-white">{insight.title}</h3>
              <p className="text-sm text-white/70">{insight.summary}</p>
            </div>
            <div className="relative mt-auto pt-6 text-xs uppercase tracking-[0.35em] text-brand-secondary">
              Continue reading →
            </div>
          </motion.a>
        ))}
      </div>
    </AnimatedSection>
  );
}
