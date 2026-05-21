import { prisma } from "@/lib/prisma";
import { parseProjectPayload } from "@/lib/projects.api";
import { isAdmin } from "@/lib/admin";
import { revalidatePath } from "next/cache";
import { NextRequest } from "next/server";

function invalidateHomeProjects() {
  revalidatePath("/");
}

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    });

    return Response.json(projects, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  } catch (error) {
    console.error("GET /api/projects failed:", error);
    return Response.json(
      { error: "Failed to load projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!isAdmin(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = parseProjectPayload(body);
  if ("error" in parsed) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const project = await prisma.project.create({
      data: parsed.data,
    });

    invalidateHomeProjects();
    return Response.json(project, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects failed:", error);
    return Response.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAdmin(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const id = Number(body.id);
  if (!body.id || Number.isNaN(id)) {
    return Response.json({ error: "Missing or invalid project id" }, { status: 400 });
  }

  const parsed = parseProjectPayload(body);
  if ("error" in parsed) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const project = await prisma.project.update({
      where: { id },
      data: parsed.data,
    });

    invalidateHomeProjects();
    return Response.json(project);
  } catch (error) {
    console.error("PATCH /api/projects failed:", error);
    return Response.json(
      { error: "Project not found or could not be updated" },
      { status: 404 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdmin(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const idParam = searchParams.get("id");
  const id = Number(idParam);

  if (!idParam || Number.isNaN(id)) {
    return Response.json({ error: "Missing or invalid project id" }, { status: 400 });
  }

  try {
    await prisma.project.delete({ where: { id } });
    invalidateHomeProjects();
    return Response.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/projects failed:", error);
    return Response.json(
      { error: "Project not found or could not be deleted" },
      { status: 404 }
    );
  }
}