"use client";

import { useCallback, useEffect, useState } from "react";
import { ProjectsFilter } from "@/components/organisms/ProjectsFilter";
import type { ProjectRecord } from "@/lib/projects.types";

interface ProjectsLiveProps {
  initialProjects: ProjectRecord[];
}

export function ProjectsLive({ initialProjects }: ProjectsLiveProps) {
  const [projects, setProjects] = useState(initialProjects);

  const refetch = useCallback(async () => {
    try {
      const res = await fetch("/api/projects", {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      if (!res.ok) return;
      const data: ProjectRecord[] = await res.json();
      setProjects(data);
    } catch {
      console.error("Failed to refresh projects");
    }
  }, []);

  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void refetch();
      }
    };

    window.addEventListener("focus", refetch);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.removeEventListener("focus", refetch);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refetch]);

  const categories = Array.from(new Set(projects.map((p) => p.category)));

  return <ProjectsFilter projects={projects} categories={categories} />;
}
