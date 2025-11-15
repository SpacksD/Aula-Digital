import { PrismaClient, UserRole, UserStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...')

  // Crear usuario Super Admin
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@auladigital.com' },
    update: {},
    create: {
      email: 'admin@auladigital.com',
      password: adminPassword,
      name: 'Super Administrador',
      firstName: 'Super',
      lastName: 'Administrador',
      role: UserRole.SUPER_ADMIN,
      status: UserStatus.ACTIVE,
    },
  })

  console.log('✅ Super Admin creado:', admin.email)

  // Crear usuario Director
  const directorPassword = await bcrypt.hash('director123', 10)
  const director = await prisma.user.upsert({
    where: { email: 'director@auladigital.com' },
    update: {},
    create: {
      email: 'director@auladigital.com',
      password: directorPassword,
      name: 'Director Académico',
      firstName: 'Carlos',
      lastName: 'Rodríguez',
      role: UserRole.DIRECTOR,
      status: UserStatus.ACTIVE,
    },
  })

  console.log('✅ Director creado:', director.email)

  // Crear usuario Docente
  const teacherPassword = await bcrypt.hash('teacher123', 10)
  const teacher = await prisma.user.upsert({
    where: { email: 'profesor@auladigital.com' },
    update: {},
    create: {
      email: 'profesor@auladigital.com',
      password: teacherPassword,
      name: 'María García',
      firstName: 'María',
      lastName: 'García',
      role: UserRole.TEACHER,
      status: UserStatus.ACTIVE,
      teacherProfile: {
        create: {
          specialty: 'Matemáticas',
          bio: 'Profesora de matemáticas con 10 años de experiencia',
          hireDate: new Date('2015-01-15'),
        },
      },
    },
  })

  console.log('✅ Profesor creado:', teacher.email)

  // Crear usuario Estudiante
  const studentPassword = await bcrypt.hash('student123', 10)
  const student = await prisma.user.upsert({
    where: { email: 'estudiante@auladigital.com' },
    update: {},
    create: {
      email: 'estudiante@auladigital.com',
      password: studentPassword,
      name: 'Juan Pérez',
      firstName: 'Juan',
      lastName: 'Pérez',
      role: UserRole.STUDENT,
      status: UserStatus.ACTIVE,
      studentProfile: {
        create: {
          studentCode: 'EST-2024-001',
          gradeLevel: '10',
          academicStatus: 'Regular',
        },
      },
    },
  })

  console.log('✅ Estudiante creado:', student.email)

  // Crear usuario Padre
  const parentPassword = await bcrypt.hash('parent123', 10)
  const parent = await prisma.user.upsert({
    where: { email: 'padre@auladigital.com' },
    update: {},
    create: {
      email: 'padre@auladigital.com',
      password: parentPassword,
      name: 'Roberto Pérez',
      firstName: 'Roberto',
      lastName: 'Pérez',
      role: UserRole.PARENT,
      status: UserStatus.ACTIVE,
      parentProfile: {
        create: {
          relationship: 'Padre',
          occupation: 'Ingeniero',
        },
      },
    },
  })

  console.log('✅ Padre creado:', parent.email)

  // Crear curso de ejemplo
  const course = await prisma.course.create({
    data: {
      code: 'MAT-101',
      name: 'Matemáticas I',
      description: 'Curso de introducción a las matemáticas',
      credits: 4,
      status: 'ACTIVE',
      color: '#3b82f6',
      createdBy: teacher.id,
    },
  })

  console.log('✅ Curso creado:', course.name)

  // Crear período académico
  const academicPeriod = await prisma.academicPeriod.create({
    data: {
      name: 'Primer Semestre 2024',
      year: 2024,
      semester: '1',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-06-30'),
      isActive: true,
    },
  })

  console.log('✅ Período académico creado:', academicPeriod.name)

  console.log('🎉 Seed completado exitosamente!')
  console.log('\n📝 Credenciales de acceso:')
  console.log('Super Admin: admin@auladigital.com / admin123')
  console.log('Director: director@auladigital.com / director123')
  console.log('Profesor: profesor@auladigital.com / teacher123')
  console.log('Estudiante: estudiante@auladigital.com / student123')
  console.log('Padre: padre@auladigital.com / parent123')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
