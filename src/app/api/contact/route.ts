import { isAdmin } from "@/lib/admin";
import { parseContactPayload, getClientIp } from "@/lib/contact.api";
import {
  createContactSubmission,
  deleteContactSubmission,
  listContactSubmissions,
} from "@/lib/contact.repository";
import { NextRequest } from "next/server";

export const runtime = "nodejs";

function prismaErrorMessage(error: unknown): string {
  if (error && typeof error === "object" && "code" in error) {
    const code = (error as { code: string }).code;
    if (code === "P2021") {
      return "Contact table is missing. Run: npx prisma migrate deploy";
    }
  }
  if (process.env.NODE_ENV === "development" && error instanceof Error) {
    return error.message;
  }
  return "Failed to save your message. Please try again.";
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = parseContactPayload(body);
  if ("error" in parsed) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const submission = await createContactSubmission(parsed.data, {
      userAgent: req.headers.get("user-agent"),
      ip: getClientIp(req),
      referrer: req.headers.get("referer"),
    });

    return Response.json(submission, { status: 201 });
  } catch (error) {
    console.error("POST /api/contact failed:", error);
    return Response.json(
      { error: prismaErrorMessage(error) },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  if (!isAdmin(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const submissions = await listContactSubmissions();
    return Response.json(submissions, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("GET /api/contact failed:", error);
    return Response.json(
      { error: "Failed to load submissions" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdmin(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = Number(new URL(req.url).searchParams.get("id"));
  if (Number.isNaN(id)) {
    return Response.json({ error: "Missing or invalid id" }, { status: 400 });
  }

  try {
    await deleteContactSubmission(id);
    return Response.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/contact failed:", error);
    return Response.json(
      { error: "Submission not found or could not be deleted" },
      { status: 404 },
    );
  }
}
