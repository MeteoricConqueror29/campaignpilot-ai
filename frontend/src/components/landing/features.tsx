"use client";

import { motion } from "framer-motion";
import {
  Hash,
  ImageIcon,
  PenLine,
  Workflow,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cardHover, fadeInUpVariant, staggerContainer } from "@/lib/motion";

const features = [
  {
    icon: PenLine,
    title: "AI Copywriting",
    description:
      "Generate compelling copy tailored to each platform's unique voice, format, and audience expectations.",
  },
  {
    icon: Workflow,
    title: "Multi-platform Campaigns",
    description:
      "Create cohesive campaigns for LinkedIn, Instagram, Twitter/X, and Facebook from one unified workflow.",
  },
  {
    icon: ImageIcon,
    title: "AI Banner Generation",
    description:
      "Produce headline-ready banner concepts with on-brand messaging and clear calls to action.",
  },
  {
    icon: Hash,
    title: "Smart Marketing Workflow",
    description:
      "Organize projects, iterate on campaigns, and export platform-ready content in minutes.",
  },
];

export function Features() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to launch faster
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A premium campaign studio built for modern marketing teams who need
            speed without sacrificing quality.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeInUpVariant}
              {...cardHover}
            >
              <Card className="h-full border-border/60 bg-white shadow-soft transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="size-5" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
