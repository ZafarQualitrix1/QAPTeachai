import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { whyUsItems } from "@/data/whyUs";

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Choose QAPTechAI"
          title="A QA partner that acts like an extension of your team"
          description="We combine technical depth with genuine accountability, so quality becomes a competitive advantage — not a bottleneck."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {whyUsItems.map((item, i) => (
            <RevealOnScroll
              key={item.title}
              delay={(i % 5) * 0.06}
              className="rounded-2xl border border-border bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 sm:col-span-1"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="font-heading mt-4 text-sm font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
