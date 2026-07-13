import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="bg-surface/60 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Comprehensive QA services for every stage of your product"
          description="From exploratory manual testing to enterprise-grade automation, we cover the full quality spectrum so your team can ship with confidence."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <RevealOnScroll
              key={service.title}
              delay={(i % 3) * 0.08}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary transition-transform duration-300 group-hover:scale-110">
                <service.icon className="h-6 w-6" />
              </span>

              <h3 className="font-heading mt-5 text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>

              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5"
              >
                Learn More
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
