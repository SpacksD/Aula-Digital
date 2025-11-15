"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Calendar, Clock } from "lucide-react"
import { formatDate } from "@/lib/utils"

interface Task {
  id: string
  title: string
  type: string
  status: string
  points: number
  dueDate: string | null
  course: {
    id: string
    code: string
    name: string
    color: string | null
  }
  _count: {
    submissions: number
  }
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await fetch("/api/tasks")
      const data = await response.json()

      if (response.ok) {
        setTasks(data)
      }
    } catch (error) {
      console.error("Error fetching tasks:", error)
    } finally {
      setLoading(false)
    }
  }

  const getTypeBadge = (type: string) => {
    const types: Record<string, { label: string; variant: any }> = {
      ASSIGNMENT: { label: "Asignación", variant: "default" },
      EXAM: { label: "Examen", variant: "destructive" },
      QUIZ: { label: "Quiz", variant: "secondary" },
      PROJECT: { label: "Proyecto", variant: "default" },
      HOMEWORK: { label: "Tarea", variant: "outline" },
      LAB: { label: "Laboratorio", variant: "outline" },
    }
    return types[type] || { label: type, variant: "outline" }
  }

  const getStatusBadge = (status: string) => {
    const statuses: Record<string, { label: string; variant: any }> = {
      DRAFT: { label: "Borrador", variant: "secondary" },
      PUBLISHED: { label: "Publicado", variant: "default" },
      CLOSED: { label: "Cerrado", variant: "outline" },
    }
    return statuses[status] || { label: status, variant: "outline" }
  }

  const isOverdue = (dueDate: string | null) => {
    if (!dueDate) return false
    return new Date(dueDate) < new Date()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tareas</h1>
          <p className="text-muted-foreground">
            Gestiona tareas, exámenes y evaluaciones
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nueva Tarea
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-8">Cargando tareas...</div>
      ) : tasks.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8 text-muted-foreground">
              No se encontraron tareas
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {tasks.map((task) => {
            const typeBadge = getTypeBadge(task.type)
            const statusBadge = getStatusBadge(task.status)
            const overdue = task.dueDate && isOverdue(task.dueDate)

            return (
              <Card key={task.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{task.title}</CardTitle>
                        <Badge variant={typeBadge.variant}>
                          {typeBadge.label}
                        </Badge>
                        <Badge variant={statusBadge.variant}>
                          {statusBadge.label}
                        </Badge>
                        {overdue && (
                          <Badge variant="destructive">Vencida</Badge>
                        )}
                      </div>
                      <CardDescription className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: task.course.color || "#3b82f6",
                          }}
                        />
                        {task.course.code} - {task.course.name}
                      </CardDescription>
                    </div>
                    <div className="text-right text-sm">
                      <div className="font-semibold text-primary">
                        {task.points} pts
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    {task.dueDate && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Vence: {formatDate(task.dueDate)}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{task._count.submissions} entregas</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
