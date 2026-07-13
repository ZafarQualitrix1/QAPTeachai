import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { industries } from "@/data/industries";

export function Industries() {
  return (
    <section id="industries" className="bg-surface/60 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Industries We Serve"
          title="QA expertise tailored to your industry's compliance and scale"
          description="We've delivered testing engagements across regulated, high-traffic and mission-critical industries worldwide."
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((industry, i) => (
            <RevealOnScroll
              key={industry.name}
              delay={(i % 4) * 0.06}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
                <industry.icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-foreground">{industry.name}</span>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
