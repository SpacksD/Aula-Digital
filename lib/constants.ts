import { UserRole, UserStatus, CourseStatus, TaskType, TaskStatus, AttendanceStatus, ResourceType, NotificationType } from "@prisma/client"

// Roles con permisos administrativos
export const ADMIN_ROLES: UserRole[] = ["SUPER_ADMIN", "ADMIN", "DIRECTOR"]

// Roles con permisos de enseñanza
export const TEACHER_ROLES: UserRole[] = [...ADMIN_ROLES, "TEACHER"]

// Roles que pueden crear contenido
export const CONTENT_CREATOR_ROLES: UserRole[] = TEACHER_ROLES

// Traducciones de roles
export const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: "Super Administrador",
  ADMIN: "Administrador",
  DIRECTOR: "Director",
  TEACHER: "Profesor",
  STUDENT: "Estudiante",
  PARENT: "Padre/Tutor",
  STAFF: "Personal",
}

// Traducciones de estados de usuario
export const STATUS_LABELS: Record<UserStatus, string> = {
  ACTIVE: "Activo",
  INACTIVE: "Inactivo",
  SUSPENDED: "Suspendido",
  PENDING: "Pendiente",
}

// Traducciones de estados de curso
export const COURSE_STATUS_LABELS: Record<CourseStatus, string> = {
  DRAFT: "Borrador",
  ACTIVE: "Activo",
  ARCHIVED: "Archivado",
  COMPLETED: "Completado",
}

// Traducciones de tipos de tarea
export const TASK_TYPE_LABELS: Record<TaskType, string> = {
  ASSIGNMENT: "Asignación",
  EXAM: "Examen",
  QUIZ: "Quiz",
  PROJECT: "Proyecto",
  HOMEWORK: "Tarea",
  LAB: "Laboratorio",
}

// Traducciones de estados de tarea
export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  DRAFT: "Borrador",
  PUBLISHED: "Publicado",
  CLOSED: "Cerrado",
}

// Traducciones de tipos de recurso
export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  DOCUMENT: "Documento",
  VIDEO: "Video",
  AUDIO: "Audio",
  IMAGE: "Imagen",
  LINK: "Enlace",
  PRESENTATION: "Presentación",
  SPREADSHEET: "Hoja de Cálculo",
  OTHER: "Otro",
}

// Configuración de paginación
export const DEFAULT_PAGE_SIZE = 10
export const MAX_PAGE_SIZE = 100

// Límites de archivos
export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10 MB
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"]
export const ALLOWED_DOCUMENT_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
]

// Configuración de seguridad
export const MIN_PASSWORD_LENGTH = 8
export const MAX_LOGIN_ATTEMPTS = 5
export const LOCKOUT_DURATION = 15 * 60 * 1000 // 15 minutos

// Rate limiting
export const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minuto
export const RATE_LIMIT_MAX_REQUESTS = 100
export const RATE_LIMIT_AUTH_MAX_REQUESTS = 5
