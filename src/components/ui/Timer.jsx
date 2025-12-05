// src/components/ui/Timer.jsx

export default function Timer({ timeLeft }) {
  return (
    <div className="text-right text-lg text-white">
      ⏳ Temps restant :
      <span className="text-green-400 ml-2">{timeLeft}s</span>
    </div>
  );
}
