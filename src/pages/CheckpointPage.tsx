import React from "react";
import { useMode } from "../contexts/ModeContext";
import { CheckCircle2, Clock, ArrowRight, Trophy, Sparkles } from "lucide-react";
import type { Checkpoint } from "../types";

// Mock data
const mockCheckpoint: Checkpoint = {
  id: "cp1",
  moduleId: "2",
  title: "Define tu norte 2026",
  timeLimit: 1200, // 20 minutos
  points: 100,
  steps: [
    {
      id: "step1",
      order: 1,
      title: "Identifica tu objetivo principal",
      description: "¿Cuál es el resultado más importante que quieres lograr con IA en 2026?",
      type: "text",
      validation: { required: true, minLength: 20 },
      completed: false,
    },
    {
      id: "step2",
      order: 2,
      title: "Define tu público objetivo",
      description: "¿A quién quieres impactar? Sé específico.",
      type: "text",
      validation: { required: true, minLength: 15 },
      completed: false,
    },
    {
      id: "step3",
      order: 3,
      title: "Selecciona tu enfoque principal",
      description: "¿Qué área de IA priorizarás?",
      type: "choice",
      completed: false,
    },
    {
      id: "step4",
      order: 4,
      title: "Compromiso de acción",
      description: "¿Qué harás en los próximos 30 días para avanzar?",
      type: "text",
      validation: { required: true, minLength: 30 },
      completed: false,
    },
  ],
};

const choices = [
  "Contenido generativo (textos, imágenes, video)",
  "Análisis de datos y audiencias",
  "Automatización de procesos",
  "Personalización en tiempo real",
  "Chatbots y atención al cliente",
];

export function CheckpointPage() {
  const { setMode } = useMode();
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [timeRemaining, setTimeRemaining] = React.useState<number>(mockCheckpoint.timeLimit || 0);
  const [isCompleted, setIsCompleted] = React.useState(false);

  // Cambiar a modo foco automáticamente
  React.useEffect(() => {
    setMode("focus");
  }, [setMode]);

  // Timer
  React.useEffect(() => {
    if (isCompleted || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [isCompleted, timeRemaining]);

  const currentStep = mockCheckpoint.steps[currentStepIndex];

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleNext = () => {
    const answer = answers[currentStep.id];

    // Validación
    if (currentStep.validation?.required && !answer) {
      alert("Este campo es obligatorio");
      return;
    }

    if (currentStep.validation?.minLength && answer.length < currentStep.validation.minLength) {
      alert(`Mínimo ${currentStep.validation.minLength} caracteres`);
      return;
    }

    // Marcar como completado
    mockCheckpoint.steps[currentStepIndex].completed = true;

    // Avanzar o finalizar
    if (currentStepIndex < mockCheckpoint.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleSkip = () => {
    if (currentStepIndex < mockCheckpoint.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  if (isCompleted) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        {/* Confetti effect */}
        <div className="relative">
          <Sparkles
            size={64}
            className="mx-auto mb-4"
            style={{ color: "var(--color-success)" }}
          />
        </div>

        <h1 style={{ color: "var(--color-text-primary)" }}>
          ¡Checkpoint completado!
        </h1>

        <div
          className="card"
          style={{
            background: "linear-gradient(135deg, var(--color-focus-surface) 0%, var(--color-surface) 100%)",
            borderColor: "var(--color-success)",
          }}
        >
          <Trophy
            size={48}
            className="mx-auto mb-4"
            style={{ color: "var(--color-success)" }}
          />
          <h2 style={{ color: "var(--color-text-primary)" }}>
            +{mockCheckpoint.points} puntos
          </h2>
          <p
            className="mt-2"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Tu progreso se guardó automáticamente
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => window.location.href = "/"}
        >
          Volver a la agenda
        </button>

        <button
          className="btn text-sm"
          style={{
            backgroundColor: "transparent",
            color: "var(--color-text-secondary)",
            border: "1px solid var(--color-border)",
          }}
          onClick={() => {
            setIsCompleted(false);
            setCurrentStepIndex(0);
          }}
        >
          Revisar mis respuestas
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header con timer */}
      <div
        className="card flex items-center justify-between"
        style={{
          background: "var(--color-focus-surface)",
          borderColor: timeRemaining < 60 ? "var(--color-warning)" : "var(--color-focus-border)",
        }}
      >
        <div>
          <h2 style={{ color: "var(--color-text-primary)" }}>
            {mockCheckpoint.title}
          </h2>
          <p className="caption mt-1">
            Paso {currentStepIndex + 1} de {mockCheckpoint.steps.length}
          </p>
        </div>

        <div
          className="flex items-center gap-2 px-4 py-2 rounded-lg"
          style={{
            backgroundColor: timeRemaining < 60
              ? "rgba(255, 176, 32, 0.1)"
              : "var(--color-surface)",
            border: "1px solid",
            borderColor: timeRemaining < 60
              ? "var(--color-warning)"
              : "var(--color-focus-border)",
          }}
        >
          <Clock
            size={20}
            style={{
              color: timeRemaining < 60
                ? "var(--color-warning)"
                : "var(--color-text-secondary)",
            }}
          />
          <span
            className="font-mono text-lg font-bold"
            style={{
              color: timeRemaining < 60
                ? "var(--color-warning)"
                : "var(--color-text-primary)",
            }}
          >
            {formatTimer(timeRemaining)}
          </span>
        </div>
      </div>

      {/* Progreso visual */}
      <div className="flex items-center gap-2">
        {mockCheckpoint.steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div
              className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300"
              style={{
                backgroundColor: step.completed
                  ? "var(--color-success)"
                  : index === currentStepIndex
                  ? "var(--current-primary)"
                  : "var(--color-surface)",
                color: step.completed || index === currentStepIndex
                  ? "var(--color-background-base)"
                  : "var(--color-text-muted)",
                border: index === currentStepIndex ? "2px solid var(--current-primary)" : "none",
              }}
            >
              {step.completed ? (
                <CheckCircle2 size={20} />
              ) : (
                <span className="text-sm font-bold">{index + 1}</span>
              )}
            </div>
            {index < mockCheckpoint.steps.length - 1 && (
              <div
                className="flex-1 h-1 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: step.completed
                    ? "var(--color-success)"
                    : "var(--color-surface)",
                }}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Paso actual */}
      <div
        className="card space-y-6"
        style={{
          background: "var(--color-focus-surface)",
          borderColor: "var(--current-primary)",
          padding: "2rem",
        }}
      >
        <div>
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{
              backgroundColor: "rgba(124, 255, 178, 0.1)",
              color: "var(--current-primary)",
            }}
          >
            Paso {currentStep.order}
          </div>

          <h2
            className="mb-3"
            style={{ color: "var(--color-text-primary)" }}
          >
            {currentStep.title}
          </h2>

          <p
            className="text-lg body-text"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {currentStep.description}
          </p>
        </div>

        {/* Input según tipo */}
        {currentStep.type === "text" && (
          <textarea
            className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 transition-all duration-200"
            style={{
              backgroundColor: "var(--color-surface)",
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: "var(--color-focus-border)",
              color: "var(--color-text-primary)",
              minHeight: "120px",
              fontSize: "1rem",
              lineHeight: "1.7",
            }}
            placeholder="Escribe tu respuesta aquí..."
            value={answers[currentStep.id] || ""}
            onChange={(e) =>
              setAnswers({ ...answers, [currentStep.id]: e.target.value })
            }
            autoFocus
          />
        )}

        {currentStep.type === "choice" && (
          <div className="space-y-3">
            {choices.map((choice, index) => (
              <label
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg cursor-pointer transition-all duration-200 hover:scale-[1.02]"
                style={{
                  backgroundColor: answers[currentStep.id] === choice
                    ? "rgba(124, 255, 178, 0.1)"
                    : "var(--color-surface)",
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: answers[currentStep.id] === choice
                    ? "var(--current-primary)"
                    : "var(--color-focus-border)",
                }}
              >
                <input
                  type="radio"
                  name="choice"
                  value={choice}
                  checked={answers[currentStep.id] === choice}
                  onChange={(e) =>
                    setAnswers({ ...answers, [currentStep.id]: e.target.value })
                  }
                  className="mt-1"
                  style={{ accentColor: "var(--current-primary)" }}
                />
                <span
                  style={{
                    color: answers[currentStep.id] === choice
                      ? "var(--color-text-primary)"
                      : "var(--color-text-secondary)",
                    fontWeight: answers[currentStep.id] === choice ? 600 : 400,
                  }}
                >
                  {choice}
                </span>
              </label>
            ))}
          </div>
        )}

        {/* Validación info */}
        {currentStep.validation && (
          <div
            className="text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            {currentStep.validation.required && "* Campo obligatorio"}
            {currentStep.validation.minLength &&
              ` · Mínimo ${currentStep.validation.minLength} caracteres`}
          </div>
        )}
      </div>

      {/* Acciones */}
      <div className="flex items-center justify-between gap-4">
        <button
          className="btn"
          style={{
            backgroundColor: "transparent",
            color: "var(--color-text-secondary)",
            border: "1px solid var(--color-border)",
          }}
          onClick={handleSkip}
          disabled={currentStepIndex === mockCheckpoint.steps.length - 1}
        >
          Revisar luego
        </button>

        <button
          className="btn-primary flex items-center gap-2"
          onClick={handleNext}
        >
          {currentStepIndex === mockCheckpoint.steps.length - 1 ? "Finalizar" : "Siguiente"}
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
