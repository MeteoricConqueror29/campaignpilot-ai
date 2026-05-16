"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeInUp } from "@/lib/motion";

export function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden px-4 pb-24 pt-16 sm:px-6 sm:pt-24 lg:px-8">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-primary/10 blur-3xl"
        animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-primary/5 blur-3xl"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-1.5 text-sm text-primary shadow-sm"
        >
          <span className="size-2 rounded-full bg-primary" />
          AI-powered multi-platform campaigns
        </motion.div>

        <motion.h1
          {...fadeInUp}
          className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          Generate platform-aware AI campaigns for all social media in one
          workflow.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl"
        >
          CampaignPilot AI helps marketers craft LinkedIn posts, Instagram
          captions, Twitter threads, Facebook ads, banners, and hashtags — all
          from a single intelligent studio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            size="lg"
            className="gradient-primary h-11 border-0 px-6 shadow-soft"
            render={<Link href="/login" />}
          >
            Start Creating
            <ArrowRight className="ml-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 border-primary/20 bg-white/80 px-6 hover:bg-white"
          >
            <Play className="size-4" />
            Watch demo
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
