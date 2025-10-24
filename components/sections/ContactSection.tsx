"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Clock, MapPinned } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <AnimatedSection id="contact" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.4em] text-brand-secondary">Contact</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            Let&apos;s build <span className="gradient-text">something brilliant</span> together
          </h2>
          <p className="text-base text-white/70 md:text-lg">
            Share a few details about your vision, timelines and challenges. Our consultants respond within 24 hours with a discovery
            session and tailored solution roadmap.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="glass-panel rounded-2xl p-6 text-sm text-white/70">
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Headquarters</p>
              <p className="mt-3 text-white">Salem, Tamil Nadu</p>
              <p className="mt-2 text-white/50">Serving clients across India & global markets</p>
            </div>
            <div className="glass-panel rounded-2xl p-6 text-sm text-white/70">
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Response time</p>
              <p className="mt-3 text-white">Under 24 hours</p>
              <p className="mt-2 text-white/50">Strategy decks delivered in 48 hours</p>
            </div>
            <div className="glass-panel rounded-2xl p-6 text-sm text-white/70">
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Engagement models</p>
              <p className="mt-3 text-white">Pods & retainers</p>
              <p className="mt-2 text-white/50">Project-based, dedicated squads, fractional CTO</p>
            </div>
          </div>

          <div className="grid gap-5 text-sm text-white/70">
            <p className="flex items-center gap-3">
              <MapPinned className="h-5 w-5 text-brand-secondary" /> Tower Hub, Omalur Main Road, Salem, TN 636007
            </p>
            <p className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-brand-secondary" /> Monday - Saturday • 9 AM to 9 PM IST
            </p>
            <p className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-brand-secondary" /> Satellite studios in Chennai, Bengaluru, Delhi NCR
            </p>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative space-y-5 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-brand-secondary/30 blur-3xl" />
          <div className="relative space-y-5">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Project inquiry</p>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm">
                <span className="text-white/60">Name</span>
                <input
                  required
                  placeholder="Your full name"
                  className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-white focus:border-brand-secondary focus:outline-none"
                />
              </label>
              <label className="space-y-2 text-sm">
                <span className="text-white/60">Work Email</span>
                <input
                  type="email"
                  required
                  placeholder="you@company.in"
                  className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-white focus:border-brand-secondary focus:outline-none"
                />
              </label>
            </div>
            <label className="space-y-2 text-sm">
              <span className="text-white/60">Company & Industry</span>
              <input
                required
                placeholder="Company name • Industry"
                className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-white focus:border-brand-secondary focus:outline-none"
              />
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-white/60">Project goals</span>
              <textarea
                required
                placeholder="Tell us about your product vision, timelines, KPIs and challenges..."
                rows={5}
                className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-white focus:border-brand-secondary focus:outline-none"
              />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm">
                <span className="text-white/60">Estimated launch</span>
                <select
                  className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-white focus:border-brand-secondary focus:outline-none"
                >
                  <option>0-3 months</option>
                  <option>3-6 months</option>
                  <option>6-9 months</option>
                  <option>10+ months</option>
                </select>
              </label>
              <label className="space-y-2 text-sm">
                <span className="text-white/60">Budget range (₹)</span>
                <select
                  className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-white focus:border-brand-secondary focus:outline-none"
                >
                  <option>₹15L - ₹35L</option>
                  <option>₹35L - ₹75L</option>
                  <option>₹75L - ₹1.5Cr</option>
                  <option>₹1.5Cr+</option>
                </select>
              </label>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full rounded-full border border-brand-secondary/60 bg-brand-secondary/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-white shadow-glow"
            >
              {submitted ? "Request received" : "Send enquiry"}
            </motion.button>
            {submitted ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-sm text-brand-secondary"
              >
                Thank you! Our consultants will respond within 24 hours.
              </motion.p>
            ) : null}
          </div>
        </motion.form>
      </div>
    </AnimatedSection>
  );
}
