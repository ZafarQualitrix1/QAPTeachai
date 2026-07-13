import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function CTA() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <RevealOnScroll className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-accent to-secondary px-6 py-16 text-center sm:px-16">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />
          <div className="relative">
            <h2 className="font-heading mx-auto max-w-2xl text-3xl font-bold text-white sm:text-4xl">
              Ready to Build Bug-Free Software?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/85">
              Let&apos;s talk about your product, your release goals, and how our QA engineers can
              help you ship with confidence.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="#contact" size="lg" icon={ArrowRight} className="bg-white text-primary shadow-none hover:shadow-none">
                Schedule a Free Consultation
              </Button>
              <Button
                href="#contact"
                variant="outline"
                size="lg"
                icon={MessageCircle}
                iconPosition="left"
                className="border-white/30 text-white hover:border-white hover:text-white"
              >
                Contact Our Team
              </Button>
            </div>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
