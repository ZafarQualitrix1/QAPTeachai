import { Container } from "@/components/ui/Container";

const clients = [
  "Northwind",
  "Finlytics",
  "Meridian Health",
  "Vertex Logistics",
  "ShopSphere",
  "Bright Education",
  "Orbit Labs",
  "Cascade Bank",
];

export function TrustedBy() {
  const loop = [...clients, ...clients];

  return (
    <section className="border-y border-border bg-surface/60 py-12">
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Trusted by Growing Businesses
        </p>
      </Container>

      <div className="scrollbar-none relative mt-8 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
        <div className="animate-marquee flex w-max items-center gap-16">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-heading whitespace-nowrap text-xl font-semibold text-muted/70 grayscale transition-all hover:text-primary hover:grayscale-0"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
