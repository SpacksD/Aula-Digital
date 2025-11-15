"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, FileText, Video, Image, Link as LinkIcon, Download } from "lucide-react"

export default function LibraryPage() {
  const mockResources = [
    {
      id: "1",
      title: "Introducción a Cálculo Diferencial",
      type: "DOCUMENT",
      course: "Matemáticas I",
      fileSize: "2.5 MB",
      downloads: 45,
      uploadedAt: "2024-11-01",
    },
    {
      id: "2",
      title: "Video Tutorial - Derivadas",
      type: "VIDEO",
      course: "Matemáticas I",
      fileSize: "125 MB",
      downloads: 78,
      uploadedAt: "2024-11-05",
    },
    {
      id: "3",
      title: "Leyes de Newton - Presentación",
      type: "PRESENTATION",
      course: "Física II",
      fileSize: "8.3 MB",
      downloads: 32,
      uploadedAt: "2024-11-08",
    },
    {
      id: "4",
      title: "Tabla Periódica Interactiva",
      type: "LINK",
      course: "Química General",
      fileSize: "-",
      downloads: 156,
      uploadedAt: "2024-11-10",
    },
  ]

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "DOCUMENT":
        return <FileText className="h-5 w-5" />
      case "VIDEO":
        return <Video className="h-5 w-5" />
      case "IMAGE":
        return <Image className="h-5 w-5" />
      case "LINK":
        return <LinkIcon className="h-5 w-5" />
      default:
        return <FileText className="h-5 w-5" />
    }
  }

  const getTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      DOCUMENT: "Documento",
      VIDEO: "Video",
      AUDIO: "Audio",
      IMAGE: "Imagen",
      LINK: "Enlace",
      PRESENTATION: "Presentación",
      SPREADSHEET: "Hoja de Cálculo",
      OTHER: "Otro",
    }
    return types[type] || type
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Biblioteca Digital</h1>
          <p className="text-muted-foreground">
            Recursos y materiales educativos
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Subir Recurso
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar recursos..." className="pl-8" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockResources.map((resource) => (
              <Card key={resource.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      {getResourceIcon(resource.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium mb-1 truncate">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {resource.course}
                      </p>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">
                          {getTypeLabel(resource.type)}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {resource.fileSize}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {resource.downloads} descargas
                        </span>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
