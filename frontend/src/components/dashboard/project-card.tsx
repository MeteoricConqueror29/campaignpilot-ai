"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cardHover } from "@/lib/motion";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const date = new Date(project.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.div {...cardHover}>
      <Card className="flex h-full flex-col border-border/60 bg-white shadow-soft transition-shadow hover:shadow-lg">
        <CardHeader>
          <CardTitle className="line-clamp-1">{project.name}</CardTitle>
          <CardDescription className="flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            {date}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="line-clamp-3 text-sm text-muted-foreground leading-relaxed">
            {project.description || "No description provided."}
          </p>
          {project.brand && (
            <p className="mt-3 text-xs font-medium text-primary">
              {project.brand}
            </p>
          )}
        </CardContent>
        <CardFooter>
          <Button
            className="w-full"
            render={<Link href={`/project/${project.id}`} />}
          >
            Open project
            <ArrowRight className="size-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
