import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { stats } from "@/data/stats";

export function Stats() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />

      <Container className="relative">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, i) => (
            <RevealOnScroll key={stat.label} delay={i * 0.08} className="text-center text-white">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                <stat.icon className="h-5 w-5" />
              </span>
              <p className="font-heading mt-4 text-3xl font-bold sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-white/80">{stat.label}</p>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
