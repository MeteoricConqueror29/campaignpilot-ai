"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { fadeIn } from "@/lib/motion";

export function LandingNavbar() {
  return (
    <motion.header
      {...fadeIn}
      className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md"
    >
      <motion.nav
        {...fadeIn}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Logo />
        <motion.div
          {...fadeIn}
          className="flex items-center gap-3"
        >
          <Button variant="ghost" render={<Link href="/login" />}>
            Sign in
          </Button>
          <Button
            className="gradient-primary border-0 shadow-soft h-9 px-4"
            render={<Link href="/login" />}
          >
            Start Creating
          </Button>
        </motion.div>
      </motion.nav>
    </motion.header>
  );
}
