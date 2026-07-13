import { Rocket, Plug, Smile, Activity, HeadphonesIcon, type LucideIcon } from "lucide-react";

export interface Stat {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { icon: Rocket, value: 500, suffix: "+", label: "Projects Delivered" },
  { icon: Plug, value: 1000, suffix: "+", label: "APIs Tested" },
  { icon: Smile, value: 99, suffix: "%", label: "Client Satisfaction" },
  { icon: Activity, value: 10, suffix: "M+", label: "Test Executions" },
  { icon: HeadphonesIcon, value: 24, suffix: "/7", label: "Support" },
];
