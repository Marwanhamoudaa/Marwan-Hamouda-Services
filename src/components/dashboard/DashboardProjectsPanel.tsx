"use client";

import { useState, useEffect, useCallback } from "react";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
  createdAt: string;
}

const CATEGORIES = [
  "Frontend",
  "Full-Stack",
  "Landing Page",
  "Dashboard",
  "E-Commerce",
  "Mobile",
  "API",
  "Other",
];

const emptyForm = {
  title: "",
  description: "",
  image: "",
  technologies: "",
  liveUrl: "",
  githubUrl: "",
  category: "Frontend",
};

export function DashboardProjectsPanel() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch("/api/projects", { credentials: "include" });
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch {
      console.error("Failed to fetch projects");
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const payloadFromForm = () => ({
    ...form,
    technologies: form.technologies
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
  });

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const cancelEdit = () => {
    resetForm();
    setStatus(null);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startEdit = (project: Project) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      description: project.description,
      image: project.image,
      technologies: project.technologies.join(", "),
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      category: project.category,
    });
    setStatus(null);
    requestAnimationFrame(() => {
      document.getElementById("project-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const isEditing = editingId !== null;
    const body = isEditing
      ? { id: editingId, ...payloadFromForm() }
      : payloadFromForm();

    try {
      const res = await fetch("/api/projects", {
        method: isEditing ? "PATCH" : "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        const updated = await res.json();
        resetForm();
        setStatus({
          type: "success",
          message: isEditing
            ? "✓ Project updated successfully"
            : "✓ Project added successfully",
        });
        if (isEditing) {
          setProjects((prev) =>
            prev.map((p) => (p.id === updated.id ? updated : p))
          );
        }
        void fetchProjects();
        scrollToTop();
        setTimeout(() => setStatus(null), 4000);
      } else {
        const err = await res.json();
        setStatus({
          type: "error",
          message:
            err.error ||
            (isEditing ? "Failed to update project" : "Failed to add project"),
        });
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setDeletingId(id);
    setStatus(null);

    try {
      const res = await fetch(`/api/projects?id=${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (res.ok) {
        if (editingId === id) cancelEdit();
        setProjects((prev) => prev.filter((p) => p.id !== id));
        setStatus({ type: "success", message: "✓ Project deleted" });
        setTimeout(() => setStatus(null), 4000);
        void fetchProjects();
      } else {
        const err = await res.json();
        setStatus({
          type: "error",
          message: err.error || "Failed to delete project",
        });
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Try again." });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <h1 className="dash-section-title">
            Manage{" "}
            <span className="dash-section-title-accent">Projects</span>
          </h1>
          <p className="dash-section-subtitle">
            Add, edit, and delete portfolio projects
          </p>

          {/* ── Add / Edit Project Form ── */}
          <div
            id="project-form"
            className={`dash-form-card${editingId !== null ? " is-editing" : ""}`}
          >
            <div className="dash-form-header">
              <div
                className={`dash-form-header-icon${editingId !== null ? " edit" : ""}`}
              >
                {editingId !== null ? "✎" : "＋"}
              </div>
              <div className="dash-form-header-text">
                <h2>{editingId !== null ? "Edit Project" : "Add New Project"}</h2>
                <p>
                  {editingId !== null
                    ? "Update the fields below and save changes"
                    : "Fill in the project details below"}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="dash-form-grid">
                {/* Title */}
                <div className="dash-form-group">
                  <label className="dash-form-label" htmlFor="title">
                    Project Title
                  </label>
                  <input
                    id="title"
                    name="title"
                    className="dash-form-input"
                    placeholder="e.g. E-Commerce Platform"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Category */}
                <div className="dash-form-group">
                  <label className="dash-form-label" htmlFor="category">
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    className="dash-form-select"
                    value={form.category}
                    onChange={handleChange}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div className="dash-form-group full-width">
                  <label className="dash-form-label" htmlFor="description">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    className="dash-form-textarea"
                    placeholder="Brief description of the project and its purpose..."
                    value={form.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Image URL */}
                <div className="dash-form-group full-width">
                  <label className="dash-form-label" htmlFor="image">
                    Image URL
                  </label>
                  <input
                    id="image"
                    name="image"
                    className="dash-form-input"
                    placeholder="https://example.com/project-screenshot.png"
                    value={form.image}
                    onChange={handleChange}
                    required
                  />
                  <span className="dash-form-hint">
                    Direct link to a project screenshot or thumbnail
                  </span>
                </div>

                {/* Technologies */}
                <div className="dash-form-group full-width">
                  <label className="dash-form-label" htmlFor="technologies">
                    Technologies
                  </label>
                  <input
                    id="technologies"
                    name="technologies"
                    className="dash-form-input"
                    placeholder="React, Next.js, TypeScript, Tailwind"
                    value={form.technologies}
                    onChange={handleChange}
                  />
                  <span className="dash-form-hint">
                    Comma-separated list of technologies used
                  </span>
                </div>

                {/* Live URL */}
                <div className="dash-form-group">
                  <label className="dash-form-label" htmlFor="liveUrl">
                    Live Demo URL
                  </label>
                  <input
                    id="liveUrl"
                    name="liveUrl"
                    className="dash-form-input"
                    placeholder="https://myproject.vercel.app"
                    value={form.liveUrl}
                    onChange={handleChange}
                  />
                </div>

                {/* GitHub URL */}
                <div className="dash-form-group">
                  <label className="dash-form-label" htmlFor="githubUrl">
                    GitHub URL
                  </label>
                  <input
                    id="githubUrl"
                    name="githubUrl"
                    className="dash-form-input"
                    placeholder="https://github.com/user/repo"
                    value={form.githubUrl}
                    onChange={handleChange}
                  />
                </div>

                {/* Submit */}
                <div className="dash-form-submit-row">
                  <button
                    type="submit"
                    className="dash-form-submit"
                    disabled={submitting}
                  >
                    <span className="dash-form-submit-shimmer" />
                    {submitting
                      ? editingId !== null
                        ? "⟳ Saving..."
                        : "⟳ Adding..."
                      : editingId !== null
                        ? "✎ Save Changes"
                        : "＋ Add Project"}
                  </button>
                  {editingId !== null && (
                    <button
                      type="button"
                      className="dash-form-cancel"
                      disabled={submitting}
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>
                  )}
                  {status && (
                    <span className={`dash-form-status ${status.type}`}>
                      {status.message}
                    </span>
                  )}
                </div>
              </div>
            </form>
          </div>

          {/* ── Project List ── */}
          <div className="dash-projects-header">
            <h2>
              📁 Your Projects{" "}
              <span className="dash-projects-count">
                {projects.length}
              </span>
            </h2>
            {status &&
              (status.message.includes("deleted") ||
                status.message.includes("updated")) && (
              <span className={`dash-form-status ${status.type}`}>
                {status.message}
              </span>
            )}
          </div>

          {projects.length === 0 ? (
            <div className="dash-empty">
              <div className="dash-empty-icon">📂</div>
              <p>No projects yet</p>
              <p>Add your first project using the form above</p>
            </div>
          ) : (
            <div className="dash-projects-grid">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className={`dash-project-card${editingId === project.id ? " is-editing" : ""}`}
                >
                  {/* Image */}
                  <div className="dash-project-img-wrap">
                    <img
                      className="dash-project-img"
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />
                    <span className="dash-project-category">
                      {project.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="dash-project-body">
                    <h3 className="dash-project-title">{project.title}</h3>
                    <p className="dash-project-desc">{project.description}</p>

                    {project.technologies.length > 0 && (
                      <div className="dash-project-techs">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="dash-project-tech">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="dash-project-footer">
                    <div className="dash-project-links">
                      {project.liveUrl && (
                        <a
                          className="dash-project-link"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          ▸ Live
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          className="dash-project-link"
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          ⟨/⟩ GitHub
                        </a>
                      )}
                    </div>
                    <div className="dash-project-actions">
                      <button
                        type="button"
                        className={`dash-edit-btn${editingId === project.id ? " active" : ""}`}
                        disabled={deletingId === project.id || submitting}
                        onClick={() =>
                          editingId === project.id
                            ? cancelEdit()
                            : startEdit(project)
                        }
                      >
                        {editingId === project.id ? "✕ Cancel edit" : "✎ Edit"}
                      </button>
                      <button
                        type="button"
                        className="dash-delete-btn"
                        disabled={deletingId === project.id || submitting}
                        onClick={() => handleDelete(project.id, project.title)}
                      >
                        {deletingId === project.id ? "⟳ Deleting..." : "✕ Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
    </>
  );
}
