"use client";

import { getUserEmail } from "@/lib/storage";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

interface TopbarProps {
  title?: string;
}

export function DashboardTopbar({ title = "Projects" }: TopbarProps) {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    setEmail(getUserEmail());
  }, []);

  return (
    <header className="flex h-16 items-center justify-between border-b border-border/60 bg-white px-4 sm:px-6">
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      <div className="flex items-center gap-3">
        {email && (
          <Badge variant="secondary" className="hidden font-normal sm:inline-flex">
            {email}
          </Badge>
        )}
        <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
          {email ? email.charAt(0).toUpperCase() : "U"}
        </div>
      </div>
    </header>
  );
}
