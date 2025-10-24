import AnimatedSection from "@/components/ui/AnimatedSection";

const highlights = [
  {
    metric: "12+",
    label: "Industry verticals",
    description: "Fintech, HealthTech, Manufacturing, EdTech, D2C, Travel, Enterprise SaaS"
  },
  {
    metric: "5",
    label: "Innovation labs",
    description: "Design, AI, Performance, Accessibility & Automation pods driving breakthroughs"
  },
  {
    metric: "24/7",
    label: "Support hubs",
    description: "Salem HQ with Chennai, Bengaluru, Delhi NCR, Dubai partner desks"
  }
];

export default function AboutSection() {
  return (
    <AnimatedSection id="about" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.4em] text-brand-secondary">About Divinoft</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            We are a <span className="gradient-text">Salem-born collective</span> shaping India&apos;s future web experiences.
          </h2>
          <p className="text-base text-white/70 md:text-lg">
            Divinoft Developers unites strategists, designers, engineers and growth specialists under one roof. From our HQ in
            Salem, Tamil Nadu, we partner with entrepreneurs, enterprises and public sector organisations across India to deliver
            resilient, inclusive and high-performing digital ecosystems.
          </p>
          <p className="text-base text-white/70 md:text-lg">
            Our culture celebrates experimentation, narrative-driven design and sustainable engineering. We co-create with clients
          in transparency—aligning every sprint to business KPIs, compliance needs and long-term digital equity.
          </p>
        </div>

        <div className="grid gap-6">
          {highlights.map((highlight) => (
            <div key={highlight.label} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/30 via-transparent to-brand-accent/30 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <div className="relative">
                <span className="text-4xl font-semibold text-white md:text-5xl">{highlight.metric}</span>
                <p className="mt-2 text-xs uppercase tracking-[0.35em] text-white/50">{highlight.label}</p>
                <p className="mt-4 text-sm text-white/70">{highlight.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
