// src/pages/game/level.jsx
// Page de jeu - UI améliorée pour le niveau
import { useEffect, useState } from "react";
import { useGameStore } from "../../store/useGameStore";
import PuzzleRenderer from "../../components/game/puzzleRenderer";
import Inventory from "../../components/game/inventory";
import useTimer from "../../hooks/useTimer";

export default function Level({ onComplete }) {
  const { levels, currentLevel, nextLevel, addScore, addToInventory, inventory, score } = useGameStore();
  const level = levels?.[currentLevel];

  const [goliathMessage, setGoliathMessage] = useState("");
  const [showGoliath, setShowGoliath] = useState(false);

  const { timeLeft, start, stop } = useTimer(level?.timeLimit || 180, () => {
    setGoliathMessage("⏱️ Temps écoulé — redirection...");
    setShowGoliath(true);
    setTimeout(() => {
      setShowGoliath(false);
      nextLevel();
    }, 1500);
  });

  useEffect(() => {
    if (!level) return;
    start();
    setGoliathMessage(level.goliathTaunt || "Vous ne passerez pas !");
    setShowGoliath(true);
    const t = setTimeout(() => setShowGoliath(false), 2800);
    return () => clearTimeout(t);
  }, [level, start]);

  if (!level) {
    if (typeof onComplete === "function") onComplete();
    return null;
  }

  const onSolved = (scorePoints) => {
    addScore(scorePoints);
    stop();
    setGoliathMessage("❌ Impossible... Vous avez réussi !");
    setShowGoliath(true);

    if (level.reward) addToInventory(level.reward);

    setTimeout(() => {
      setShowGoliath(false);
      if (currentLevel < levels.length - 1) nextLevel();
      else if (typeof onComplete === "function") onComplete();
    }, 1200);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-8">
      {showGoliath && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[min(96%,28rem)] z-50">
          <div className="bg-red-600/95 text-white p-4 rounded-xl shadow-lg border border-red-400 flex gap-3 items-start">
            <div className="text-2xl">🤖</div>
            <div className="flex-1">
              <div className="font-bold">GOLIATH SYSTÈME</div>
              <div className="text-sm mt-1">{goliathMessage}</div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <div className="bg-white/6 backdrop-blur-md rounded-2xl p-5 mb-6 border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🔒</div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-cyan-300">{level.title}</h2>
                  <div className="text-sm text-gray-400">Niveau {currentLevel + 1} sur {levels.length}</div>
                </div>
              </div>
              <p className="text-gray-300 mt-3">{level.description}</p>
            </div>

            <div className="flex items-center gap-3">
              <div className={`rounded-xl px-4 py-2 bg-slate-800/40 border border-slate-700 text-center`}>
                <div className="text-xs text-gray-400">Temps</div>
                <div className={`font-mono font-bold text-2xl ${timeLeft < 30 ? 'text-red-400 animate-pulse' : 'text-cyan-300'}`}>
                  {minutes}:{String(seconds).padStart(2, '0')}
                </div>
              </div>
              <div className="rounded-xl px-4 py-2 bg-slate-800/40 border border-slate-700 text-center">
                <div className="text-xs text-gray-400">Score</div>
                <div className="font-mono font-bold text-2xl text-green-300">{score}</div>
              </div>
            </div>
          </div>
        </div>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 bg-white/4 rounded-2xl p-4 border border-white/6">
            <PuzzleRenderer puzzle={level} onSolved={onSolved} />
          </section>

          <aside className="bg-white/4 rounded-2xl p-4 border border-white/6 h-min">
            <h3 className="font-semibold text-lg text-gray-100 mb-3">Inventaire</h3>
            <Inventory items={inventory} />
            <div className="mt-4 text-sm text-gray-300">Récupère des outils en fin de niveau pour t'aider.</div>
          </aside>
        </main>
      </div>
    </div>
  );
}