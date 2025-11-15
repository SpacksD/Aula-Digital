# Guía de Contribución

Gracias por tu interés en contribuir a Aula Digital. Esta guía te ayudará a comenzar.

## Código de Conducta

- Sé respetuoso con todos los colaboradores
- Acepta críticas constructivas
- Enfócate en lo mejor para la comunidad
- Muestra empatía hacia otros miembros

## Cómo Contribuir

### Reportar Bugs

1. Verifica que el bug no haya sido reportado anteriormente
2. Abre un nuevo issue con:
   - Descripción clara del problema
   - Pasos para reproducirlo
   - Comportamiento esperado vs actual
   - Screenshots si es aplicable
   - Información del ambiente (OS, navegador, etc.)

### Sugerir Mejoras

1. Abre un issue describiendo la mejora
2. Explica por qué sería útil
3. Proporciona ejemplos si es posible

### Pull Requests

1. **Fork** el repositorio
2. **Crea** una rama desde `main`:
   ```bash
   git checkout -b feature/mi-nueva-caracteristica
   ```
3. **Desarrolla** tu feature siguiendo las guías de estilo
4. **Prueba** tus cambios localmente
5. **Commit** tus cambios:
   ```bash
   git commit -m "feat: descripción de la característica"
   ```
6. **Push** a tu fork:
   ```bash
   git push origin feature/mi-nueva-caracteristica
   ```
7. **Abre** un Pull Request

## Guías de Estilo

### TypeScript/JavaScript

- Usa TypeScript para todo código nuevo
- Sigue las reglas de ESLint configuradas
- Nombres descriptivos para variables y funciones
- Comenta código complejo

```typescript
// Bueno
const calculateStudentAverage = (grades: number[]): number => {
  return grades.reduce((sum, grade) => sum + grade, 0) / grades.length
}

// Malo
const calc = (g: number[]) => g.reduce((s, x) => s + x, 0) / g.length
```

### React Components

- Usa functional components con hooks
- Mantén componentes pequeños y reutilizables
- Props bien tipados con TypeScript

```typescript
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
}

export const Button = ({ label, onClick, variant = 'primary' }: ButtonProps) => {
  return <button onClick={onClick}>{label}</button>
}
```

### Git Commits

Sigue la convención de Conventional Commits:

- `feat:` Nueva característica
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Cambios de formato (no afectan código)
- `refactor:` Refactorización de código
- `test:` Añadir o modificar tests
- `chore:` Tareas de mantenimiento

Ejemplos:
```
feat: add student grade calculation
fix: resolve login authentication issue
docs: update API documentation
```

### CSS/Tailwind

- Usa clases de Tailwind cuando sea posible
- Mantén estilos consistentes
- Usa variables CSS para temas

## Estructura de Carpetas

```
app/
├── (auth)/          # Rutas de autenticación
├── dashboard/       # Rutas protegidas del dashboard
├── api/             # API routes
└── ...

components/
├── ui/              # Componentes base (shadcn)
├── dashboard/       # Componentes del dashboard
└── ...

lib/
├── utils.ts         # Utilidades generales
├── prisma.ts        # Cliente Prisma
└── ...
```

## Testing

- Escribe tests para nuevas funcionalidades
- Asegura que todos los tests pasen antes del PR
- Apunta a >80% de cobertura de código

```bash
npm test
```

## Revisión de Código

Tu PR será revisado por:
- Calidad del código
- Tests
- Documentación
- Compatibilidad

## Licencia

Al contribuir, aceptas que tus contribuciones serán licenciadas bajo la licencia MIT del proyecto.
