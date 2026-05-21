export interface ProjectRecord {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
}

export function toProjectRecord(p: {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
}): ProjectRecord {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    image: p.image,
    technologies: p.technologies,
    liveUrl: p.liveUrl,
    githubUrl: p.githubUrl,
    category: p.category,
  };
}
