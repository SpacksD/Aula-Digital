import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { prisma } from "./prisma"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatDateTime(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export async function generateUniqueStudentCode(): Promise<string> {
  const year = new Date().getFullYear()
  let attempts = 0
  const maxAttempts = 10

  while (attempts < maxAttempts) {
    const random = Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0")
    const code = `EST-${year}-${random}`

    const existing = await prisma.student.findUnique({
      where: { studentCode: code },
    })

    if (!existing) {
      return code
    }

    attempts++
  }

  // Si no se encuentra un código único después de 10 intentos,
  // usar timestamp para garantizar unicidad
  const timestamp = Date.now().toString().slice(-4)
  return `EST-${year}-${timestamp}`
}

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, "") // Remover < y > para prevenir XSS básico
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }

    if (timeout) {
      clearTimeout(timeout)
    }
    timeout = setTimeout(later, wait)
  }
}
