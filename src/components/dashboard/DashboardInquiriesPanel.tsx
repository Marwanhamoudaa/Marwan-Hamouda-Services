"use client";

import { useCallback, useEffect, useState } from "react";
import type { ContactSubmissionRecord } from "@/lib/contact.types";

function formatSubmittedAt(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function MetaBlock({ label, value }: { label: string; value: string | null }) {
  if (!value) return <span className="dash-inquiry-empty">—</span>;
  return <span className="dash-inquiry-meta" title={value}>{value}</span>;
}

interface DashboardInquiriesPanelProps {
  onCountChange?: (count: number) => void;
}

export function DashboardInquiriesPanel({
  onCountChange,
}: DashboardInquiriesPanelProps) {
  const [submissions, setSubmissions] = useState<ContactSubmissionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const fetchSubmissions = useCallback(async () => {
    try {
      const res = await fetch("/api/contact", {
        credentials: "include",
        cache: "no-store",
      });
      if (res.ok) {
        const data: ContactSubmissionRecord[] = await res.json();
        setSubmissions(data);
      } else {
        const err = await res.json().catch(() => ({}));
        setStatus({
          type: "error",
          message:
            typeof err.error === "string"
              ? err.error
              : `Failed to load inquiries (${res.status})`,
        });
      }
    } catch (err) {
      console.error("Failed to fetch contact submissions:", err);
      setStatus({
        type: "error",
        message: "Could not load inquiries. Refresh the page or restart the dev server.",
      });
    } finally {
      setLoading(false);
    }
  }, [onCountChange]);

  useEffect(() => {
    void fetchSubmissions();
  }, [fetchSubmissions]);

  useEffect(() => {
    if (!loading) {
      onCountChange?.(submissions.length);
    }
  }, [submissions.length, loading, onCountChange]);

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Delete inquiry from "${name}"?`)) return;

    setDeletingId(id);
    setStatus(null);

    try {
      const res = await fetch(`/api/contact?id=${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (res.ok) {
        setSubmissions((prev) => prev.filter((s) => s.id !== id));
        setStatus({ type: "success", message: "✓ Inquiry deleted" });
        setTimeout(() => setStatus(null), 3000);
      } else {
        const err = await res.json();
        setStatus({
          type: "error",
          message: err.error || "Failed to delete",
        });
      }
    } catch {
      setStatus({ type: "error", message: "Network error" });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <h1 className="dash-section-title">
        Contact{" "}
        <span className="dash-section-title-accent">Inquiries</span>
      </h1>
      <p className="dash-section-subtitle">
        Form submissions from your portfolio with submission metadata
      </p>

      {status && (
        <p className={`dash-form-status ${status.type}`} style={{ marginBottom: "1.5rem" }}>
          {status.message}
        </p>
      )}

      {loading ? (
        <div className="dash-empty">
          <p>Loading inquiries…</p>
        </div>
      ) : submissions.length === 0 ? (
        <div className="dash-empty">
          <div className="dash-empty-icon">✉</div>
          <p>No inquiries yet</p>
          <p>Submissions from the contact form will appear here</p>
        </div>
      ) : (
        <>
          <div className="dash-inquiries-table-wrap">
            <table className="dash-inquiries-table">
              <thead>
                <tr>
                  <th>Submitted</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>IP</th>
                  <th>Browser</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <span className="dash-inquiry-meta">
                        {formatSubmittedAt(s.createdAt)}
                      </span>
                    </td>
                    <td>{s.name}</td>
                    <td>
                      <a className="dash-inquiry-phone" href={`tel:${s.phone}`}>
                        {s.phone}
                      </a>
                    </td>
                    <td><MetaBlock label="email" value={s.email} /></td>
                    <td>
                      <span className="dash-inquiry-message">
                        {s.message ?? "—"}
                      </span>
                    </td>
                    <td><MetaBlock label="ip" value={s.ip} /></td>
                    <td>
                      <MetaBlock
                        label="ua"
                        value={
                          s.userAgent
                            ? s.userAgent.length > 48
                              ? `${s.userAgent.slice(0, 48)}…`
                              : s.userAgent
                            : null
                        }
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="dash-inquiry-delete"
                        disabled={deletingId === s.id}
                        onClick={() => handleDelete(s.id, s.name)}
                      >
                        {deletingId === s.id ? "…" : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="dash-inquiry-cards">
            {submissions.map((s) => (
              <article key={s.id} className="dash-inquiry-card">
                <div className="dash-inquiry-card-header">
                  <span className="dash-inquiry-card-name">{s.name}</span>
                  <time className="dash-inquiry-card-date" dateTime={s.createdAt}>
                    {formatSubmittedAt(s.createdAt)}
                  </time>
                </div>
                <p className="dash-inquiry-card-row">
                  <strong>Phone:</strong>{" "}
                  <a className="dash-inquiry-phone" href={`tel:${s.phone}`}>
                    {s.phone}
                  </a>
                </p>
                {s.email && (
                  <p className="dash-inquiry-card-row">
                    <strong>Email:</strong> {s.email}
                  </p>
                )}
                {s.message && (
                  <p className="dash-inquiry-card-row">
                    <strong>Message:</strong> {s.message}
                  </p>
                )}
                <p className="dash-inquiry-card-row">
                  <strong>IP:</strong> {s.ip ?? "—"}
                </p>
                {s.referrer && (
                  <p className="dash-inquiry-card-row">
                    <strong>Referrer:</strong> {s.referrer}
                  </p>
                )}
                <button
                  type="button"
                  className="dash-inquiry-delete"
                  style={{ marginTop: ".75rem" }}
                  disabled={deletingId === s.id}
                  onClick={() => handleDelete(s.id, s.name)}
                >
                  {deletingId === s.id ? "Deleting…" : "Delete"}
                </button>
              </article>
            ))}
          </div>
        </>
      )}
    </>
  );
}
