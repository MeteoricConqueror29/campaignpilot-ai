"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { FolderOpen } from "lucide-react";
import { CreateProjectDialog } from "@/components/dashboard/create-project-dialog";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardTopbar } from "@/components/dashboard/topbar";
import { ProjectCard } from "@/components/dashboard/project-card";
import { fadeInUp } from "@/lib/motion";
import { useProjectStore } from "@/store/useProjectStore";

export default function DashboardPage() {
  const { projects, hydrated, hydrate } = useProjectStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="flex min-h-full bg-muted/30">
      <DashboardSidebar />
      <div className="flex min-h-full flex-1 flex-col">
        <DashboardTopbar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div
            {...fadeInUp}
            className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Your projects
              </h2>
              <p className="mt-1 text-muted-foreground">
                Manage campaigns and open the studio for any project.
              </p>
            </div>
            <CreateProjectDialog />
          </motion.div>

          {!hydrated ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-48 animate-pulse rounded-xl bg-muted"
                />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white py-20 text-center"
            >
              <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <FolderOpen className="size-7" />
              </div>
              <h3 className="text-lg font-semibold">No projects yet</h3>
              <p className="mt-2 max-w-sm text-muted-foreground">
                Create your first project to start building AI-powered
                campaigns.
              </p>
              <div className="mt-6">
                <CreateProjectDialog />
              </div>
            </motion.div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
