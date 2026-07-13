import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { technologies } from "@/data/technologies";

export function Technologies() {
  return (
    <section id="technologies" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Technologies We Use"
          title="Modern tools powering our testing frameworks"
          description="We build with the industry's most reliable testing, CI/CD and infrastructure tools — matched to your existing stack."
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {technologies.map((tech, i) => (
            <RevealOnScroll
              key={tech.name}
              delay={(i % 6) * 0.05}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-alt text-foreground/70 transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                <tech.icon className="h-6 w-6" />
              </span>
              <span className="text-xs font-medium text-foreground/80">{tech.name}</span>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
