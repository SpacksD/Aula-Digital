# Documentación de API - Aula Digital

## Autenticación

Todas las rutas de API requieren autenticación excepto las rutas públicas. La autenticación se maneja mediante NextAuth.js con JWT.

### Login
```http
POST /api/auth/signin
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "contraseña"
}
```

## Usuarios

### Listar Usuarios
```http
GET /api/users?page=1&limit=10&role=TEACHER&search=nombre
Authorization: Bearer {token}
```

**Query Parameters:**
- `page` (opcional): Número de página
- `limit` (opcional): Elementos por página
- `role` (opcional): Filtrar por rol
- `search` (opcional): Buscar por nombre o email

**Response:**
```json
{
  "users": [
    {
      "id": "cuid",
      "email": "usuario@ejemplo.com",
      "name": "Nombre Usuario",
      "role": "TEACHER",
      "status": "ACTIVE",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

### Crear Usuario
```http
POST /api/users
Authorization: Bearer {token}
Content-Type: application/json

{
  "email": "nuevo@ejemplo.com",
  "password": "contraseña123",
  "name": "Nombre Completo",
  "role": "TEACHER",
  "status": "ACTIVE"
}
```

### Obtener Usuario
```http
GET /api/users/{id}
Authorization: Bearer {token}
```

### Actualizar Usuario
```http
PATCH /api/users/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Nombre Actualizado",
  "status": "INACTIVE"
}
```

### Eliminar Usuario
```http
DELETE /api/users/{id}
Authorization: Bearer {token}
```

## Cursos

### Listar Cursos
```http
GET /api/courses?status=ACTIVE&search=matematicas
Authorization: Bearer {token}
```

**Query Parameters:**
- `status` (opcional): Filtrar por estado
- `search` (opcional): Buscar por nombre o código

### Crear Curso
```http
POST /api/courses
Authorization: Bearer {token}
Content-Type: application/json

{
  "code": "MAT-101",
  "name": "Matemáticas I",
  "description": "Curso de introducción a las matemáticas",
  "credits": 4,
  "status": "ACTIVE",
  "color": "#3b82f6"
}
```

### Obtener Curso
```http
GET /api/courses/{id}
Authorization: Bearer {token}
```

### Actualizar Curso
```http
PATCH /api/courses/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Matemáticas I - Actualizado",
  "status": "ARCHIVED"
}
```

### Eliminar Curso
```http
DELETE /api/courses/{id}
Authorization: Bearer {token}
```

## Tareas

### Listar Tareas
```http
GET /api/tasks?courseId=xxx&status=PUBLISHED&type=EXAM
Authorization: Bearer {token}
```

**Query Parameters:**
- `courseId` (opcional): Filtrar por curso
- `status` (opcional): Filtrar por estado
- `type` (opcional): Filtrar por tipo

### Crear Tarea
```http
POST /api/tasks
Authorization: Bearer {token}
Content-Type: application/json

{
  "courseId": "course-id",
  "title": "Examen Parcial 1",
  "description": "Primer examen del semestre",
  "type": "EXAM",
  "status": "PUBLISHED",
  "points": 100,
  "dueDate": "2024-12-31T23:59:59.000Z",
  "allowLateSubmission": false
}
```

## Calificaciones

### Listar Calificaciones
```http
GET /api/grades?studentId=xxx&courseId=xxx
Authorization: Bearer {token}
```

### Crear Calificación
```http
POST /api/grades
Authorization: Bearer {token}
Content-Type: application/json

{
  "studentId": "student-id",
  "submissionId": "submission-id",
  "title": "Examen Parcial 1",
  "score": 92,
  "maxScore": 100,
  "comments": "Excelente trabajo"
}
```

## Mensajes

### Listar Mensajes
```http
GET /api/messages?receiverId=xxx
Authorization: Bearer {token}
```

### Enviar Mensaje
```http
POST /api/messages
Authorization: Bearer {token}
Content-Type: application/json

{
  "receiverId": "user-id",
  "subject": "Asunto del mensaje",
  "content": "Contenido del mensaje"
}
```

## Recursos

### Listar Recursos
```http
GET /api/resources?courseId=xxx&type=DOCUMENT
Authorization: Bearer {token}
```

### Subir Recurso
```http
POST /api/resources
Authorization: Bearer {token}
Content-Type: multipart/form-data

{
  "file": [archivo],
  "title": "Documento de clase",
  "description": "Material de estudio",
  "courseId": "course-id",
  "type": "DOCUMENT"
}
```

## Códigos de Estado HTTP

- `200 OK`: Solicitud exitosa
- `201 Created`: Recurso creado exitosamente
- `400 Bad Request`: Datos inválidos
- `401 Unauthorized`: No autenticado
- `403 Forbidden`: No autorizado
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error del servidor

## Manejo de Errores

Todas las respuestas de error siguen este formato:

```json
{
  "error": "Mensaje de error descriptivo",
  "details": {
    "campo": ["Error específico del campo"]
  }
}
```

## Rate Limiting

- Por defecto: 100 requests por minuto por IP
- Endpoints de autenticación: 5 requests por minuto
- Endpoints de subida de archivos: 10 requests por minuto

## Paginación

Las respuestas paginadas incluyen metadatos:

```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

## Webhooks

(Futuro) El sistema soportará webhooks para eventos importantes:

- Usuario creado
- Tarea asignada
- Calificación publicada
- Mensaje recibido
