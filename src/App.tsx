import React from "react";
import { ModeProvider } from "./contexts/ModeContext";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { CheckpointPage } from "./pages/CheckpointPage";
import { QuizPage } from "./pages/QuizPage";
import { QAPage } from "./pages/QAPage";
import { PollsPage } from "./pages/PollsPage";
import { ResourcesPage } from "./pages/ResourcesPage";

function App() {
  const [currentPage, setCurrentPage] = React.useState(() => {
    // Simple hash-based routing
    const hash = window.location.hash.slice(1) || "home";
    return hash;
  });

  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || "home";
      setCurrentPage(hash);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "checkpoint":
        return <CheckpointPage />;
      case "quiz":
        return <QuizPage />;
      case "qa":
        return <QAPage />;
      case "polls":
        return <PollsPage />;
      case "resources":
        return <ResourcesPage />;
      case "home":
      default:
        return <HomePage />;
    }
  };

  return (
    <ModeProvider>
      <Layout showHeader={true} showLiveIndicator={currentPage === "home"}>
        {renderPage()}
      </Layout>

      {/* Navegación de desarrollo (temporal) */}
      <div
        style={{
          position: "fixed",
          bottom: "1rem",
          right: "1rem",
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "0.5rem",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          zIndex: 1000,
          maxWidth: "200px",
        }}
      >
        <div
          style={{
            fontSize: "0.75rem",
            fontWeight: "bold",
            color: "var(--color-text-muted)",
            marginBottom: "0.5rem",
          }}
        >
          DEV NAV
        </div>
        {[
          { name: "Home", path: "home" },
          { name: "Checkpoint", path: "checkpoint" },
          { name: "Quiz", path: "quiz" },
          { name: "Q&A", path: "qa" },
          { name: "Polls", path: "polls" },
          { name: "Resources", path: "resources" },
        ].map((link) => (
          <a
            key={link.path}
            href={`#${link.path}`}
            style={{
              fontSize: "0.875rem",
              color:
                currentPage === link.path
                  ? "var(--current-primary)"
                  : "var(--color-text-secondary)",
              textDecoration: "none",
              padding: "0.25rem 0.5rem",
              borderRadius: "0.25rem",
              backgroundColor:
                currentPage === link.path
                  ? "rgba(124, 255, 178, 0.1)"
                  : "transparent",
              fontWeight: currentPage === link.path ? "600" : "normal",
            }}
          >
            {link.name}
          </a>
        ))}
      </div>
    </ModeProvider>
  );
}

export default App;
