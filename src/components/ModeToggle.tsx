import { useMode } from "../contexts/ModeContext";
import { Zap, Focus } from "lucide-react";

export function ModeToggle() {
  const { mode, toggleMode } = useMode();

  return (
    <button
      onClick={toggleMode}
      className="relative flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300"
      style={{
        backgroundColor: mode === "neon" ? "var(--color-surface)" : "var(--color-focus-surface)",
        borderColor: mode === "neon" ? "var(--color-primary)" : "var(--color-focus-border)",
      }}
      aria-label={mode === "neon" ? "Cambiar a modo foco" : "Cambiar a modo neón"}
    >
      {/* Indicador deslizante */}
      <div
        className="absolute top-1 bottom-1 w-8 rounded-full transition-all duration-300"
        style={{
          left: mode === "neon" ? "4px" : "calc(100% - 36px)",
          backgroundColor: mode === "neon" ? "var(--color-primary)" : "var(--color-focus-primary)",
          boxShadow: mode === "neon" ? "0 0 15px var(--color-primary-glow)" : "none",
        }}
      />

      {/* Iconos */}
      <div className="relative z-10 flex items-center gap-2">
        <Zap
          size={18}
          className="transition-all duration-300"
          style={{
            color: mode === "neon" ? "var(--color-background-base)" : "var(--color-text-secondary)",
          }}
        />
        <span
          className="text-sm font-medium transition-all duration-300"
          style={{
            color: mode === "neon" ? "var(--color-text-secondary)" : "var(--color-background-base)",
          }}
        >
          {mode === "neon" ? "Energía" : "Foco"}
        </span>
        <Focus
          size={18}
          className="transition-all duration-300"
          style={{
            color: mode === "focus" ? "var(--color-background-base)" : "var(--color-text-secondary)",
          }}
        />
      </div>
    </button>
  );
}
