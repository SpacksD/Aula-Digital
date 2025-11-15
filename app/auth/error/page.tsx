import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AuthError() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-red-600">Error de Autenticación</CardTitle>
          <CardDescription>
            Ocurrió un error al intentar iniciar sesión
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-600">
            Por favor, verifica tus credenciales e intenta nuevamente.
          </p>
          <Button asChild className="w-full">
            <Link href="/auth/login">
              Volver a Intentar
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
