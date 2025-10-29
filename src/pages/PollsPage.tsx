import React from "react";
import { useMode } from "../contexts/ModeContext";
import { BarChart3, Check } from "lucide-react";
import type { Poll } from "../types";

// Mock data
const mockPoll: Poll = {
  id: "poll1",
  moduleId: "current",
  question: "¿Cuál es tu mayor prioridad de IA para 2026?",
  options: [
    { id: "opt1", text: "Automatizar tareas repetitivas", votes: ["u1", "u2", "u3", "u4", "u5"] },
    { id: "opt2", text: "Crear contenido de calidad", votes: ["u6", "u7", "u8", "u9", "u10", "u11", "u12"] },
    { id: "opt3", text: "Análisis de datos profundo", votes: ["u13", "u14", "u15"] },
    { id: "opt4", text: "Personalización a escala", votes: ["u16", "u17"] },
  ],
  isActive: true,
  showResults: true,
  createdAt: new Date(),
};

export function PollsPage() {
  const { mode } = useMode();
  const [myVote, setMyVote] = React.useState<string | null>(null);

  const handleVote = (optionId: string) => {
    if (myVote) {
      // Ya votó, cambiar voto
      setMyVote(optionId);
    } else {
      setMyVote(optionId);
    }
  };

  const totalVotes = mockPoll.options.reduce((sum, opt) => sum + opt.votes.length, 0);

  const getPercentage = (votes: number) => {
    if (totalVotes === 0) return 0;
    return Math.round((votes / totalVotes) * 100);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <BarChart3
            size={32}
            style={{ color: "var(--current-accent)" }}
          />
          <h1 style={{ color: "var(--color-text-primary)" }}>
            Poll relámpago
          </h1>
        </div>
        <p
          className="text-lg"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Tu opinión en tiempo real
        </p>
      </div>

      {/* Poll */}
      <div
        className="card space-y-6"
        style={{
          background: mode === "neon"
            ? "linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-elevated) 100%)"
            : "var(--color-focus-surface)",
          borderColor: "var(--current-accent)",
          padding: "2rem",
        }}
      >
        <h2
          className="text-center"
          style={{ color: "var(--color-text-primary)" }}
        >
          {mockPoll.question}
        </h2>

        <div className="space-y-3">
          {mockPoll.options.map((option) => {
            const votes = option.votes.length;
            const percentage = getPercentage(votes);
            const isSelected = myVote === option.id;

            return (
              <button
                key={option.id}
                onClick={() => handleVote(option.id)}
                className="w-full p-4 rounded-lg transition-all duration-300 hover:scale-[1.02] relative overflow-hidden"
                style={{
                  backgroundColor: isSelected
                    ? "rgba(255, 61, 154, 0.1)"
                    : mode === "neon"
                    ? "var(--color-background-base)"
                    : "var(--color-surface)",
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: isSelected
                    ? "var(--current-accent)"
                    : "var(--color-border)",
                }}
              >
                {/* Barra de progreso de fondo */}
                {mockPoll.showResults && (
                  <div
                    className="absolute inset-0 transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: isSelected
                        ? "rgba(255, 61, 154, 0.2)"
                        : mode === "neon"
                        ? "rgba(124, 255, 178, 0.1)"
                        : "rgba(124, 255, 178, 0.05)",
                    }}
                  />
                )}

                {/* Contenido */}
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {isSelected && (
                      <Check
                        size={20}
                        style={{ color: "var(--current-accent)" }}
                      />
                    )}
                    <span
                      className="font-semibold text-left"
                      style={{
                        color: isSelected
                          ? "var(--current-accent)"
                          : "var(--color-text-primary)",
                      }}
                    >
                      {option.text}
                    </span>
                  </div>

                  {mockPoll.showResults && (
                    <div className="flex items-center gap-3">
                      <span
                        className="caption"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {votes} votos
                      </span>
                      <span
                        className="text-xl font-bold"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {percentage}%
                      </span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Total */}
        {mockPoll.showResults && (
          <div className="text-center pt-4 border-t" style={{ borderColor: "var(--color-border)" }}>
            <p
              className="caption"
              style={{ color: "var(--color-text-muted)" }}
            >
              Total de participantes: <strong>{totalVotes}</strong>
            </p>
          </div>
        )}

        {myVote && (
          <div
            className="text-center p-3 rounded-lg"
            style={{
              backgroundColor: "rgba(124, 255, 178, 0.1)",
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: "var(--color-success)",
            }}
          >
            <p
              className="text-sm font-semibold"
              style={{ color: "var(--color-success)" }}
            >
              ✓ Tu voto se registró — puedes cambiarlo si quieres
            </p>
          </div>
        )}
      </div>

      <button
        className="btn-primary w-full"
        onClick={() => window.location.href = "/"}
      >
        Volver a la agenda
      </button>
    </div>
  );
}
