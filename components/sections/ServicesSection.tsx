"use client";

import { Code2, Globe, Layout, LineChart, MonitorSmartphone, ShieldCheck } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";
import GlowCard from "@/components/ui/GlowCard";

const services = [
  {
    title: "Full-Stack Engineering",
    description:
      "Python, Django, Node.js and React experts building enterprise-grade platforms, microservices, APIs and PWAs that scale across India.",
    icon: <Code2 className="h-7 w-7" />,
    cta: "Explore architecture →"
  },
  {
    title: "MERN Commerce & SaaS",
    description:
      "Launch subscription, marketplace or D2C products with conversion-optimised MERN stacks, Next.js storefronts and native integrations.",
    icon: <MonitorSmartphone className="h-7 w-7" />,
    cta: "View launch kits →"
  },
  {
    title: "UX/UI Design to Code",
    description:
      "Immersive interfaces shaped by strategy workshops, motion design and accessibility-first systems delivered with pixel-perfect execution.",
    icon: <Layout className="h-7 w-7" />,
    cta: "Check design sprints →"
  },
  {
    title: "SEO & Growth Marketing",
    description:
      "Pan-India SEO, multilingual content ops, technical audits and marketing automation that boost visibility on Google and marketplaces.",
    icon: <LineChart className="h-7 w-7" />,
    cta: "Unlock growth →"
  },
  {
    title: "Cloud Hosting & DevOps",
    description:
      "Managed AWS, Azure, GCP deployments with autoscaling, CI/CD, 24/7 monitoring and performance optimisation tuned for Indian traffic.",
    icon: <Globe className="h-7 w-7" />,
    cta: "Review playbooks →"
  },
  {
    title: "Security & Compliance",
    description:
      "Security audits, OWASP testing, data privacy compliance and disaster recovery frameworks that safeguard digital trust end-to-end.",
    icon: <ShieldCheck className="h-7 w-7" />,
    cta: "Strengthen security →"
  }
];

export default function ServicesSection() {
  return (
    <AnimatedSection id="services" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.4em] text-brand-secondary">Services</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            Engineering squads orchestrating <span className="gradient-text">A-Z website journeys</span> for ambitious Indian brands.
          </h2>
          <p className="text-base text-white/70 md:text-lg">
            We layer strategy, design, development and optimisation under one roof. Each engagement blends modular processes, rapid
            experimentation and transparent delivery to accelerate outcomes without compromising quality.
          </p>
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-xs uppercase tracking-[0.35em] text-white/60">
            30+ domain specialists • ISO 27001 aligned workflows • Dedicated success managers
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <GlowCard key={service.title} index={index} {...service} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
