import {
  ClipboardCheck,
  Bot,
  Plug,
  Gauge,
  Smartphone,
  Globe,
  RefreshCcw,
  Flame,
  ShieldCheck,
  Compass,
  Workflow,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: ClipboardCheck,
    title: "Manual Testing",
    description:
      "Meticulous, exploratory and scripted manual testing that catches the edge cases automation misses.",
  },
  {
    icon: Bot,
    title: "Automation Testing",
    description:
      "Scalable automation frameworks built with Selenium, Playwright and Cypress for faster, reliable releases.",
  },
  {
    icon: Plug,
    title: "API Testing",
    description:
      "End-to-end API validation with Postman and Rest Assured covering functional, contract and edge scenarios.",
  },
  {
    icon: Gauge,
    title: "Performance Testing",
    description:
      "Load, stress and scalability testing with JMeter to keep your application fast under real-world traffic.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Testing",
    description:
      "Native and cross-platform mobile QA across real devices, OS versions and network conditions with Appium.",
  },
  {
    icon: Globe,
    title: "Web Application Testing",
    description:
      "Cross-browser, cross-device web testing ensuring pixel-perfect, functional experiences everywhere.",
  },
  {
    icon: RefreshCcw,
    title: "Regression Testing",
    description:
      "Automated regression suites that protect existing functionality with every new release.",
  },
  {
    icon: Flame,
    title: "Smoke Testing",
    description:
      "Rapid build verification to confirm critical workflows are stable before deeper testing begins.",
  },
  {
    icon: ShieldCheck,
    title: "Security Testing",
    description:
      "Vulnerability assessment and security testing to safeguard your application and user data.",
  },
  {
    icon: Compass,
    title: "Test Strategy & Consulting",
    description:
      "QA roadmaps, tooling audits and process consulting tailored to your product and team maturity.",
  },
  {
    icon: Workflow,
    title: "CI/CD Test Automation",
    description:
      "Automated test pipelines integrated into Jenkins, GitHub Actions and Azure DevOps for continuous quality.",
  },
  {
    icon: Users,
    title: "QA Team Augmentation",
    description:
      "Dedicated, vetted QA engineers who embed with your team and scale up or down as you need.",
  },
];
