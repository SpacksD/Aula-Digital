# Aula Digital - Sistema de Gestión de Aprendizaje (LMS)

[![Next.js](https://img.shields.io/badge/Next.js-14+-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5+-brightgreen)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16+-blue)](https://www.postgresql.org/)

Plataforma educativa integral diseñada para facilitar la gestión académica, comunicación y aprendizaje entre docentes, estudiantes, padres y personal administrativo.

## Características Principales

- **Gestión Académica Completa**: Cursos, tareas, evaluaciones y calificaciones
- **Sistema de Roles Granular**: Super Admin, Director, Docente, Estudiante, Padre, Personal
- **Comunicación Integrada**: Mensajería y notificaciones en tiempo real
- **Biblioteca Digital**: Repositorio centralizado de recursos educativos
- **Portal para Padres**: Seguimiento del progreso académico de los estudiantes
- **Reportes y Analytics**: Análisis en tiempo real del rendimiento
- **Responsive Design**: Aplicación web totalmente responsive

## Stack Tecnológico

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Componentes UI**: shadcn/ui + Radix UI
- **Estado**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Formularios**: React Hook Form + Zod
- **Iconos**: Lucide React

### Backend
- **Runtime**: Node.js 20 LTS
- **Framework**: Next.js API Routes
- **ORM**: Prisma
- **Autenticación**: NextAuth.js (Auth.js)
- **Validación**: Zod

### Base de Datos
- **Principal**: PostgreSQL 16
- **Cache**: Redis 7
- **Storage**: MinIO (S3-compatible)

### DevOps
- **Containerización**: Docker + Docker Compose
- **Reverse Proxy**: Nginx (para producción)

## Requisitos Previos

- Node.js 20 o superior
- Docker y Docker Compose (recomendado)
- PostgreSQL 16 (si no usas Docker)
- npm o yarn

## Instalación y Configuración

### Opción 1: Con Docker (Recomendado)

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd Aula-Digital
```

2. **Configurar variables de entorno**
```bash
cp .env.example .env
# Edita el archivo .env con tus configuraciones
```

3. **Iniciar los servicios con Docker Compose**
```bash
docker-compose up -d
```

4. **Ejecutar migraciones de base de datos**
```bash
docker-compose exec app npx prisma migrate dev
```

5. **Poblar la base de datos con datos de prueba**
```bash
docker-compose exec app npm run db:seed
```

6. **Acceder a la aplicación**
- Aplicación: http://localhost:3000
- MinIO Console: http://localhost:9001

### Opción 2: Instalación Local

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd Aula-Digital
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
# Edita el archivo .env con tus configuraciones
```

4. **Configurar PostgreSQL**
Asegúrate de tener PostgreSQL instalado y crea una base de datos:
```sql
CREATE DATABASE aula_digital;
```

5. **Ejecutar migraciones de Prisma**
```bash
npm run db:migrate
```

6. **Poblar la base de datos**
```bash
npm run db:seed
```

7. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

8. **Acceder a la aplicación**
Abre http://localhost:3000 en tu navegador

## Credenciales de Prueba

Después de ejecutar el seed, puedes usar estas credenciales para acceder:

| Rol | Email | Contraseña |
|-----|-------|------------|
| Super Admin | admin@auladigital.com | admin123 |
| Director | director@auladigital.com | director123 |
| Profesor | profesor@auladigital.com | teacher123 |
| Estudiante | estudiante@auladigital.com | student123 |
| Padre | padre@auladigital.com | parent123 |

## Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Iniciar servidor de desarrollo
npm run build            # Compilar para producción
npm run start            # Iniciar servidor de producción
npm run lint             # Ejecutar linter

# Base de datos
npm run db:push          # Sincronizar esquema con la base de datos
npm run db:migrate       # Crear y ejecutar migraciones
npm run db:studio        # Abrir Prisma Studio
npm run db:seed          # Poblar base de datos con datos de prueba
```

## Estructura del Proyecto

```
Aula-Digital/
├── app/                      # Aplicación Next.js (App Router)
│   ├── api/                  # API Routes
│   │   ├── auth/             # Autenticación
│   │   ├── users/            # Gestión de usuarios
│   │   ├── courses/          # Gestión de cursos
│   │   ├── tasks/            # Tareas y evaluaciones
│   │   └── ...
│   ├── auth/                 # Páginas de autenticación
│   ├── dashboard/            # Dashboard principal
│   │   ├── users/            # Gestión de usuarios
│   │   ├── courses/          # Gestión de cursos
│   │   ├── tasks/            # Tareas
│   │   ├── grades/           # Calificaciones
│   │   ├── messages/         # Mensajería
│   │   └── library/          # Biblioteca digital
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Página de inicio
├── components/               # Componentes reutilizables
│   ├── ui/                   # Componentes UI base
│   └── dashboard/            # Componentes del dashboard
├── lib/                      # Utilidades y configuraciones
│   ├── prisma.ts             # Cliente de Prisma
│   └── utils.ts              # Funciones utilitarias
├── prisma/                   # Esquema y migraciones de Prisma
│   ├── schema.prisma         # Definición del esquema
│   └── seed.ts               # Datos de prueba
├── public/                   # Archivos estáticos
├── types/                    # Tipos de TypeScript
├── auth.ts                   # Configuración de NextAuth
├── middleware.ts             # Middleware de Next.js
├── docker-compose.yml        # Configuración de Docker Compose
└── package.json              # Dependencias del proyecto
```

## Módulos del Sistema

### 1. Gestión de Usuarios
- CRUD completo de usuarios
- Roles y permisos granulares
- Perfiles específicos por rol (Docente, Estudiante, Padre)

### 2. Cursos y Secciones
- Creación y gestión de cursos
- Asignación de docentes
- Organización por secciones
- Inscripción de estudiantes

### 3. Tareas y Evaluaciones
- Diferentes tipos de tareas (Asignación, Examen, Quiz, Proyecto)
- Fechas de entrega y disponibilidad
- Sistema de entregas
- Calificación automática y manual

### 4. Calificaciones
- Registro de calificaciones
- Cálculo de promedios
- Reportes de rendimiento
- Historial académico

### 5. Mensajería
- Comunicación entre usuarios
- Notificaciones en tiempo real
- Historial de conversaciones

### 6. Biblioteca Digital
- Almacenamiento de recursos
- Clasificación por tipo (documentos, videos, enlaces)
- Control de acceso por curso

### 7. Asistencia
- Registro de asistencia
- Estados (Presente, Ausente, Tarde, Excusa)
- Reportes de asistencia

### 8. Reportes y Analytics
- Dashboards por rol
- Estadísticas de rendimiento
- Exportación de datos

## Roles y Permisos

### Super Administrador
- Acceso total al sistema
- Configuración global
- Gestión de todos los usuarios

### Director/Coordinador
- Gestión de docentes y personal
- Configuración académica
- Reportes institucionales

### Docente
- Gestión de cursos asignados
- Creación de tareas y evaluaciones
- Calificación de estudiantes
- Comunicación con estudiantes y padres

### Estudiante
- Acceso a materiales
- Entrega de tareas
- Visualización de calificaciones
- Participación en foros

### Padre/Tutor
- Seguimiento de progreso académico
- Visualización de calificaciones
- Comunicación con docentes

### Personal Administrativo
- Gestión de matrículas
- Reportes administrativos
- Generación de certificados

## Seguridad

- Autenticación basada en JWT con NextAuth.js
- Passwords hasheados con bcryptjs
- Middleware de autorización por roles
- Validación de datos con Zod
- Protección CSRF
- Headers de seguridad configurados

## Testing

```bash
# Ejecutar tests (cuando estén configurados)
npm test

# Ejecutar tests en modo watch
npm test:watch

# Generar reporte de cobertura
npm test:coverage
```

## Despliegue

### Producción con Docker

```bash
# Construir imagen de producción
docker build -t aula-digital .

# Ejecutar contenedor
docker run -p 3000:3000 aula-digital
```

### Despliegue en Vercel

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Despliega automáticamente en cada push

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la licencia MIT.

## Soporte

Para soporte y preguntas:
- Email: support@auladigital.com
- Documentación: [Ver docs](./docs)
- Issues: [GitHub Issues](./issues)

## Roadmap

- [ ] App móvil nativa (React Native)
- [ ] Integración con videoconferencias (Zoom/Google Meet)
- [ ] Gamificación
- [ ] IA para recomendaciones personalizadas
- [ ] Sistema de pagos integrado
- [ ] Generación automática de certificados
- [ ] Multi-idioma (i18n)
- [ ] Modo offline (PWA)

## Créditos

Desarrollado con ❤️ usando Next.js, Prisma y tecnologías modernas de desarrollo web.
