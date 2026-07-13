import {
  Award,
  Rocket,
  Wallet,
  Layers,
  RefreshCw,
  MessageSquare,
  UsersRound,
  Bug,
  Target,
  HeadphonesIcon,
  type LucideIcon,
} from "lucide-react";

export interface WhyUsItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const whyUsItems: WhyUsItem[] = [
  {
    icon: Award,
    title: "Experienced QA Engineers",
    description: "Senior testers with deep domain expertise across industries and tech stacks.",
  },
  {
    icon: Rocket,
    title: "Faster Releases",
    description: "Streamlined test cycles that shorten time-to-market without cutting corners.",
  },
  {
    icon: Wallet,
    title: "Cost Effective",
    description: "Flexible engagement models that deliver enterprise-grade QA at a fair price.",
  },
  {
    icon: Layers,
    title: "Scalable Automation Framework",
    description: "Modular frameworks designed to grow with your product and test coverage.",
  },
  {
    icon: RefreshCw,
    title: "Agile Testing",
    description: "Seamlessly embedded in sprints, standups and your existing Agile ceremonies.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    description: "Clear reporting and constant visibility into test status and quality metrics.",
  },
  {
    icon: UsersRound,
    title: "Dedicated QA Team",
    description: "A consistent team that understands your product deeply, sprint after sprint.",
  },
  {
    icon: Bug,
    title: "Faster Bug Detection",
    description: "Early defect detection strategies that reduce downstream fixing costs.",
  },
  {
    icon: Target,
    title: "Better Test Coverage",
    description: "Risk-based test design that maximizes coverage across critical user journeys.",
  },
  {
    icon: HeadphonesIcon,
    title: "Continuous Support",
    description: "Ongoing support and monitoring well beyond initial release and go-live.",
  },
];
