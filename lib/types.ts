import { Prisma } from "@prisma/client"

// Tipos para where clauses de Prisma
export type UserWhereInput = Prisma.UserWhereInput
export type CourseWhereInput = Prisma.CourseWhereInput
export type TaskWhereInput = Prisma.TaskWhereInput
export type GradeWhereInput = Prisma.GradeWhereInput

// Tipos para select de Prisma
export type UserSelect = Prisma.UserSelect
export type CourseSelect = Prisma.CourseSelect

// Tipos de respuesta de API
export interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

// Tipos de sesión extendidos
export interface ExtendedUser {
  id: string
  email: string
  name: string
  role: string
  avatar?: string | null
}

// Tipos de formularios
export interface LoginFormData {
  email: string
  password: string
}

export interface CreateUserFormData {
  email: string
  password?: string
  name: string
  firstName?: string
  lastName?: string
  role: string
  status?: string
  phone?: string
}

export interface CreateCourseFormData {
  code: string
  name: string
  description?: string
  credits?: number
  status?: string
  color?: string
  imageUrl?: string
}

export interface CreateTaskFormData {
  courseId: string
  title: string
  description?: string
  type: string
  status?: string
  points?: number
  dueDate?: string
  availableFrom?: string
  availableUntil?: string
  allowLateSubmission?: boolean
}

// Tipos de error
export interface ApiError {
  message: string
  code?: string
  details?: any
}

// Tipos para estadísticas
export interface DashboardStats {
  totalUsers?: number
  totalCourses?: number
  totalTasks?: number
  averageGrade?: number
}
