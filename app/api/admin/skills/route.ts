// app/api/admin/skills/route.ts
import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

export const runtime = "nodejs"

const skillSchema = z.object({
  name: z.string().min(1),
  value: z.number().min(0).max(100),
  categoryId: z.string(),
  description: z.string().optional(),
  iconUrl: z.string().optional(),
  proficiency: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT"]),
})

// GET - Public
export async function GET() {
  const categories = await prisma.skillCategory.findMany({
    where: { isActive: true },
    include: {
      skills: {
        where: { isActive: true },
        orderBy: { order: "asc" },
      },
    },
    orderBy: { order: "asc" },
  })
  
  return NextResponse.json({ categories })
}

// POST - Admin only
export async function POST(req: Request) {
  const session = await auth()
  
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await req.json()
    const parsed = skillSchema.parse(body)
    
    const skill = await prisma.skill.create({
      data: {
        ...parsed,
        slug: parsed.name.toLowerCase().replace(/\s+/g, "-"),
      },
    })
    
    return NextResponse.json(skill)
  } catch (error) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 })
  }
}
