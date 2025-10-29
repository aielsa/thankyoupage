# AI Growth Lab Hub 🚀

Una web app de participación en vivo que ayuda a profesionales de múltiples industrias a seguir eventos en tiempo real, realizar ejercicios y quizzes, participar en Q&A con upvotes, guardar recursos y crear conexiones.

## 🎯 Misión

Crear una experiencia de participación que combina **energía** (modo neón/cyberpunk) y **claridad** (modo foco) para que los participantes salgan con su **Plan 2026** listo.

## ✨ Core Features (MVP)

### 🏠 Homepage / Agenda en vivo
- Estado "Ahora / Siguiente" con progreso de bloque
- Barra de estado con indicador de directo y reloj sincronizado
- CTA "Entrar a mi módulo"
- Vista general de todos los módulos del evento

### ⏱️ Checkpoints cronometrados
- Pasos numerados con timer visible
- Validación simple y feedback inmediato
- Puntos/badges por completar
- Opción "revisar luego" para flexibilidad
- **Modo foco automático** para concentración

### 📝 Quizzes con feedback + scoreboard
- Respuesta instantánea con explicación corta
- Links sugeridos para profundizar
- Scoreboard básico visible cuando el admin lo active
- Sistema de puntuación progresivo
- **Modo foco automático**

### 💬 Q&A en vivo con upvotes
- Envío anónimo por alias
- Cola moderada con upvoting
- Destacar pregunta activa siendo respondida
- Sistema de moderación para admins

### 📊 Polls relámpago
- Opciones rápidas (1-2 opciones principales)
- Resultados en tiempo real
- Visualización de porcentajes y participación

### 📚 Recursos por módulo
- Descargar recursos del evento
- Guardar en biblioteca personal
- **Modo foco para lectura**
- Envío consolidado por email post-evento

## 🎨 Sistema de Diseño

### Doble respiración emocional

#### Modo Neón (Energía)
- **Background**: `#0B0F14`
- **Primary**: `#7CFFB2` (neón menta) con glow
- **Accent**: `#FF3D9A` (magenta) con glow
- **Uso**: Agenda, networking, polls, socialización
- **Efecto**: Energía, momentum, comunidad

#### Modo Foco (Claridad)
- **Colores**: Saturación -20%, sin glow
- **Line-height**: Aumentado para legibilidad
- **Motion**: Reducido (150ms vs 300ms)
- **Uso**: Checkpoints, quizzes, recursos, lectura
- **Efecto**: Calma, claridad, concentración

### Tipografía
```
H1: 40-48px, lh 1.2, weight 700
H2: 28-32px, lh 1.25, weight 600
H3: 20-22px, lh 1.3, weight 600
H4: 16-18px, lh 1.4, weight 500
Body: 16px, lh 1.5
Caption: 12-13px
```

### Espaciado (Grid 8pt)
```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
3xl: 64px
```

### Motion
- **Base**: 250ms, ease-in-out
- **Spring**: 300ms, cubic-bezier(0.34, 1.56, 0.64, 1)
- **Modo foco**: Reducido a 150ms
- **Principio**: Útil, no decorativo

## 🛠️ Tech Stack

### Frontend
- **Vite** - Build tool ultrarrápido
- **React 18** + **TypeScript** - Framework y type safety
- **Tailwind CSS v4** - Utility-first CSS con CSS variables
- **Lucide React** - Iconos modernos y consistentes

### Componentes
- Componentes base inspirados en shadcn/ui
- Radix UI primitives para accesibilidad
- Custom design system con variables CSS

### Estado y Contexto
- **React Context** para modo Neón/Foco
- **localStorage** para persistencia de preferencias
- Mock data para desarrollo (listo para integración backend)

## 🚀 Getting Started

### Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

### Estructura del proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Layout.tsx      # Layout principal con header
│   └── ModeToggle.tsx  # Toggle Neón ↔ Foco
├── contexts/           # React Contexts
│   └── ModeContext.tsx # Gestión de modo visual
├── pages/              # Páginas de la aplicación
│   ├── HomePage.tsx    # Agenda en vivo
│   ├── CheckpointPage.tsx
│   ├── QuizPage.tsx
│   ├── QAPage.tsx
│   ├── PollsPage.tsx
│   └── ResourcesPage.tsx
├── lib/                # Utilidades
│   └── utils.ts        # Helpers y funciones comunes
├── types/              # TypeScript types
│   └── index.ts        # Tipos globales
├── index.css           # Design system y estilos globales
├── App.tsx             # App principal con routing
└── main.tsx            # Entry point
```

## 🎯 Navegación

La app usa hash-based routing para el MVP:

- `#home` - Agenda en vivo
- `#checkpoint` - Checkpoint activo
- `#quiz` - Quiz activo
- `#qa` - Q&A en vivo
- `#polls` - Poll activo
- `#resources` - Biblioteca de recursos

## ♿ Accesibilidad

- **Navegación con teclado**: Focus visible en todos los elementos interactivos
- **ARIA labels**: En elementos dinámicos (Q&A, polls)
- **Contraste**: AA+ (4.5:1 mínimo)
- **Áreas táctiles**: 44px mínimo
- **Reduced motion**: Respeta `prefers-reduced-motion`
- **Screen readers**: Contenido semántico y alternativas textuales

## 🎨 Voice & Microcopy (ES)

**Escena (energía)**:
- "Arrancamos — estás en la sesión correcta"
- "¡Listo! — ya está en tu biblioteca"

**Foco (trabajo)**:
- "Paso a paso — tu avance se guarda solo"
- "Tómate tu tiempo — sin presión"

**Éxito**:
- "¡Checkpoint completado!"
- "Tu progreso se guardó automáticamente"

## 📱 Responsive

- **Mobile-first**: Diseñado para móvil primero
- **Breakpoints**:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px
- **Grid adaptativo**: 1 columna en móvil, 2-3 en desktop
- **Typography fluida**: `clamp()` para escalado suave

## 🔮 Próximos pasos

### Features pendientes
- [ ] Panel Admin completo
- [ ] Generador Plan 2026 (integración Notion)
- [ ] Networking / Directorio de participantes
- [ ] Autenticación (email/password + código de evento)
- [ ] Sistema de puntos/badges completo
- [ ] Integraciones (Notion API, Email, Analytics)

### Mejoras técnicas
- [ ] Backend real (Lovable Cloud / Supabase)
- [ ] WebSockets para real-time (Q&A, polls)
- [ ] PWA capabilities
- [ ] Optimistic updates
- [ ] Error boundaries
- [ ] Tests (Vitest + React Testing Library)

## 📝 Notas de desarrollo

### Cambio automático de modo
Algunos componentes cambian automáticamente a modo foco:
- `CheckpointPage` → Foco (concentración)
- `QuizPage` → Foco (concentración)
- `ResourcesPage` → Foco (lectura)

La homepage y páginas sociales mantienen modo neón por defecto.

### Gestión de estado
Actualmente usa React hooks locales + Context. Para producción considerar:
- Zustand para estado global
- React Query para server state
- Supabase para realtime features

### Data mocking
Todos los datos son mock. Los archivos están preparados con tipos TypeScript para integración rápida con backend.

## 🎓 Recursos

- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide Icons](https://lucide.dev/)
- [Vite](https://vitejs.dev/)

## 📄 Licencia

MIT License - libre para usar, modificar y distribuir.

---

**AI Growth Lab Hub** · Energía + Claridad = Resultados 🚀
