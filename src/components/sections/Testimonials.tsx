import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Client Testimonials"
          title="Trusted by product and engineering leaders worldwide"
          description="Here's what our clients say about working with the QAPTechAI team."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <RevealOnScroll
              key={testimonial.name}
              delay={(i % 3) * 0.08}
              className="relative flex flex-col rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
            >
              <Quote className="h-7 w-7 text-primary/25" />
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">
                &ldquo;{testimonial.feedback}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-secondary text-sm font-bold text-white">
                  {testimonial.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
