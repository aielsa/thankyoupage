import React from "react";
import { ModeToggle } from "./ModeToggle";
import { Clock } from "lucide-react";
import { useMode } from "../contexts/ModeContext";
import { formatTime } from "../lib/utils";

interface LayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  showLiveIndicator?: boolean;
}

export function Layout({
  children,
  showHeader = true,
  showLiveIndicator = false
}: LayoutProps) {
  const { mode } = useMode();
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: mode === "neon"
          ? "var(--color-background-base)"
          : "var(--color-focus-surface)",
      }}
    >
      {showHeader && (
        <header
          className="sticky top-0 z-50 border-b transition-all duration-300"
          style={{
            backgroundColor: mode === "neon"
              ? "var(--color-surface)"
              : "var(--color-focus-surface)",
            borderColor: mode === "neon"
              ? "var(--color-border)"
              : "var(--color-focus-border)",
            backdropFilter: "blur(10px)",
          }}
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Logo y título */}
              <div className="flex items-center gap-3">
                <div
                  className="text-2xl font-bold text-gradient"
                >
                  AI Growth Lab
                </div>
                {showLiveIndicator && (
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-opacity-20"
                    style={{
                      backgroundColor: "var(--color-error)",
                      border: "1px solid var(--color-error)",
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: "var(--color-error)" }}
                    />
                    <span
                      className="text-xs font-medium"
                      style={{ color: "var(--color-error)" }}
                    >
                      EN VIVO
                    </span>
                  </div>
                )}
              </div>

              {/* Barra de estado */}
              <div className="flex items-center gap-4">
                {/* Reloj sincronizado */}
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                  style={{
                    backgroundColor: mode === "neon"
                      ? "var(--color-surface-elevated)"
                      : "var(--color-focus-surface)",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderColor: mode === "neon"
                      ? "var(--color-border)"
                      : "var(--color-focus-border)",
                  }}
                >
                  <Clock size={16} style={{ color: "var(--color-text-secondary)" }} />
                  <span
                    className="text-sm font-mono"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {formatTime(currentTime)}
                  </span>
                </div>

                {/* Toggle Modo */}
                <ModeToggle />
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Contenido principal */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer opcional */}
      <footer
        className="mt-auto border-t py-6"
        style={{
          borderColor: mode === "neon"
            ? "var(--color-border)"
            : "var(--color-focus-border)",
        }}
      >
        <div className="container mx-auto px-4">
          <p
            className="text-center caption"
            style={{ color: "var(--color-text-muted)" }}
          >
            AI Growth Lab Hub · 2026 · Construido con energía y claridad
          </p>
        </div>
      </footer>
    </div>
  );
}
