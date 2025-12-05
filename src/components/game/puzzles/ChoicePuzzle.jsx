// src/components/game/puzzles/ChoicePuzzle.jsx



// Puzzle à choix multiples - Design épuré
import { useState } from "react";
import HintBox from "../hintBox";
import HackingBar from "../../visuals/HackingBar";
import { useGameStore } from "../../../store/useGameStore";

export default function ChoicePuzzle({ puzzle, onSolved }) {
  const [selected, setSelected] = useState(null);
  const [wrong, setWrong] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const { setHackingProgress, hackingProgress } = useGameStore();

  const handleChoice = (choice) => {
    setSelected(choice.id);
    
    if (choice.good) {
      // Bonne réponse : progression
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setHackingProgress(progress);
        
        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => onSolved(puzzle.score), 500);
        }
      }, 100);
      
    } else {
      // Mauvaise réponse
      setWrong(true);
      if (hintIndex < puzzle.hints.length) {
        setHintIndex(hintIndex + 1);
      }
      setTimeout(() => setSelected(null), 1000);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      
      {/* Question */}
      <div className="mb-6">
        <p className="text-xl text-gray-100 leading-relaxed">
          {puzzle.prompt}
        </p>
      </div>

      {/* Barre de progression si en cours */}
      {hackingProgress > 0 && hackingProgress < 100 && (
        <div className="mb-6">
          <p className="text-cyan-400 mb-2 font-semibold flex items-center gap-2">
            <span className="animate-pulse">⚡</span>
            Analyse en cours...
          </p>
          <HackingBar progress={hackingProgress} />
        </div>
      )}

      {/* Grille de choix */}
      <div className="grid gap-4">
        {puzzle.choices.map((c) => (
          <button
            key={c.id}
            onClick={() => handleChoice(c)}
            disabled={selected !== null}
            className={`p-5 rounded-xl border-2 transition-all duration-300 text-left ${
              selected === c.id
                ? c.good
                  ? 'bg-green-500/20 border-green-400 scale-[1.02]'
                  : 'bg-red-500/20 border-red-400 animate-shake'
                : 'bg-slate-800/50 border-slate-600 hover:bg-slate-700/50 hover:border-slate-500'
            } disabled:cursor-not-allowed`}
          >
            <span className="text-lg font-medium text-white">{c.label}</span>
          </button>
        ))}
      </div>

      {/* Indice si erreur */}
      {wrong && hintIndex > 0 && (
        <div className="mt-4">
          <HintBox hint={puzzle.hints[hintIndex - 1]} type="warning" />
        </div>
      )}
    </div>
  );
}