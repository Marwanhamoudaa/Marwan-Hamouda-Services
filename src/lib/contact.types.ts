export interface ContactSubmissionRecord {
  id:        number;
  name:      string;
  phone:     string;
  email:     string | null;
  service:   string | null;
  message:   string | null;
  userAgent: string | null;
  ip:        string | null;
  referrer:  string | null;
  createdAt: string;
}

export function toContactSubmissionRecord(
  row: {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    service: string | null;
    message: string | null;
    userAgent: string | null;
    ip: string | null;
    referrer: string | null;
    createdAt: Date;
  },
): ContactSubmissionRecord {
  return {
    id:        row.id,
    name:      row.name,
    phone:     row.phone,
    email:     row.email,
    service:   row.service,
    message:   row.message,
    userAgent: row.userAgent,
    ip:        row.ip,
    referrer:  row.referrer,
    createdAt: row.createdAt.toISOString(),
  };
}
