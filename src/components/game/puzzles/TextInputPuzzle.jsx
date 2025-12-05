// src/components/game/puzzles/TextInputPuzzle.jsx


// Puzzle texte - Design terminal simplifié
import { useState } from "react";
import HintBox from "../hintBox";

export default function TextInputPuzzle({ puzzle, onSolved }) {
  const [input, setInput] = useState("");
  const [hintIndex, setHintIndex] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [attempts, setAttempts] = useState([]);

  const checkAnswer = () => {
    const isCorrect = puzzle.solution.some(
      (sol) => sol.toLowerCase().trim() === input.toLowerCase().trim()
    );

    setAttempts([...attempts, { text: input, correct: isCorrect }]);

    if (isCorrect) {
      setTimeout(() => onSolved(puzzle.score), 500);
    } else {
      setWrong(true);
      if (hintIndex < puzzle.hints.length) setHintIndex(hintIndex + 1);
      setInput("");
    }
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-lg rounded-2xl p-6 border-2 border-cyan-500/50 font-mono">
      
      {/* En-tête terminal */}
      <div className="bg-slate-800 rounded-xl p-4 mb-4 border border-slate-700">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-2 text-xs text-gray-400">terminal@nird</span>
        </div>
        <p className="text-cyan-400 text-sm mb-1">$ mission.execute()</p>
        <p className="text-gray-300">{puzzle.prompt}</p>
      </div>

      {/* Historique des tentatives */}
      {attempts.length > 0 && (
        <div className="bg-slate-800/50 rounded-xl p-3 mb-4 max-h-32 overflow-y-auto border border-slate-700">
          {attempts.map((attempt, idx) => (
            <div 
              key={idx} 
              className={`text-sm mb-1 ${attempt.correct ? 'text-green-400' : 'text-red-400'}`}
            >
              <span className="text-gray-500">$</span> {attempt.text}
              <span className="ml-2 text-xs">
                {attempt.correct ? '✓ ACCÈS ACCORDÉ' : '✗ ACCÈS REFUSÉ'}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <div className="flex-1 flex items-center bg-slate-800 rounded-xl px-4 border-2 border-cyan-500/50 focus-within:border-cyan-400 transition-colors">
          <span className="text-cyan-400 mr-2">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
            className="flex-1 bg-transparent text-cyan-400 outline-none py-3 placeholder-gray-600"
            placeholder="Entrez votre réponse..."
            autoFocus
          />
        </div>
        <button
          onClick={checkAnswer}
          
          className="btn-primary">
          VALIDER
        </button>
      </div>

      {/* Indice */}
      {wrong && hintIndex > 0 && (
        <div className="mt-4">
          <HintBox hint={puzzle.hints[hintIndex - 1]} type="info" />
        </div>
      )}
    </div>
  );
}