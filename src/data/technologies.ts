import {
  Coffee,
  MousePointerClick,
  Drama,
  TreePine,
  ShieldCheck,
  Send,
  FlaskConical,
  Salad,
  Smartphone,
  GitBranch,
  Container,
  Boxes,
  Gauge,
  Cloud,
  Kanban,
  Database,
  DatabaseZap,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";

export interface Technology {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
}

export const technologies: Technology[] = [
  { icon: Coffee, name: "Java" },
  { icon: MousePointerClick, name: "Selenium" },
  { icon: Drama, name: "Playwright" },
  { icon: TreePine, name: "Cypress" },
  { icon: ShieldCheck, name: "Rest Assured" },
  { icon: Send, name: "Postman" },
  { icon: FlaskConical, name: "TestNG" },
  { icon: Salad, name: "Cucumber" },
  { icon: Smartphone, name: "Appium" },
  { icon: GitBranch, name: "Jenkins" },
  { icon: GithubIcon, name: "GitHub Actions" },
  { icon: Container, name: "Docker" },
  { icon: Boxes, name: "Kubernetes" },
  { icon: Gauge, name: "JMeter" },
  { icon: Cloud, name: "Azure DevOps" },
  { icon: Kanban, name: "Jira" },
  { icon: Database, name: "MySQL" },
  { icon: DatabaseZap, name: "MongoDB" },
];
