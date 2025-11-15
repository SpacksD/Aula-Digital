"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function GradesPage() {
  const mockGrades = [
    {
      id: "1",
      course: "Matemáticas I",
      assignment: "Examen Parcial 1",
      score: 92,
      maxScore: 100,
      percentage: 92,
      letterGrade: "A",
      date: "2024-11-01",
    },
    {
      id: "2",
      course: "Física II",
      assignment: "Tarea 3",
      score: 85,
      maxScore: 100,
      percentage: 85,
      letterGrade: "B",
      date: "2024-11-05",
    },
    {
      id: "3",
      course: "Química General",
      assignment: "Laboratorio 2",
      score: 95,
      maxScore: 100,
      percentage: 95,
      letterGrade: "A",
      date: "2024-11-08",
    },
  ]

  const getGradeBadge = (grade: string) => {
    if (grade === "A") return "default"
    if (grade === "B") return "secondary"
    if (grade === "C") return "outline"
    return "destructive"
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Calificaciones</h1>
        <p className="text-muted-foreground">
          Visualiza y gestiona todas las calificaciones
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Promedio General
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">90.7%</div>
            <p className="text-xs text-muted-foreground">+2.5% este mes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Calificaciones A
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">80% del total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Evaluaciones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">Este semestre</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Historial de Calificaciones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockGrades.map((grade) => (
              <div
                key={grade.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="space-y-1">
                  <div className="font-medium">{grade.assignment}</div>
                  <div className="text-sm text-muted-foreground">
                    {grade.course}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(grade.date).toLocaleDateString('es-ES')}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-2xl font-bold">
                      {grade.score}/{grade.maxScore}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {grade.percentage}%
                    </div>
                  </div>
                  <Badge variant={getGradeBadge(grade.letterGrade) as any}>
                    {grade.letterGrade}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
