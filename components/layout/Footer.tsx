"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" }
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/40">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl border border-white/20 bg-white/10" />
              <div>
                <p className="text-xs uppercase tracking-[0.45em] text-white/50">Divinoft</p>
                <h3 className="text-lg font-semibold uppercase tracking-[0.32em]">Developers</h3>
              </div>
            </div>
            <p className="max-w-xs text-sm text-white/65">
              Crafting resilient, future-ready digital experiences for businesses across India with Python, Django, MERN and
              cloud-first engineering.
            </p>
            <div className="flex gap-3">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/company/divinoft-developers" },
                { label: "Instagram", href: "https://www.instagram.com/divinoftdevelopers" },
                { label: "YouTube", href: "https://www.youtube.com/@divinoftdevelopers" }
              ].map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/60 transition hover:border-brand-secondary/60 hover:text-brand-secondary"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Quick Links</h4>
            <div className="grid gap-3 text-sm text-white/60">
              {quickLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-brand-secondary">
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Contact</h4>
            <div className="space-y-4 text-sm text-white/70">
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-brand-secondary" />
                <span>
                  Tower Hub, Omalur Main Road,
                  <br />
                  Salem, Tamil Nadu 636007, India
                </span>
              </p>
              <a href="tel:+919876543210" className="flex items-center gap-3 hover:text-brand-secondary">
                <Phone className="h-5 w-5 text-brand-secondary" />
                +91 98765 43210
              </a>
              <a href="mailto:hello@divinoft.com" className="flex items-center gap-3 hover:text-brand-secondary">
                <Mail className="h-5 w-5 text-brand-secondary" />
                hello@divinoft.com
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Let&apos;s Collaborate</h4>
            <p className="text-sm text-white/65">
              Share your vision and we&apos;ll orchestrate a cutting-edge digital experience tailored for the Indian market and beyond.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full border border-brand-accent/50 bg-brand-accent/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-brand-accent/30"
            >
              Plan a project →
            </a>
          </motion.div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Divinoft Developers. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-brand-secondary">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-brand-secondary">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
