// src/components/game/hintBox.jsx
// Boîte d'indices - compacte et réutilisable
export default function HintBox({ hint, type = "info" }) {
  if (!hint) return null;

  const map = {
    info: { bg: "bg-blue-500/15 border-blue-400/30 text-blue-100", icon: "💡" },
    warning: { bg: "bg-amber-500/12 border-amber-400/30 text-amber-100", icon: "⚠️" },
    error: { bg: "bg-red-500/12 border-red-400/30 text-red-100", icon: "❌" },
    success: { bg: "bg-green-500/12 border-green-400/30 text-green-100", icon: "✅" },
  };

  const { bg, icon } = map[type] || map.info;

  return (
    <div className={`p-3 rounded-xl border ${bg} backdrop-blur-sm`} role="status" aria-live="polite">
      <div className="flex items-start gap-3">
        <div className="text-2xl flex-shrink-0">{icon}</div>
        <div className="text-sm text-gray-100">{hint}</div>
      </div>
    </div>
  );
}