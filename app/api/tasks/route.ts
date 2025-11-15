import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const taskSchema = z.object({
  courseId: z.string(),
  title: z.string().min(1),
  description: z.string().optional(),
  type: z.enum(["ASSIGNMENT", "EXAM", "QUIZ", "PROJECT", "HOMEWORK", "LAB"]),
  status: z.enum(["DRAFT", "PUBLISHED", "CLOSED"]).optional(),
  points: z.number().min(0).optional(),
  dueDate: z.string().datetime().optional(),
  availableFrom: z.string().datetime().optional(),
  availableUntil: z.string().datetime().optional(),
  allowLateSubmission: z.boolean().optional(),
})

export async function GET(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const courseId = searchParams.get("courseId")
    const status = searchParams.get("status")
    const type = searchParams.get("type")

    const where: any = {}

    if (courseId) {
      where.courseId = courseId
    }

    if (status) {
      where.status = status
    }

    if (type) {
      where.type = type
    }

    // Filter by user role
    if (session.user.role === "TEACHER") {
      where.createdBy = session.user.id
    } else if (session.user.role === "STUDENT") {
      where.course = {
        sections: {
          some: {
            enrollments: {
              some: {
                student: {
                  userId: session.user.id,
                },
              },
            },
          },
        },
      }
    }

    const tasks = await prisma.task.findMany({
      where,
      include: {
        course: {
          select: {
            id: true,
            code: true,
            name: true,
            color: true,
          },
        },
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        _count: {
          select: {
            submissions: true,
          },
        },
      },
      orderBy: { dueDate: "asc" },
    })

    return NextResponse.json(tasks)
  } catch (error) {
    console.error("Error fetching tasks:", error)
    return NextResponse.json(
      { error: "Error al obtener tareas" },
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
    const validatedData = taskSchema.parse(body)

    const task = await prisma.task.create({
      data: {
        ...validatedData,
        dueDate: validatedData.dueDate ? new Date(validatedData.dueDate) : null,
        availableFrom: validatedData.availableFrom ? new Date(validatedData.availableFrom) : null,
        availableUntil: validatedData.availableUntil ? new Date(validatedData.availableUntil) : null,
        createdBy: session.user.id,
      },
      include: {
        course: {
          select: {
            id: true,
            code: true,
            name: true,
          },
        },
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos inválidos", details: error.errors },
        { status: 400 }
      )
    }
    console.error("Error creating task:", error)
    return NextResponse.json(
      { error: "Error al crear tarea" },
      { status: 500 }
    )
  }
}
