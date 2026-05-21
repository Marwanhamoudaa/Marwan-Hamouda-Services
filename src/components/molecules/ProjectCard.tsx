// components/molecules/ProjectCard.tsx — Server Component
interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
}

export function ProjectCard({
  title,
  description,
  image,
  technologies,
  liveUrl,
  githubUrl,
  category,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      {/* Image */}
      <div className="project-card-img-wrap">
        <img
          className="project-card-img"
          src={image}
          alt={title}
          loading="lazy"
        />
        <div className="project-card-scan" aria-hidden="true" />
        <span className="project-card-category">{category}</span>
      </div>

      {/* Body */}
      <div className="project-card-body">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-desc">{description}</p>

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="project-card-techs">
            {technologies.map((tech) => (
              <span key={tech} className="project-tech-pill">
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="project-card-actions">
          {liveUrl && (
            <a
              className="project-action-btn project-action-primary"
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              ▸ Live Demo
            </a>
          )}
          {githubUrl && (
            <a
              className="project-action-btn project-action-ghost"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              ⟨/⟩ GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
