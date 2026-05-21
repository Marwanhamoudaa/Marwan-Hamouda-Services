"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import type { ProjectRecord } from "@/lib/projects.types";

interface ProjectsFilterProps {
  projects: ProjectRecord[];
  categories: string[];
}

export function ProjectsFilter({ projects, categories }: ProjectsFilterProps) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <>
      {/* Filter tabs */}
      {categories.length > 1 && (
        <div className="projects-filters">
          <button
            className={`filter-btn ${active === "All" ? "active" : ""}`}
            onClick={() => setActive("All")}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? "active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Projects grid */}
      {filtered.length === 0 ? (
        <div className="projects-empty">
          <div className="projects-empty-icon">📂</div>
          <p>No projects yet — check back soon!</p>
        </div>
      ) : (
        <div className="projects-grid">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              technologies={project.technologies}
              liveUrl={project.liveUrl}
              githubUrl={project.githubUrl}
              category={project.category}
            />
          ))}
        </div>
      )}
    </>
  );
}
