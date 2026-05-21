export interface ContactPayload {
  name:    string;
  phone:   string;
  email?:  string;
  service?: string;
  message?: string;
}

export function parseContactPayload(
  body: Record<string, unknown>,
): { data: ContactPayload } | { error: string } {
  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();

  if (!name) return { error: "Name is required" };
  if (name.length > 120) return { error: "Name is too long" };
  if (!phone) return { error: "Phone number is required" };
  if (phone.length > 30) return { error: "Phone number is too long" };

  const emailRaw = String(body.email ?? "").trim();
  const serviceRaw = String(body.service ?? "").trim();
  const messageRaw = String(body.message ?? "").trim();

  if (emailRaw && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw)) {
    return { error: "Invalid email address" };
  }
  if (emailRaw.length > 160) return { error: "Email is too long" };
  if (serviceRaw.length > 80) return { error: "Service type is too long" };
  if (messageRaw.length > 4000) return { error: "Message is too long" };

  return {
    data: {
      name,
      phone,
      ...(emailRaw ? { email: emailRaw } : {}),
      ...(serviceRaw ? { service: serviceRaw } : {}),
      ...(messageRaw ? { message: messageRaw } : {}),
    },
  };
}

export function getClientIp(req: Request): string | null {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? null;
  return req.headers.get("x-real-ip");
}
