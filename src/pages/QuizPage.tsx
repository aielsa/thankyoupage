import React from "react";
import { useMode } from "../contexts/ModeContext";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Trophy,
  ExternalLink,
  TrendingUp,
} from "lucide-react";
import type { Quiz, QuizAttempt } from "../types";

// Mock data
const mockQuiz: Quiz = {
  id: "quiz1",
  moduleId: "3",
  title: "Madurez IA en tu organización",
  timeLimit: 600, // 10 minutos
  isActive: true,
  showScoreboard: true,
  points: 200,
  questions: [
    {
      id: "q1",
      question: "¿Cuál es el primer paso para implementar IA en comunicación estratégica?",
      options: [
        "Comprar herramientas de IA inmediatamente",
        "Identificar casos de uso alineados con objetivos de negocio",
        "Contratar un equipo de data scientists",
        "Esperar a que la tecnología madure más",
      ],
      correctAnswer: 1,
      explanation: "Antes de invertir en herramientas, es crucial identificar casos de uso específicos que resuelvan problemas reales y estén alineados con tus objetivos estratégicos.",
      suggestedLinks: [
        "https://example.com/guia-implementacion-ia",
        "https://example.com/casos-uso-ia-pr",
      ],
    },
    {
      id: "q2",
      question: "¿Qué métrica es más relevante para medir el impacto de contenido generado con IA?",
      options: [
        "Número de palabras generadas",
        "Velocidad de creación",
        "Engagement y conversión vs. contenido tradicional",
        "Costo por palabra",
      ],
      correctAnswer: 2,
      explanation: "Lo que realmente importa es el rendimiento del contenido: ¿genera más engagement, conversiones o alcanza mejor tus KPIs que el contenido tradicional?",
      suggestedLinks: [
        "https://example.com/metricas-ia-marketing",
      ],
    },
    {
      id: "q3",
      question: "¿Cuál es el mayor riesgo de usar IA sin supervisión humana?",
      options: [
        "Que sea muy rápido",
        "Alucinaciones, sesgos y daño reputacional",
        "Que sea muy barato",
        "Que aprenda demasiado",
      ],
      correctAnswer: 1,
      explanation: "La IA puede generar información incorrecta (alucinaciones), perpetuar sesgos o crear contenido inapropiado que dañe tu marca. La supervisión humana es esencial.",
      suggestedLinks: [
        "https://example.com/etica-ia-comunicacion",
      ],
    },
  ],
};

const mockScoreboard: QuizAttempt[] = [
  {
    id: "1",
    quizId: "quiz1",
    userId: "user1",
    answers: [1, 2, 1],
    score: 100,
    completedAt: new Date(),
    timeSpent: 180,
  },
  {
    id: "2",
    quizId: "quiz1",
    userId: "user2",
    answers: [1, 2, 0],
    score: 67,
    completedAt: new Date(),
    timeSpent: 240,
  },
];

export function QuizPage() {
  const { setMode } = useMode();
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [selectedAnswers, setSelectedAnswers] = React.useState<number[]>([]);
  const [showFeedback, setShowFeedback] = React.useState(false);
  const [isCompleted, setIsCompleted] = React.useState(false);
  const [timeRemaining, setTimeRemaining] = React.useState<number>(mockQuiz.timeLimit || 0);
  const [startTime] = React.useState(new Date());

  // Cambiar a modo foco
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

  const currentQuestion = mockQuiz.questions[currentQuestionIndex];
  const selectedAnswer = selectedAnswers[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSelectAnswer = (optionIndex: number) => {
    if (showFeedback) return; // No permitir cambios después de feedback

    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === undefined) {
      alert("Selecciona una respuesta");
      return;
    }

    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);

    if (currentQuestionIndex < mockQuiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    mockQuiz.questions.forEach((q, i) => {
      if (selectedAnswers[i] === q.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / mockQuiz.questions.length) * 100);
  };

  if (isCompleted) {
    const score = calculateScore();
    const timeSpent = Math.round((new Date().getTime() - startTime.getTime()) / 1000);

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center space-y-4">
          <Trophy
            size={64}
            className="mx-auto"
            style={{ color: score >= 70 ? "var(--color-success)" : "var(--color-warning)" }}
          />

          <h1 style={{ color: "var(--color-text-primary)" }}>
            ¡Quiz completado!
          </h1>

          <div
            className="card"
            style={{
              background: "linear-gradient(135deg, var(--color-focus-surface) 0%, var(--color-surface) 100%)",
              borderColor: score >= 70 ? "var(--color-success)" : "var(--color-warning)",
            }}
          >
            <div className="text-center space-y-4">
              <div
                className="text-6xl font-bold"
                style={{
                  color: score >= 70 ? "var(--color-success)" : "var(--color-warning)",
                }}
              >
                {score}%
              </div>

              <p
                className="text-xl"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {score >= 90
                  ? "¡Excelente! Dominas el tema"
                  : score >= 70
                  ? "¡Muy bien! Vas por buen camino"
                  : "Buen intento — repasa los recursos"}
              </p>

              <div className="flex items-center justify-center gap-8 mt-6">
                <div>
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {selectedAnswers.filter((a, i) => a === mockQuiz.questions[i].correctAnswer).length}
                    /{mockQuiz.questions.length}
                  </div>
                  <div className="caption">Correctas</div>
                </div>

                <div>
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {formatTimer(timeSpent)}
                  </div>
                  <div className="caption">Tiempo</div>
                </div>

                <div>
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "var(--current-primary)" }}
                  >
                    +{Math.round((score / 100) * mockQuiz.points)}
                  </div>
                  <div className="caption">Puntos</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scoreboard */}
        {mockQuiz.showScoreboard && (
          <div className="card space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp
                size={24}
                style={{ color: "var(--current-accent)" }}
              />
              <h3 style={{ color: "var(--color-text-primary)" }}>
                Top participantes
              </h3>
            </div>

            <div className="space-y-2">
              {[...mockScoreboard, {
                id: "current",
                quizId: "quiz1",
                userId: "current",
                answers: selectedAnswers,
                score,
                completedAt: new Date(),
                timeSpent,
              }]
                .sort((a, b) => b.score - a.score)
                .slice(0, 10)
                .map((attempt, index) => (
                  <div
                    key={attempt.id}
                    className="flex items-center justify-between p-3 rounded-lg"
                    style={{
                      backgroundColor: attempt.id === "current"
                        ? "rgba(124, 255, 178, 0.1)"
                        : "var(--color-surface)",
                      borderWidth: attempt.id === "current" ? "2px" : "1px",
                      borderStyle: "solid",
                      borderColor: attempt.id === "current"
                        ? "var(--current-primary)"
                        : "var(--color-focus-border)",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center font-bold"
                        style={{
                          backgroundColor: index === 0
                            ? "var(--color-warning)"
                            : index === 1
                            ? "#C0C0C0"
                            : index === 2
                            ? "#CD7F32"
                            : "var(--color-surface-elevated)",
                          color: index < 3
                            ? "var(--color-background-base)"
                            : "var(--color-text-primary)",
                        }}
                      >
                        {index + 1}
                      </div>

                      <span
                        className="font-semibold"
                        style={{
                          color: attempt.id === "current"
                            ? "var(--current-primary)"
                            : "var(--color-text-primary)",
                        }}
                      >
                        {attempt.id === "current" ? "Tú" : `Usuario ${attempt.userId}`}
                      </span>
                    </div>

                    <div
                      className="text-xl font-bold"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {attempt.score}%
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        <button
          className="btn-primary w-full"
          onClick={() => window.location.href = "/"}
        >
          Volver a la agenda
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="card flex items-center justify-between">
        <div>
          <h2 style={{ color: "var(--color-text-primary)" }}>
            {mockQuiz.title}
          </h2>
          <p className="caption mt-1">
            Pregunta {currentQuestionIndex + 1} de {mockQuiz.questions.length}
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

      {/* Progreso */}
      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${((currentQuestionIndex + 1) / mockQuiz.questions.length) * 100}%`,
            backgroundColor: "var(--current-primary)",
          }}
        />
      </div>

      {/* Pregunta */}
      <div
        className="card space-y-6"
        style={{
          background: "var(--color-focus-surface)",
          borderColor: showFeedback
            ? isCorrect
              ? "var(--color-success)"
              : "var(--color-error)"
            : "var(--current-primary)",
          padding: "2rem",
        }}
      >
        <h2
          className="body-text"
          style={{ color: "var(--color-text-primary)", fontSize: "1.25rem" }}
        >
          {currentQuestion.question}
        </h2>

        {/* Opciones */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectOption = index === currentQuestion.correctAnswer;
            const showAsCorrect = showFeedback && isCorrectOption;
            const showAsIncorrect = showFeedback && isSelected && !isCorrect;

            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                disabled={showFeedback}
                className="w-full flex items-start gap-3 p-4 rounded-lg cursor-pointer transition-all duration-200 hover:scale-[1.01] text-left"
                style={{
                  backgroundColor: showAsCorrect
                    ? "rgba(53, 208, 127, 0.1)"
                    : showAsIncorrect
                    ? "rgba(255, 92, 92, 0.1)"
                    : isSelected
                    ? "rgba(124, 255, 178, 0.1)"
                    : "var(--color-surface)",
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: showAsCorrect
                    ? "var(--color-success)"
                    : showAsIncorrect
                    ? "var(--color-error)"
                    : isSelected
                    ? "var(--current-primary)"
                    : "var(--color-focus-border)",
                  cursor: showFeedback ? "default" : "pointer",
                }}
              >
                <div className="mt-1">
                  {showAsCorrect ? (
                    <CheckCircle2 size={20} style={{ color: "var(--color-success)" }} />
                  ) : showAsIncorrect ? (
                    <XCircle size={20} style={{ color: "var(--color-error)" }} />
                  ) : (
                    <div
                      className="w-5 h-5 rounded-full"
                      style={{
                        border: "2px solid",
                        borderColor: isSelected
                          ? "var(--current-primary)"
                          : "var(--color-text-muted)",
                        backgroundColor: isSelected
                          ? "var(--current-primary)"
                          : "transparent",
                      }}
                    />
                  )}
                </div>

                <span
                  className="flex-1"
                  style={{
                    color: showAsCorrect || showAsIncorrect || isSelected
                      ? "var(--color-text-primary)"
                      : "var(--color-text-secondary)",
                    fontWeight: isSelected ? 600 : 400,
                  }}
                >
                  {option}
                </span>
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div
            className="p-4 rounded-lg space-y-3"
            style={{
              backgroundColor: isCorrect
                ? "rgba(53, 208, 127, 0.1)"
                : "rgba(255, 92, 92, 0.1)",
              border: "1px solid",
              borderColor: isCorrect ? "var(--color-success)" : "var(--color-error)",
            }}
          >
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle2 size={24} style={{ color: "var(--color-success)" }} />
              ) : (
                <XCircle size={24} style={{ color: "var(--color-error)" }} />
              )}

              <div className="flex-1">
                <h4
                  className="font-semibold mb-2"
                  style={{
                    color: isCorrect ? "var(--color-success)" : "var(--color-error)",
                  }}
                >
                  {isCorrect ? "¡Correcto!" : "Incorrecto"}
                </h4>

                <p
                  className="body-text mb-3"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {currentQuestion.explanation}
                </p>

                {currentQuestion.suggestedLinks && currentQuestion.suggestedLinks.length > 0 && (
                  <div className="space-y-2">
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      Recursos sugeridos:
                    </p>
                    {currentQuestion.suggestedLinks.map((link, i) => (
                      <a
                        key={i}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm hover:underline"
                        style={{ color: "var(--current-primary)" }}
                      >
                        <ExternalLink size={14} />
                        <span>Recurso {i + 1}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Acciones */}
      <div className="flex justify-end">
        {!showFeedback ? (
          <button className="btn-primary" onClick={handleSubmitAnswer}>
            Confirmar respuesta
          </button>
        ) : (
          <button className="btn-primary" onClick={handleNext}>
            {currentQuestionIndex === mockQuiz.questions.length - 1
              ? "Ver resultados"
              : "Siguiente pregunta"}
          </button>
        )}
      </div>
    </div>
  );
}
