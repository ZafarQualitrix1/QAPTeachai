import {
  Search,
  ListChecks,
  PenTool,
  PlayCircle,
  Bug,
  Bot,
  RefreshCcw,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";

export interface ProcessStep {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    icon: Search,
    step: "01",
    title: "Requirement Analysis",
    description: "We study your product, business goals and risk areas to define the testing scope.",
  },
  {
    icon: ListChecks,
    step: "02",
    title: "Test Planning",
    description: "A detailed test plan covering timelines, tools, environments and resourcing.",
  },
  {
    icon: PenTool,
    step: "03",
    title: "Test Design",
    description: "Test cases and scenarios crafted for maximum coverage and traceability.",
  },
  {
    icon: PlayCircle,
    step: "04",
    title: "Test Execution",
    description: "Manual and automated execution across environments, browsers and devices.",
  },
  {
    icon: Bug,
    step: "05",
    title: "Bug Reporting",
    description: "Detailed, reproducible defect reports logged and tracked to resolution.",
  },
  {
    icon: Bot,
    step: "06",
    title: "Automation",
    description: "Stable, reusable automation scripts built for your highest-value workflows.",
  },
  {
    icon: RefreshCcw,
    step: "07",
    title: "Regression Testing",
    description: "Continuous regression cycles to protect quality with every release.",
  },
  {
    icon: BadgeCheck,
    step: "08",
    title: "Final QA Sign-off",
    description: "A confident, data-backed sign-off before your product ships to users.",
  },
];
