import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="#home" className={cn("flex items-center gap-2.5", className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-accent to-secondary text-white shadow-md shadow-primary/30">
        <ShieldCheck className="h-5 w-5" />
      </span>
      <span className="font-heading text-lg font-bold tracking-tight text-foreground">
        QAP<span className="text-gradient">TechAI</span>
      </span>
    </Link>
  );
}
