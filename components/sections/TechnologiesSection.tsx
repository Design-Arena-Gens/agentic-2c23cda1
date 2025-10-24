import { Database, Figma, GitBranch, ServerCog } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";

const stacks = [
  {
    title: "Python & Django",
    description: "Fast APIs, admin portals, workflow automation, ERP connectors and scalable server architectures.",
    tools: ["Django REST", "Celery", "GraphQL", "PostgreSQL"]
  },
  {
    title: "MERN & Next.js",
    description: "Progressive web apps, storefronts, headless CMS builds and lightning-fast marketing sites.",
    tools: ["Next.js", "React Native", "Redux Toolkit", "Tailwind"]
  },
  {
    title: "Cloud & DevOps",
    description: "Automated pipelines, container orchestration, blue/green deployments and observability dashboards.",
    tools: ["AWS", "Docker", "Kubernetes", "Terraform"]
  },
  {
    title: "Experience Design",
    description: "Narrative-rich design systems, motion prototypes, usability testing and accessibility audits.",
    tools: ["Figma", "After Effects", "Notion", "Maze"]
  }
];

export default function TechnologiesSection() {
  return (
    <AnimatedSection id="technologies" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-16 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-brand-secondary">Technology stack</p>
        <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
          Full-stack mastery with <span className="gradient-text">battle-tested tools</span>
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {stacks.map((stack, index) => (
          <div
            key={stack.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 text-left backdrop-blur-2xl"
          >
            <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-brand-primary/20 blur-3xl transition-all duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-50">
              <video
                className="h-full w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
              >
                <source
                  src={
                    index % 2 === 0
                      ? "https://storage.googleapis.com/coverr-main/mp4/Misty_Dome.mp4"
                      : "https://storage.googleapis.com/coverr-main/mp4/Night_City.mp4"
                  }
                  type="video/mp4"
                />
              </video>
              <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#050510]/60 to-[#050510]" />
            </div>
            <div className="relative z-10 space-y-6">
              <span className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/60">
                {index === 0 && <ServerCog className="h-4 w-4 text-brand-secondary" />} {index === 1 && <GitBranch className="h-4 w-4 text-brand-secondary" />}
                {index === 2 && <Database className="h-4 w-4 text-brand-secondary" />} {index === 3 && <Figma className="h-4 w-4 text-brand-secondary" />}
                {stack.title}
              </span>
              <h3 className="text-2xl font-semibold text-white md:text-3xl">{stack.title}</h3>
              <p className="text-base text-white/70 md:text-lg">{stack.description}</p>
              <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
                {stack.tools.map((tool) => (
                  <span key={tool} className="rounded-full bg-white/5 px-4 py-2">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
