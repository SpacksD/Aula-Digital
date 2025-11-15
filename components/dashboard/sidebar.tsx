"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  BookOpen,
  ClipboardList,
  GraduationCap,
  MessageSquare,
  Library,
  BarChart3,
  Settings,
  Calendar
} from "lucide-react"

interface SidebarProps {
  role: string
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()

  const navigationItems = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      roles: ["SUPER_ADMIN", "ADMIN", "DIRECTOR", "TEACHER", "STUDENT", "PARENT", "STAFF"]
    },
    {
      title: "Usuarios",
      href: "/dashboard/users",
      icon: Users,
      roles: ["SUPER_ADMIN", "ADMIN", "DIRECTOR", "STAFF"]
    },
    {
      title: "Cursos",
      href: "/dashboard/courses",
      icon: BookOpen,
      roles: ["SUPER_ADMIN", "ADMIN", "DIRECTOR", "TEACHER", "STUDENT"]
    },
    {
      title: "Tareas",
      href: "/dashboard/tasks",
      icon: ClipboardList,
      roles: ["TEACHER", "STUDENT"]
    },
    {
      title: "Calificaciones",
      href: "/dashboard/grades",
      icon: GraduationCap,
      roles: ["TEACHER", "STUDENT", "PARENT"]
    },
    {
      title: "Mensajes",
      href: "/dashboard/messages",
      icon: MessageSquare,
      roles: ["SUPER_ADMIN", "ADMIN", "DIRECTOR", "TEACHER", "STUDENT", "PARENT"]
    },
    {
      title: "Biblioteca",
      href: "/dashboard/library",
      icon: Library,
      roles: ["SUPER_ADMIN", "ADMIN", "DIRECTOR", "TEACHER", "STUDENT"]
    },
    {
      title: "Asistencia",
      href: "/dashboard/attendance",
      icon: Calendar,
      roles: ["TEACHER", "STUDENT", "PARENT"]
    },
    {
      title: "Reportes",
      href: "/dashboard/reports",
      icon: BarChart3,
      roles: ["SUPER_ADMIN", "ADMIN", "DIRECTOR", "TEACHER"]
    },
    {
      title: "Configuración",
      href: "/dashboard/settings",
      icon: Settings,
      roles: ["SUPER_ADMIN", "ADMIN", "DIRECTOR"]
    },
  ]

  const filteredItems = navigationItems.filter(item =>
    item.roles.includes(role)
  )

  return (
    <div className="pb-12 w-64">
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="mb-4 px-4">
            <h2 className="text-2xl font-bold text-primary">Aula Digital</h2>
          </div>
          <div className="space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent hover:text-accent-foreground",
                    pathname === item.href
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.title}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
