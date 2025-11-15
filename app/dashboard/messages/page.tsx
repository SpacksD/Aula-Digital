"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Send } from "lucide-react"

export default function MessagesPage() {
  const mockConversations = [
    {
      id: "1",
      name: "Prof. María García",
      lastMessage: "Tu tarea fue excelente, felicitaciones!",
      time: "Hace 2 horas",
      unread: true,
      avatar: null,
    },
    {
      id: "2",
      name: "Director Carlos Rodríguez",
      lastMessage: "Recordatorio sobre la reunión de mañana",
      time: "Hace 5 horas",
      unread: false,
      avatar: null,
    },
    {
      id: "3",
      name: "Estudiante Juan Pérez",
      lastMessage: "Gracias por la retroalimentación",
      time: "Hace 1 día",
      unread: false,
      avatar: null,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mensajes</h1>
          <p className="text-muted-foreground">
            Comunícate con profesores y estudiantes
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Mensaje
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Conversaciones</CardTitle>
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar mensajes..." className="pl-8" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {mockConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className="p-4 hover:bg-muted/50 cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarImage src={conversation.avatar || undefined} />
                      <AvatarFallback>
                        {conversation.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-sm truncate">
                          {conversation.name}
                        </p>
                        {conversation.unread && (
                          <Badge className="h-5">Nuevo</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {conversation.lastMessage}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {conversation.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Selecciona una conversación</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-muted-foreground">
              Selecciona una conversación para ver los mensajes
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
