import { auth } from "@/auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, ClipboardList, GraduationCap } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()

  const stats = [
    {
      title: "Total Usuarios",
      value: "1,234",
      icon: Users,
      description: "+20.1% desde el mes pasado",
    },
    {
      title: "Cursos Activos",
      value: "45",
      icon: BookOpen,
      description: "12 cursos nuevos este mes",
    },
    {
      title: "Tareas Pendientes",
      value: "128",
      icon: ClipboardList,
      description: "23 vencen esta semana",
    },
    {
      title: "Promedio General",
      value: "85.2%",
      icon: GraduationCap,
      description: "+2.5% desde el mes pasado",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Bienvenido, {session?.user?.name}
        </h1>
        <p className="text-muted-foreground">
          Aquí está el resumen de tu actividad
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Nueva tarea asignada
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Matemáticas I - Ejercicios de cálculo
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">
                  Hace 2 horas
                </div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Calificación publicada
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Física II - Examen parcial: 92/100
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">
                  Hace 5 horas
                </div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Nuevo anuncio
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Recordatorio: Entrega de proyectos finales
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">
                  Hace 1 día
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Próximas Entregas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Proyecto Final
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Vence en 2 días
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Tarea de Programación
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Vence en 5 días
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Ensayo de Historia
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Vence en 1 semana
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
