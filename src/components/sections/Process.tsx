import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section id="process" className="bg-surface/60 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="A proven, transparent QA workflow from kickoff to sign-off"
          description="Every engagement follows a structured process designed for traceability, speed and measurable quality outcomes."
        />

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border lg:block" />

          <div className="space-y-6 lg:space-y-0">
            {processSteps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <RevealOnScroll
                  key={step.step}
                  delay={(i % 4) * 0.06}
                  className={`relative flex flex-col gap-6 lg:flex-row lg:items-center ${
                    isEven ? "" : "lg:flex-row-reverse"
                  } lg:py-6`}
                >
                  <div className={`flex-1 ${isEven ? "lg:text-right" : "lg:text-left"}`}>
                    <div className="rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                      <span className="font-heading text-xs font-bold tracking-widest text-primary">
                        STEP {step.step}
                      </span>
                      <h3 className="font-heading mt-2 text-lg font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex shrink-0 items-center justify-center lg:w-14">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary text-white shadow-lg shadow-primary/25">
                      <step.icon className="h-6 w-6" />
                    </span>
                  </div>

                  <div className="flex-1 lg:block" />
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
