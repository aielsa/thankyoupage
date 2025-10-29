import React from "react";
import { useMode } from "../contexts/ModeContext";
import { Play, ArrowRight, Calendar, Users, Trophy, BookOpen } from "lucide-react";
import { formatTime, calculateProgress } from "../lib/utils";
import type { Module, EventStatus } from "../types";

// Mock data - En producción esto vendría del backend
const mockModules: Module[] = [
  {
    id: "1",
    title: "Bienvenida y contexto IA 2026",
    description: "Tendencias, oportunidades y retos de IA en PR y comunicación",
    startTime: new Date(2026, 0, 15, 9, 0),
    endTime: new Date(2026, 0, 15, 9, 30),
    status: "completed",
    type: "talk",
  },
  {
    id: "2",
    title: "Checkpoint: Define tu norte",
    description: "Ejercicio guiado para identificar objetivos 2026",
    startTime: new Date(2026, 0, 15, 9, 30),
    endTime: new Date(2026, 0, 15, 10, 0),
    status: "live",
    type: "checkpoint",
  },
  {
    id: "3",
    title: "Quiz: Madurez IA en tu organización",
    description: "Evalúa dónde estás y descubre tu siguiente paso",
    startTime: new Date(2026, 0, 15, 10, 0),
    endTime: new Date(2026, 0, 15, 10, 20),
    status: "upcoming",
    type: "quiz",
  },
  {
    id: "4",
    title: "Q&A con expertos",
    description: "Tus preguntas, respuestas en vivo",
    startTime: new Date(2026, 0, 15, 10, 20),
    endTime: new Date(2026, 0, 15, 10, 50),
    status: "upcoming",
    type: "qa",
  },
];

export function HomePage() {
  const { mode } = useMode();
  const [eventStatus, setEventStatus] = React.useState<EventStatus>({
    isLive: true,
    currentModule: mockModules.find((m) => m.status === "live"),
    nextModule: mockModules.find((m) => m.status === "upcoming"),
    serverTime: new Date(),
  });

  // Simular actualización de tiempo
  React.useEffect(() => {
    const timer = setInterval(() => {
      setEventStatus((prev) => ({
        ...prev,
        serverTime: new Date(),
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const completedModules = mockModules.filter((m) => m.status === "completed").length;
  const totalModules = mockModules.length;
  const progress = calculateProgress(completedModules, totalModules);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-gradient">
          Bienvenido a AI Growth Lab
        </h1>
        <p
          className="text-xl max-w-2xl mx-auto"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Participa en tiempo real, completa ejercicios y sal con tu Plan 2026 listo
        </p>
      </section>

      {/* Progreso global */}
      <div
        className="card"
        style={{
          background: mode === "neon"
            ? "linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-elevated) 100%)"
            : "var(--color-focus-surface)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 style={{ color: "var(--color-text-primary)" }}>
            Progreso del evento
          </h3>
          <span
            className="text-2xl font-bold"
            style={{ color: "var(--current-primary)" }}
          >
            {progress}%
          </span>
        </div>

        {/* Barra de progreso */}
        <div
          className="w-full h-3 rounded-full overflow-hidden"
          style={{
            backgroundColor: mode === "neon"
              ? "var(--color-background-base)"
              : "var(--color-surface)",
          }}
        >
          <div
            className="h-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              backgroundColor: "var(--current-primary)",
              boxShadow: mode === "neon" ? "0 0 15px var(--color-primary-glow)" : "none",
            }}
          />
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="caption">
            {completedModules} de {totalModules} módulos completados
          </span>
          <span className="caption">
            {totalModules - completedModules} restantes
          </span>
        </div>
      </div>

      {/* Módulo actual (AHORA) */}
      {eventStatus.currentModule && (
        <div
          className="card border-2 transition-all duration-300"
          style={{
            borderColor: "var(--current-primary)",
            boxShadow: mode === "neon" ? "0 0 30px var(--color-primary-glow)" : "none",
          }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--color-error)" }}
              />
              <span
                className="text-sm font-bold uppercase tracking-wide"
                style={{ color: "var(--color-error)" }}
              >
                Ahora en vivo
              </span>
            </div>
            <span
              className="caption"
              style={{ color: "var(--color-text-muted)" }}
            >
              {formatTime(eventStatus.currentModule.startTime)} -{" "}
              {formatTime(eventStatus.currentModule.endTime)}
            </span>
          </div>

          <h2
            className="mb-2"
            style={{ color: "var(--color-text-primary)" }}
          >
            {eventStatus.currentModule.title}
          </h2>

          <p
            className="mb-6"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {eventStatus.currentModule.description}
          </p>

          <button
            className="btn-primary w-full flex items-center justify-center gap-2 transition-spring"
          >
            <Play size={20} />
            <span>Entrar a mi módulo</span>
            <ArrowRight size={20} />
          </button>
        </div>
      )}

      {/* Siguiente módulo */}
      {eventStatus.nextModule && (
        <div
          className="card"
          style={{
            borderColor: mode === "neon"
              ? "var(--color-accent)"
              : "var(--color-focus-accent)",
          }}
        >
          <div className="flex items-start justify-between mb-3">
            <span
              className="text-sm font-semibold uppercase tracking-wide"
              style={{ color: "var(--current-accent)" }}
            >
              Siguiente
            </span>
            <span
              className="caption"
              style={{ color: "var(--color-text-muted)" }}
            >
              {formatTime(eventStatus.nextModule.startTime)}
            </span>
          </div>

          <h3
            className="mb-2"
            style={{ color: "var(--color-text-primary)" }}
          >
            {eventStatus.nextModule.title}
          </h3>

          <p
            className="caption"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {eventStatus.nextModule.description}
          </p>
        </div>
      )}

      {/* Agenda completa */}
      <section className="space-y-4">
        <h3 style={{ color: "var(--color-text-primary)" }}>
          Agenda completa
        </h3>

        <div className="space-y-3">
          {mockModules.map((module, index) => (
            <div
              key={module.id}
              className="card flex items-center gap-4 hover:scale-[1.02] transition-transform"
              style={{
                opacity: module.status === "completed" ? 0.6 : 1,
              }}
            >
              {/* Estado */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold"
                style={{
                  backgroundColor: module.status === "completed"
                    ? "var(--color-success)"
                    : module.status === "live"
                    ? "var(--current-primary)"
                    : "var(--current-surface)",
                  color: module.status === "upcoming"
                    ? "var(--color-text-muted)"
                    : "var(--color-background-base)",
                }}
              >
                {module.status === "completed" ? "✓" : index + 1}
              </div>

              {/* Contenido */}
              <div className="flex-1 min-w-0">
                <h4
                  className="font-semibold mb-1 truncate"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {module.title}
                </h4>
                <p
                  className="caption truncate"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {module.description}
                </p>
              </div>

              {/* Hora */}
              <div className="flex items-center gap-2">
                <Calendar
                  size={16}
                  style={{ color: "var(--color-text-muted)" }}
                />
                <span
                  className="caption font-mono whitespace-nowrap"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {formatTime(module.startTime)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats rápidos */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          className="card text-center"
          style={{
            background: mode === "neon"
              ? "linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-elevated) 100%)"
              : "var(--color-focus-surface)",
          }}
        >
          <Users
            size={32}
            className="mx-auto mb-2"
            style={{ color: "var(--current-primary)" }}
          />
          <div
            className="text-3xl font-bold mb-1"
            style={{ color: "var(--color-text-primary)" }}
          >
            250+
          </div>
          <div className="caption">Participantes activos</div>
        </div>

        <div
          className="card text-center"
          style={{
            background: mode === "neon"
              ? "linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-elevated) 100%)"
              : "var(--color-focus-surface)",
          }}
        >
          <Trophy
            size={32}
            className="mx-auto mb-2"
            style={{ color: "var(--current-accent)" }}
          />
          <div
            className="text-3xl font-bold mb-1"
            style={{ color: "var(--color-text-primary)" }}
          >
            1,200
          </div>
          <div className="caption">Puntos acumulados</div>
        </div>

        <div
          className="card text-center"
          style={{
            background: mode === "neon"
              ? "linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-elevated) 100%)"
              : "var(--color-focus-surface)",
          }}
        >
          <BookOpen
            size={32}
            className="mx-auto mb-2"
            style={{ color: "var(--color-success)" }}
          />
          <div
            className="text-3xl font-bold mb-1"
            style={{ color: "var(--color-text-primary)" }}
          >
            42
          </div>
          <div className="caption">Recursos guardados</div>
        </div>
      </section>
    </div>
  );
}
