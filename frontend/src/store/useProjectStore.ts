import { create } from "zustand";
import { getProjects, saveProjects } from "@/lib/storage";
import type { Project } from "@/types";

interface ProjectState {
  projects: Project[];
  hydrated: boolean;
  hydrate: () => void;
  addProject: (data: Omit<Project, "id" | "createdAt">) => Project;
  getProject: (id: string) => Project | undefined;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  hydrated: false,

  hydrate: () => {
    set({ projects: getProjects(), hydrated: true });
  },

  addProject: (data) => {
    const project: Project = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const projects = [...get().projects, project];
    saveProjects(projects);
    set({ projects });
    return project;
  },

  getProject: (id) => get().projects.find((p) => p.id === id),
}));
