import { Sparkles, Users2, RefreshCw, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const pillars = [
  {
    icon: Users2,
    title: "Experienced Engineers",
    description: "A senior bench of QA engineers fluent in modern automation and testing practices.",
  },
  {
    icon: Target,
    title: "Client-Focused Approach",
    description: "We design QA around your product goals, timelines and risk tolerance.",
  },
  {
    icon: RefreshCw,
    title: "Agile Methodology",
    description: "Embedded in your sprints for continuous, iterative quality feedback.",
  },
  {
    icon: Sparkles,
    title: "Quality-First Mindset",
    description: "Every engagement is built around reliability, coverage and measurable outcomes.",
  },
];

export function About() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <RevealOnScroll>
            <SectionHeading
              align="left"
              eyebrow="About QAPTechAI"
              title="Software quality engineering built for modern, fast-moving teams"
              description="QAPTechAI is a professional QA and test automation company helping businesses worldwide ship reliable software, faster. Our engineers combine deep technical expertise with a genuine partnership mindset — so quality never slows you down."
              className="items-start text-left"
            />
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {pillars.map((pillar, i) => (
              <RevealOnScroll
                key={pillar.title}
                delay={i * 0.08}
                className="rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <pillar.icon className="h-5 w-5" />
                </span>
                <h3 className="font-heading mt-4 text-base font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
