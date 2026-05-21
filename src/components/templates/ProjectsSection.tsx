// components/templates/ProjectsSection.tsx — Server Component
import { unstable_noStore as noStore } from "next/cache";
import { prisma } from "@/lib/prisma";
import { ProjectsLive } from "@/components/organisms/ProjectsLive";
import { PROJECTS_STYLES } from "@/lib/projects.styles";
import { toProjectRecord } from "@/lib/projects.types";

export async function ProjectsSection() {
  noStore();

  let projects: Awaited<ReturnType<typeof prisma.project.findMany>> = [];

  try {
    projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Failed to load projects:", error);
  }

  const projectRecords = projects.map(toProjectRecord);

  return (
    <>
      <style>{PROJECTS_STYLES}</style>

      <section
        id="projects"
        className="projects"
        aria-label="Portfolio projects"
      >
        <div className="projects-glow" aria-hidden="true" />

        <div className="projects-inner">
          {/* Section Header */}
          <div className="projects-eyebrow">
            <span className="projects-eyebrow-dot" />
            Featured Work
          </div>

          <h2 className="projects-heading">
            Things I&apos;ve{" "}
            <span className="projects-heading-accent">Built</span>
          </h2>

          <p className="projects-subtitle">
            A curated selection of projects showcasing my expertise in building
            modern, performant web applications with clean code and great design.
          </p>

          <ProjectsLive initialProjects={projectRecords} />
        </div>
      </section>
    </>
  );
}
