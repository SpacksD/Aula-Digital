import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Aula Digital
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Sistema de Gestión de Aprendizaje - Plataforma Educativa Integral
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-lg font-semibold mb-2">Gestión Académica</h3>
            <p className="text-gray-600 text-sm">
              Cursos, tareas, evaluaciones y calificaciones centralizadas
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-lg font-semibold mb-2">Comunicación</h3>
            <p className="text-gray-600 text-sm">
              Mensajería integrada y notificaciones en tiempo real
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-lg font-semibold mb-2">Analytics</h3>
            <p className="text-gray-600 text-sm">
              Reportes y seguimiento del rendimiento académico
            </p>
          </div>
        </div>
        <div className="space-x-4">
          <Link
            href="/auth/login"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Iniciar Sesión
          </Link>
          <Link
            href="/dashboard"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors border border-blue-600"
          >
            Ver Demo
          </Link>
        </div>
      </div>
    </div>
  )
}
