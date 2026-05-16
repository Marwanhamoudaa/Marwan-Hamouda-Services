import { prisma } from "@/lib/prisma";

export async function GET() {
  const projects =
    await prisma.project.findMany();

  return Response.json(projects);
}

export async function POST(req: Request) {
  const body = await req.json();

  const project =
    await prisma.project.create({
      data: {
        title: body.title,
        description: body.description,
        image: body.image,
      },
    });

  return Response.json(project);
}