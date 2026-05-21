import { prisma } from "@/lib/prisma";
import type { ContactPayload } from "@/lib/contact.api";
import { toContactSubmissionRecord } from "@/lib/contact.types";
import type { ContactSubmissionRecord } from "@/lib/contact.types";

type SubmissionMeta = {
  userAgent: string | null;
  ip: string | null;
  referrer: string | null;
};

type DbRow = {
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
};

function hasContactDelegate(): boolean {
  return (
    typeof (prisma as { contactSubmission?: { create: unknown } })
      .contactSubmission?.create === "function"
  );
}

export async function createContactSubmission(
  data: ContactPayload,
  meta: SubmissionMeta,
): Promise<ContactSubmissionRecord> {
  if (hasContactDelegate()) {
    const row = await prisma.contactSubmission.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email ?? null,
        service: data.service ?? null,
        message: data.message ?? null,
        userAgent: meta.userAgent,
        ip: meta.ip,
        referrer: meta.referrer,
      },
    });
    return toContactSubmissionRecord(row);
  }

  const rows = await prisma.$queryRaw<DbRow[]>`
    INSERT INTO "ContactSubmission" (
      "name", "phone", "email", "service", "message",
      "userAgent", "ip", "referrer"
    ) VALUES (
      ${data.name},
      ${data.phone},
      ${data.email ?? null},
      ${data.service ?? null},
      ${data.message ?? null},
      ${meta.userAgent},
      ${meta.ip},
      ${meta.referrer}
    )
    RETURNING *
  `;

  const row = rows[0];
  if (!row) throw new Error("Insert did not return a row");
  return toContactSubmissionRecord(row);
}

export async function listContactSubmissions(): Promise<ContactSubmissionRecord[]> {
  if (hasContactDelegate()) {
    const rows = await prisma.contactSubmission.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map(toContactSubmissionRecord);
  }

  const rows = await prisma.$queryRaw<DbRow[]>`
    SELECT * FROM "ContactSubmission"
    ORDER BY "createdAt" DESC
  `;
  return rows.map(toContactSubmissionRecord);
}

export async function deleteContactSubmission(id: number): Promise<void> {
  if (hasContactDelegate()) {
    await prisma.contactSubmission.delete({ where: { id } });
    return;
  }

  const deleted = await prisma.$executeRaw`
    DELETE FROM "ContactSubmission" WHERE "id" = ${id}
  `;
  if (deleted === 0) {
    throw new Error("Submission not found");
  }
}
