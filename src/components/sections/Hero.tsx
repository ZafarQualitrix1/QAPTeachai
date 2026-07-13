"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, CheckCircle2, Bug, Gauge, Bot, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const floatingIcons = [
  { icon: Bot, className: "left-[-8%] top-[12%]", delay: 0 },
  { icon: Bug, className: "right-[-6%] top-[22%]", delay: 1.2 },
  { icon: Gauge, className: "left-[2%] bottom-[6%]", delay: 0.6 },
  { icon: Smartphone, className: "right-[4%] bottom-[-4%]", delay: 1.8 },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-36 sm:pt-40 lg:pb-32 lg:pt-48">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_10%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[64rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-primary/25 via-accent/15 to-secondary/20 blur-3xl" />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-12">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center lg:justify-start"
            >
              <Badge>Trusted QA & Test Automation Partner</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]"
            >
              Deliver <span className="text-gradient">Bug-Free Software</span> with Expert QA &
              Test Automation
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
            >
              We help startups, enterprises, and digital businesses deliver high-quality software
              through Manual Testing, Automation Testing, API Testing, Performance Testing, and QA
              Consulting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <Button href="#contact" size="lg" icon={ArrowRight}>
                Get Free Consultation
              </Button>
              <Button href="#services" variant="outline" size="lg" icon={PlayCircle} iconPosition="left">
                View Services
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted lg:justify-start"
            >
              {["500+ Projects Delivered", "99% Client Satisfaction", "24/7 Support"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {floatingIcons.map(({ icon: Icon, className, delay }, i) => (
              <div
                key={i}
                className={`animate-float absolute z-20 hidden h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface shadow-xl shadow-black/5 sm:flex ${className}`}
                style={{ animationDelay: `${delay}s` }}
              >
                <Icon className="h-6 w-6 text-primary" />
              </div>
            ))}

            <div className="glass relative overflow-hidden rounded-3xl p-6 shadow-2xl shadow-primary/10">
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <span className="rounded-full bg-secondary/15 px-3 py-1 text-xs font-semibold text-secondary">
                  Test Suite: Passing
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  { label: "Login Flow – Regression", value: 100, ok: true },
                  { label: "Checkout API – Contract", value: 100, ok: true },
                  { label: "Payments – Performance", value: 92, ok: true },
                  { label: "Mobile App – Smoke", value: 87, ok: true },
                ].map((row) => (
                  <div key={row.label} className="rounded-xl border border-border bg-surface p-3.5">
                    <div className="flex items-center justify-between text-xs font-medium text-foreground/80">
                      <span>{row.label}</span>
                      <span className="text-secondary">{row.value}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  { label: "Coverage", value: "96%" },
                  { label: "Automated", value: "820" },
                  { label: "Avg. Runtime", value: "4m" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-surface-alt py-3">
                    <p className="font-heading text-lg font-bold text-foreground">{stat.value}</p>
                    <p className="text-[11px] uppercase tracking-wide text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
