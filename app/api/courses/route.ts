import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const courseSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  credits: z.number().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED", "COMPLETED"]).optional(),
  color: z.string().optional(),
  imageUrl: z.string().optional(),
})

export async function GET(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const status = searchParams.get("status")
    const search = searchParams.get("search")

    const where: any = {}

    if (status) {
      where.status = status
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { code: { contains: search, mode: "insensitive" } },
      ]
    }

    // Filter by user role
    if (session.user.role === "TEACHER") {
      where.teachers = {
        some: {
          teacher: {
            userId: session.user.id,
          },
        },
      }
    } else if (session.user.role === "STUDENT") {
      where.sections = {
        some: {
          enrollments: {
            some: {
              student: {
                userId: session.user.id,
              },
            },
          },
        },
      }
    }

    const courses = await prisma.course.findMany({
      where,
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        teachers: {
          include: {
            teacher: {
              include: {
                user: {
                  select: {
                    id: true,
                    name: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
        sections: {
          include: {
            _count: {
              select: {
                enrollments: true,
              },
            },
          },
        },
        _count: {
          select: {
            tasks: true,
            resources: true,
            announcements: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(courses)
  } catch (error) {
    console.error("Error fetching courses:", error)
    return NextResponse.json(
      { error: "Error al obtener cursos" },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user || !["SUPER_ADMIN", "ADMIN", "DIRECTOR", "TEACHER"].includes(session.user.role)) {
      return NextResponse.json({ error: "No autorizado" }, { status: 403 })
    }

    const body = await req.json()
    const validatedData = courseSchema.parse(body)

    // Check if course code already exists
    const existingCourse = await prisma.course.findUnique({
      where: { code: validatedData.code },
    })

    if (existingCourse) {
      return NextResponse.json(
        { error: "El código del curso ya está en uso" },
        { status: 400 }
      )
    }

    const course = await prisma.course.create({
      data: {
        ...validatedData,
        createdBy: session.user.id,
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(course, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos inválidos", details: error.errors },
        { status: 400 }
      )
    }
    console.error("Error creating course:", error)
    return NextResponse.json(
      { error: "Error al crear curso" },
      { status: 500 }
    )
  }
}
