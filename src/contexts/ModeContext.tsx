import React, { createContext, useContext, useState, useEffect } from "react";
import type { ViewMode } from "../types";

interface ModeContextType {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  toggleMode: () => void;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>(() => {
    // Cargar preferencia guardada
    const saved = localStorage.getItem("viewMode");
    return (saved as ViewMode) || "neon";
  });

  useEffect(() => {
    // Aplicar atributo data-mode al elemento root
    document.documentElement.setAttribute("data-mode", mode);

    // Guardar preferencia
    localStorage.setItem("viewMode", mode);
  }, [mode]);

  const setMode = (newMode: ViewMode) => {
    setModeState(newMode);
  };

  const toggleMode = () => {
    setModeState((prev) => (prev === "neon" ? "focus" : "neon"));
  };

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (context === undefined) {
    throw new Error("useMode debe usarse dentro de ModeProvider");
  }
  return context;
}
