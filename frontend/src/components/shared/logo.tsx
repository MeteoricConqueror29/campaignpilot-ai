import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  href?: string;
}

export function Logo({ className, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 font-semibold tracking-tight text-foreground",
        className
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-lg gradient-primary text-primary-foreground shadow-soft">
        <Sparkles className="size-4" />
      </span>
      <span>
        CampaignPilot <span className="text-primary">AI</span>
      </span>
    </Link>
  );
}
