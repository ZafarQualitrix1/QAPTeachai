import {
  HeartPulse,
  Landmark,
  Umbrella,
  CircleDollarSign,
  GraduationCap,
  ShoppingCart,
  Truck,
  Building2,
  Radio,
  Cloud,
  Factory,
  type LucideIcon,
} from "lucide-react";

export interface Industry {
  icon: LucideIcon;
  name: string;
}

export const industries: Industry[] = [
  { icon: HeartPulse, name: "Healthcare" },
  { icon: Landmark, name: "Banking" },
  { icon: Umbrella, name: "Insurance" },
  { icon: CircleDollarSign, name: "FinTech" },
  { icon: GraduationCap, name: "Education" },
  { icon: ShoppingCart, name: "E-commerce" },
  { icon: Truck, name: "Logistics" },
  { icon: Building2, name: "Government" },
  { icon: Radio, name: "Telecom" },
  { icon: Cloud, name: "SaaS Products" },
  { icon: Factory, name: "Manufacturing" },
];
