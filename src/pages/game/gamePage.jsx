// src/pages/game/gamePage.jsx
// Point d'entrée du jeu : charge les niveaux puis affiche le Level
import { useEffect } from "react";
import { useGameStore } from "../../store/useGameStore";
import Level from "./level";
import PageTransition, { ParticleBackground } from "../../components/transitions/PageTransition";

export default function GamePage({ onComplete }) {
  const { loadLevels, levels } = useGameStore();

  useEffect(() => {
    import("../../data/levels.json")
      .then((data) => loadLevels(data.default || data))
      .catch((err) => console.error("JSON ERROR:", err));
  }, [loadLevels]);

  // Loading state: show an animated transition + particle background
  if (!levels || levels.length === 0) {
    return (
      <PageTransition type="slide-bottom" duration={600}>
        <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-10 relative">
          <ParticleBackground count={28} color="#06b6d4" />
          <div className="text-center z-10">
            <div className="mb-4 text-6xl animate-spin">⏳</div>
            <div className="text-lg font-medium">Chargement des niveaux...</div>
            <p className="mt-3 text-sm text-gray-400">Prépare ton esprit critique — l'aventure commence bientôt.</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  // When levels are ready, show the Level wrapped in a transition for smooth entry
  return (
    <PageTransition type="fade-slide" duration={500} delay={80}>
      <div className="relative min-h-screen">
        <ParticleBackground count={40} color="#06b6d4" />
        <div className="relative z-10">
          <Level onComplete={onComplete} />
        </div>
      </div>
    </PageTransition>
  );
}