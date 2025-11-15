# Inicio Rápido - Aula Digital

## Opción 1: Inicio Rápido con Docker (Recomendado)

```bash
# 1. Clonar repositorio
git clone <repository-url>
cd Aula-Digital

# 2. Iniciar servicios
docker-compose up -d

# 3. Esperar a que los servicios estén listos (30-60 segundos)

# 4. Ejecutar migraciones
docker-compose exec app npx prisma migrate dev

# 5. Poblar base de datos
docker-compose exec app npm run db:seed

# 6. Acceder a la aplicación
# http://localhost:3000
```

## Opción 2: Desarrollo Local

```bash
# 1. Clonar repositorio
git clone <repository-url>
cd Aula-Digital

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Edita .env con tus configuraciones

# 4. Iniciar PostgreSQL (asume que ya está instalado)
# Crear base de datos: CREATE DATABASE aula_digital;

# 5. Generar cliente Prisma
npx prisma generate

# 6. Ejecutar migraciones
npm run db:migrate

# 7. Poblar base de datos
npm run db:seed

# 8. Iniciar servidor de desarrollo
npm run dev

# 9. Acceder a la aplicación
# http://localhost:3000
```

## Credenciales de Prueba

Después del seed, usa estas credenciales:

- **Admin**: admin@auladigital.com / admin123
- **Director**: director@auladigital.com / director123
- **Profesor**: profesor@auladigital.com / teacher123
- **Estudiante**: estudiante@auladigital.com / student123
- **Padre**: padre@auladigital.com / parent123

## Comandos Útiles

```bash
# Desarrollo
npm run dev              # Iniciar servidor de desarrollo
npm run build            # Construir para producción
npm run start            # Iniciar servidor de producción

# Base de datos
npm run db:push          # Sincronizar esquema (dev)
npm run db:migrate       # Crear migración
npm run db:studio        # Abrir Prisma Studio
npm run db:seed          # Poblar BD con datos de prueba

# Docker
docker-compose up -d     # Iniciar servicios
docker-compose down      # Detener servicios
docker-compose logs app  # Ver logs de la app
```

## Estructura Básica

```
Aula-Digital/
├── app/                 # Aplicación Next.js
│   ├── api/             # API Routes
│   ├── auth/            # Autenticación
│   └── dashboard/       # Dashboard principal
├── components/          # Componentes React
├── lib/                 # Utilidades
├── prisma/              # Base de datos
├── docs/                # Documentación
└── docker-compose.yml   # Configuración Docker
```

## Siguientes Pasos

1. **Explorar el Dashboard**: Inicia sesión y explora las diferentes vistas
2. **Leer la Documentación**: Revisa `/docs/USER_GUIDE.md` y `/docs/API.md`
3. **Personalizar**: Modifica los archivos según tus necesidades
4. **Desarrollar**: Añade nuevas funcionalidades

## Problemas Comunes

### Error de conexión a la base de datos
- Verifica que PostgreSQL esté corriendo
- Revisa las credenciales en `.env`
- Asegúrate de que el puerto 5432 esté disponible

### Error al generar Prisma client
- Ejecuta `npx prisma generate` manualmente
- Limpia node_modules y reinstala: `rm -rf node_modules && npm install`

### Error de autenticación
- Verifica que `NEXTAUTH_SECRET` esté configurado en `.env`
- Limpia las cookies del navegador

## Soporte

- Documentación: `/docs`
- Issues: GitHub Issues
- Email: support@auladigital.com
