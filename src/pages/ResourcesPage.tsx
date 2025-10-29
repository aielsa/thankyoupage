import React from "react";
import { useMode } from "../contexts/ModeContext";
import {
  FileText,
  Video,
  Link as LinkIcon,
  Download,
  BookmarkPlus,
  BookmarkCheck,
} from "lucide-react";
import type { Resource } from "../types";

// Mock data
const mockResources: Resource[] = [
  {
    id: "r1",
    moduleId: "m1",
    title: "Guía completa de IA para PR 2026",
    description: "Tendencias, casos de uso y mejores prácticas para implementar IA en comunicación estratégica",
    type: "pdf",
    url: "https://example.com/guia-ia-pr-2026.pdf",
    downloadable: true,
    savedBy: [],
  },
  {
    id: "r2",
    moduleId: "m1",
    title: "Masterclass: Prompts efectivos para PR",
    description: "Video de 45 minutos con técnicas avanzadas de prompt engineering aplicadas a relaciones públicas",
    type: "video",
    url: "https://example.com/masterclass-prompts",
    downloadable: false,
    savedBy: [],
  },
  {
    id: "r3",
    moduleId: "m2",
    title: "Template: Plan estratégico IA 2026",
    description: "Plantilla editable en Notion para estructurar tu plan de implementación de IA",
    type: "template",
    url: "https://notion.so/template-plan-ia",
    downloadable: true,
    savedBy: [],
  },
  {
    id: "r4",
    moduleId: "m3",
    title: "Directorio de herramientas de IA",
    description: "100+ herramientas categorizadas: contenido, análisis, automatización, diseño",
    type: "link",
    url: "https://example.com/directorio-herramientas",
    downloadable: false,
    savedBy: [],
  },
  {
    id: "r5",
    moduleId: "m4",
    title: "Checklist de ética en IA",
    description: "Preguntas clave para evaluar el uso ético de IA en tu organización",
    type: "pdf",
    url: "https://example.com/checklist-etica.pdf",
    downloadable: true,
    savedBy: [],
  },
];

const getIcon = (type: Resource["type"]) => {
  switch (type) {
    case "pdf":
      return FileText;
    case "video":
      return Video;
    case "link":
    case "template":
    case "tool":
      return LinkIcon;
    default:
      return FileText;
  }
};

const getTypeLabel = (type: Resource["type"]) => {
  switch (type) {
    case "pdf":
      return "PDF";
    case "video":
      return "Video";
    case "template":
      return "Template";
    case "link":
      return "Enlace";
    case "tool":
      return "Herramienta";
    default:
      return "Recurso";
  }
};

export function ResourcesPage() {
  const { mode, setMode } = useMode();
  const [savedResources, setSavedResources] = React.useState<string[]>([]);

  // Cambiar a modo foco para lectura
  React.useEffect(() => {
    setMode("focus");
  }, [setMode]);

  const handleToggleSave = (resourceId: string) => {
    if (savedResources.includes(resourceId)) {
      setSavedResources(savedResources.filter((id) => id !== resourceId));
    } else {
      setSavedResources([...savedResources, resourceId]);
    }
  };

  const handleDownload = (resource: Resource) => {
    window.open(resource.url, "_blank");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 style={{ color: "var(--color-text-primary)" }}>
          Recursos del evento
        </h1>
        <p
          className="text-lg body-text"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Guarda lo que necesitas — todo en un solo lugar
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          className="card text-center"
          style={{
            background: "var(--color-focus-surface)",
          }}
        >
          <div
            className="text-3xl font-bold mb-1"
            style={{ color: "var(--color-text-primary)" }}
          >
            {mockResources.length}
          </div>
          <div className="caption">Recursos disponibles</div>
        </div>

        <div
          className="card text-center"
          style={{
            background: "var(--color-focus-surface)",
          }}
        >
          <div
            className="text-3xl font-bold mb-1"
            style={{ color: "var(--current-primary)" }}
          >
            {savedResources.length}
          </div>
          <div className="caption">Guardados en tu biblioteca</div>
        </div>

        <div
          className="card text-center"
          style={{
            background: "var(--color-focus-surface)",
          }}
        >
          <div
            className="text-3xl font-bold mb-1"
            style={{ color: "var(--color-text-primary)" }}
          >
            {mockResources.filter((r) => r.downloadable).length}
          </div>
          <div className="caption">Descargables</div>
        </div>
      </div>

      {/* Lista de recursos */}
      <div className="space-y-4">
        {mockResources.map((resource) => {
          const Icon = getIcon(resource.type);
          const isSaved = savedResources.includes(resource.id);

          return (
            <div
              key={resource.id}
              className="card flex items-start gap-4 transition-all duration-200 hover:scale-[1.01]"
              style={{
                background: "var(--color-focus-surface)",
                borderColor: isSaved ? "var(--current-primary)" : "var(--color-focus-border)",
              }}
            >
              {/* Icono */}
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{
                  backgroundColor: mode === "neon"
                    ? "var(--color-surface-elevated)"
                    : "var(--color-surface)",
                }}
              >
                <Icon
                  size={24}
                  style={{ color: "var(--current-primary)" }}
                />
              </div>

              {/* Contenido */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1">
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {resource.title}
                    </h3>
                    <p
                      className="body-text"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {resource.description}
                    </p>
                  </div>

                  {/* Badge tipo */}
                  <span
                    className="px-2 py-1 rounded text-xs font-semibold whitespace-nowrap"
                    style={{
                      backgroundColor: "rgba(124, 255, 178, 0.1)",
                      color: "var(--current-primary)",
                    }}
                  >
                    {getTypeLabel(resource.type)}
                  </span>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-2 mt-3">
                  {resource.downloadable && (
                    <button
                      onClick={() => handleDownload(resource)}
                      className="btn text-sm flex items-center gap-2"
                      style={{
                        backgroundColor: "var(--current-primary)",
                        color: "var(--color-background-base)",
                        padding: "0.5rem 1rem",
                        minHeight: "auto",
                      }}
                    >
                      <Download size={16} />
                      Descargar
                    </button>
                  )}

                  <button
                    onClick={() => handleToggleSave(resource.id)}
                    className="btn text-sm flex items-center gap-2"
                    style={{
                      backgroundColor: isSaved
                        ? "rgba(124, 255, 178, 0.1)"
                        : "transparent",
                      color: isSaved
                        ? "var(--current-primary)"
                        : "var(--color-text-secondary)",
                      border: "1px solid",
                      borderColor: isSaved
                        ? "var(--current-primary)"
                        : "var(--color-border)",
                      padding: "0.5rem 1rem",
                      minHeight: "auto",
                    }}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck size={16} />
                        Guardado
                      </>
                    ) : (
                      <>
                        <BookmarkPlus size={16} />
                        Guardar
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA final */}
      {savedResources.length > 0 && (
        <div
          className="card text-center space-y-4"
          style={{
            background: "linear-gradient(135deg, var(--color-focus-surface) 0%, var(--color-surface) 100%)",
            borderColor: "var(--color-success)",
          }}
        >
          <p
            className="text-lg font-semibold"
            style={{ color: "var(--color-text-primary)" }}
          >
            Tienes {savedResources.length} recursos en tu biblioteca
          </p>
          <button
            className="btn-primary"
            onClick={() => alert("Enviaremos tu biblioteca por email al finalizar el evento")}
          >
            Recibir por email al finalizar
          </button>
        </div>
      )}
    </div>
  );
}
