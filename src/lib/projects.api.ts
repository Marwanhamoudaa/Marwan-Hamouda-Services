export interface ProjectPayload {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
}

export function parseProjectPayload(
  body: Record<string, unknown>
): { data: ProjectPayload } | { error: string } {
  const title = String(body.title ?? "").trim();
  const description = String(body.description ?? "").trim();
  const image = String(body.image ?? "").trim();

  if (!title || !description || !image) {
    return { error: "Title, description, and image are required" };
  }

  const technologies = Array.isArray(body.technologies)
    ? body.technologies.map(String)
    : [];

  return {
    data: {
      title,
      description,
      image,
      technologies,
      liveUrl: String(body.liveUrl ?? "").trim(),
      githubUrl: String(body.githubUrl ?? "").trim(),
      category: String(body.category ?? "Frontend").trim() || "Frontend",
    },
  };
}
