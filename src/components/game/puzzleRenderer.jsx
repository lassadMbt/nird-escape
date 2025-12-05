// src/components/game/puzzleRenderer.jsx

// Composant qui choisit quel type de puzzle afficher
import ChoicePuzzle from "./puzzles/ChoicePuzzle";
import TextInputPuzzle from "./puzzles/TextInputPuzzle";

export default function PuzzleRenderer({ puzzle, onSolved }) {
  if (!puzzle) return <p className="text-white">Chargement...</p>;

  // Switch selon le type de puzzle
  switch (puzzle.type) {
    case "choice":
      return <ChoicePuzzle puzzle={puzzle} onSolved={onSolved} />;
    case "text-input":
      return <TextInputPuzzle puzzle={puzzle} onSolved={onSolved} />;
    default:
      return <div className="text-red-400">Type de puzzle inconnu : {puzzle.type}</div>;
  }
}