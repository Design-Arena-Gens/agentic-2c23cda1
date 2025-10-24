"use client";

import { motion } from "framer-motion";

import AnimatedSection from "@/components/ui/AnimatedSection";

const testimonials = [
  {
    name: "Arjun Mehta",
    designation: "Founder, FinSage Wealth",
    quote:
      "Their sprint rituals and engineering rigour accelerated our product launch. Divinoft handled compliance, analytics and migrations effortlessly across markets.",
    location: "Mumbai, Maharashtra"
  },
  {
    name: "Sahana Krishnan",
    designation: "CTO, AyurVerse",
    quote:
      "We partnered for a full redesign and saw a 2x jump in conversions. The team orchestrated design systems, performance tuning and SEO in perfect sync.",
    location: "Bengaluru, Karnataka"
  },
  {
    name: "Rahul Bhattacharya",
    designation: "Product Head, EduSprint",
    quote:
      "Divinoft stood out for their deep MERN expertise and motion-led UX. They function like an in-house squad, proactively shipping growth experiments every sprint.",
    location: "Kolkata, West Bengal"
  }
];

export default function TestimonialsSection() {
  return (
    <AnimatedSection id="testimonials" className="relative mx-auto max-w-6xl overflow-hidden px-6 py-24">
      <div className="absolute -left-1/2 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-brand-primary/20 blur-3xl" />
      <div className="absolute -right-1/2 top-0 h-[520px] w-[520px] rounded-full bg-brand-secondary/20 blur-3xl" />

      <div className="relative space-y-12">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-brand-secondary">Testimonials</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
            Trusted by <span className="gradient-text">India&apos;s boldest teams</span>
          </h2>
        </div>

        <motion.div
          initial={{ x: "-50%" }}
          animate={{ x: "0%" }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 20, ease: "linear" }}
          className="relative flex gap-8"
        >
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <motion.div
              key={`${testimonial.name}-${index}`}
              className="group relative min-w-[320px] max-w-sm flex-1 overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-2xl"
              whileHover={{ y: -12 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative space-y-6 text-sm">
                <p className="text-white/80">“{testimonial.quote}”</p>
                <div>
                  <p className="text-base font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/50">{testimonial.designation}</p>
                  <p className="mt-2 text-xs text-white/40">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
