import React from "react";
import { useMode } from "../contexts/ModeContext";
import {
  MessageSquare,
  ArrowUp,
  Send,
  CheckCircle,
  Clock,
  TrendingUp,
} from "lucide-react";
import type { QAQuestion } from "../types";

// Mock data
const mockQuestions: QAQuestion[] = [
  {
    id: "qa1",
    moduleId: "4",
    userId: "user1",
    userAlias: "InnovadorEstrategico234",
    question: "¿Cómo evaluar si una herramienta de IA es confiable antes de adoptarla?",
    upvotes: ["user2", "user3", "user4", "user5"],
    status: "active",
    answer: "Excelente pregunta. Evalúa tres dimensiones: 1) Transparencia (¿explican cómo funciona?), 2) Track record (¿casos de éxito documentados?), 3) Prueba piloto (testea con casos reales limitados antes de adopción completa). Y siempre revisa términos de uso de datos.",
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
  },
  {
    id: "qa2",
    moduleId: "4",
    userId: "user2",
    userAlias: "VisionarioCreador892",
    question: "¿Cuál es el ROI realista de implementar IA en el primer año?",
    upvotes: ["user1", "user3", "user6"],
    status: "pending",
    createdAt: new Date(Date.now() - 3 * 60 * 1000),
  },
  {
    id: "qa3",
    moduleId: "4",
    userId: "user3",
    userAlias: "BrillanteNavegante567",
    question: "¿Qué hacer si mi equipo tiene miedo de que la IA los reemplace?",
    upvotes: ["user1", "user2"],
    status: "pending",
    createdAt: new Date(Date.now() - 1 * 60 * 1000),
  },
];

export function QAPage() {
  const { mode } = useMode();
  const [questions, setQuestions] = React.useState<QAQuestion[]>(mockQuestions);
  const [newQuestion, setNewQuestion] = React.useState("");
  const [userAlias] = React.useState("TúAlias123"); // En producción vendría del contexto de usuario
  const [myUpvotes, setMyUpvotes] = React.useState<string[]>([]);

  const handleSubmitQuestion = () => {
    if (!newQuestion.trim()) {
      alert("Escribe tu pregunta");
      return;
    }

    if (newQuestion.length < 10) {
      alert("La pregunta debe tener al menos 10 caracteres");
      return;
    }

    const question: QAQuestion = {
      id: `qa${Date.now()}`,
      moduleId: "4",
      userId: "current-user",
      userAlias,
      question: newQuestion,
      upvotes: [],
      status: "pending",
      createdAt: new Date(),
    };

    setQuestions([question, ...questions]);
    setNewQuestion("");

    // Mostrar confirmación
    alert("¡Pregunta enviada! Está en cola de moderación.");
  };

  const handleUpvote = (questionId: string) => {
    if (myUpvotes.includes(questionId)) {
      // Quitar upvote
      setMyUpvotes(myUpvotes.filter((id) => id !== questionId));
      setQuestions(
        questions.map((q) =>
          q.id === questionId
            ? { ...q, upvotes: q.upvotes.filter((id) => id !== "current-user") }
            : q
        )
      );
    } else {
      // Agregar upvote
      setMyUpvotes([...myUpvotes, questionId]);
      setQuestions(
        questions.map((q) =>
          q.id === questionId
            ? { ...q, upvotes: [...q.upvotes, "current-user"] }
            : q
        )
      );
    }
  };

  // Ordenar por upvotes
  const sortedQuestions = [...questions].sort((a, b) => {
    if (a.status === "active" && b.status !== "active") return -1;
    if (a.status !== "active" && b.status === "active") return 1;
    return b.upvotes.length - a.upvotes.length;
  });

  const activeQuestion = sortedQuestions.find((q) => q.status === "active");
  const pendingQuestions = sortedQuestions.filter((q) => q.status === "pending");
  const answeredQuestions = sortedQuestions.filter((q) => q.status === "answered");

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 style={{ color: "var(--color-text-primary)" }}>
          Q&A en vivo
        </h1>
        <p
          className="text-lg"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Haz tu pregunta, vota las que más te interesan
        </p>
      </div>

      {/* Formulario para nueva pregunta */}
      <div
        className="card space-y-4"
        style={{
          background: mode === "neon"
            ? "linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-elevated) 100%)"
            : "var(--color-focus-surface)",
          borderColor: "var(--current-accent)",
        }}
      >
        <div className="flex items-center gap-2">
          <MessageSquare
            size={24}
            style={{ color: "var(--current-accent)" }}
          />
          <h3 style={{ color: "var(--color-text-primary)" }}>
            ¿Tienes una pregunta?
          </h3>
        </div>

        <textarea
          className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 transition-all duration-200"
          style={{
            backgroundColor: mode === "neon"
              ? "var(--color-background-base)"
              : "var(--color-surface)",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "var(--color-border)",
            color: "var(--color-text-primary)",
            minHeight: "100px",
          }}
          placeholder="Escribe tu pregunta aquí (anónima por alias)..."
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          maxLength={300}
        />

        <div className="flex items-center justify-between">
          <span
            className="caption"
            style={{ color: "var(--color-text-muted)" }}
          >
            {newQuestion.length}/300 caracteres · Publicada como <strong>{userAlias}</strong>
          </span>

          <button
            className="btn-primary flex items-center gap-2"
            onClick={handleSubmitQuestion}
            disabled={!newQuestion.trim()}
          >
            <Send size={18} />
            Enviar pregunta
          </button>
        </div>
      </div>

      {/* Pregunta activa */}
      {activeQuestion && (
        <div
          className="card space-y-4"
          style={{
            background: mode === "neon"
              ? "linear-gradient(135deg, rgba(255, 61, 154, 0.1) 0%, var(--color-surface) 100%)"
              : "var(--color-focus-surface)",
            borderWidth: "2px",
            borderStyle: "solid",
            borderColor: "var(--current-accent)",
            boxShadow: mode === "neon" ? "0 0 30px var(--color-accent-glow)" : "none",
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full animate-pulse"
              style={{ backgroundColor: "var(--color-error)" }}
            />
            <span
              className="text-sm font-bold uppercase tracking-wide"
              style={{ color: "var(--color-error)" }}
            >
              Respondiendo ahora
            </span>
          </div>

          <div className="flex items-start gap-4">
            {/* Upvote */}
            <div className="flex flex-col items-center gap-1">
              <button
                onClick={() => handleUpvote(activeQuestion.id)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{
                  backgroundColor: myUpvotes.includes(activeQuestion.id)
                    ? "var(--current-accent)"
                    : "var(--color-surface)",
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: myUpvotes.includes(activeQuestion.id)
                    ? "var(--current-accent)"
                    : "var(--color-border)",
                }}
              >
                <ArrowUp
                  size={20}
                  style={{
                    color: myUpvotes.includes(activeQuestion.id)
                      ? "var(--color-background-base)"
                      : "var(--color-text-muted)",
                  }}
                />
              </button>
              <span
                className="text-sm font-bold"
                style={{ color: "var(--color-text-primary)" }}
              >
                {activeQuestion.upvotes.length}
              </span>
            </div>

            {/* Pregunta y respuesta */}
            <div className="flex-1 space-y-3">
              <div>
                <p
                  className="text-lg font-semibold mb-1"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {activeQuestion.question}
                </p>
                <span
                  className="caption"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Por {activeQuestion.userAlias}
                </span>
              </div>

              {activeQuestion.answer && (
                <div
                  className="p-4 rounded-lg"
                  style={{
                    backgroundColor: mode === "neon"
                      ? "var(--color-background-base)"
                      : "var(--color-surface)",
                    borderLeft: "4px solid var(--color-success)",
                  }}
                >
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle
                      size={20}
                      style={{ color: "var(--color-success)" }}
                    />
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "var(--color-success)" }}
                    >
                      Respuesta del experto
                    </span>
                  </div>
                  <p
                    className="body-text"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {activeQuestion.answer}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Preguntas pendientes (cola) */}
      {pendingQuestions.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp
              size={20}
              style={{ color: "var(--current-primary)" }}
            />
            <h3 style={{ color: "var(--color-text-primary)" }}>
              En cola ({pendingQuestions.length})
            </h3>
          </div>

          <div className="space-y-3">
            {pendingQuestions.map((question) => (
              <div
                key={question.id}
                className="card flex items-start gap-4 transition-all duration-200 hover:scale-[1.01]"
              >
                {/* Upvote */}
                <div className="flex flex-col items-center gap-1">
                  <button
                    onClick={() => handleUpvote(question.id)}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{
                      backgroundColor: myUpvotes.includes(question.id)
                        ? "var(--current-primary)"
                        : mode === "neon"
                        ? "var(--color-surface-elevated)"
                        : "var(--color-surface)",
                      borderWidth: "2px",
                      borderStyle: "solid",
                      borderColor: myUpvotes.includes(question.id)
                        ? "var(--current-primary)"
                        : "var(--color-border)",
                    }}
                  >
                    <ArrowUp
                      size={20}
                      style={{
                        color: myUpvotes.includes(question.id)
                          ? "var(--color-background-base)"
                          : "var(--color-text-muted)",
                      }}
                    />
                  </button>
                  <span
                    className="text-sm font-bold"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {question.upvotes.length}
                  </span>
                </div>

                {/* Pregunta */}
                <div className="flex-1">
                  <p
                    className="mb-1"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {question.question}
                  </p>
                  <div className="flex items-center gap-3">
                    <span
                      className="caption"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {question.userAlias}
                    </span>
                    <span
                      className="caption flex items-center gap-1"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      <Clock size={12} />
                      Hace {Math.round((Date.now() - question.createdAt.getTime()) / 60000)} min
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Preguntas respondidas */}
      {answeredQuestions.length > 0 && (
        <details className="space-y-3">
          <summary
            className="cursor-pointer text-lg font-semibold"
            style={{ color: "var(--color-text-primary)" }}
          >
            Preguntas ya respondidas ({answeredQuestions.length})
          </summary>

          <div className="space-y-3 mt-4">
            {answeredQuestions.map((question) => (
              <div
                key={question.id}
                className="card space-y-3"
                style={{ opacity: 0.8 }}
              >
                <p
                  className="font-semibold"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {question.question}
                </p>

                {question.answer && (
                  <div
                    className="p-3 rounded-lg"
                    style={{
                      backgroundColor: mode === "neon"
                        ? "var(--color-surface-elevated)"
                        : "var(--color-surface)",
                    }}
                  >
                    <p
                      className="caption"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {question.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
