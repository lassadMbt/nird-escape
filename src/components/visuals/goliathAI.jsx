// src/components/visuals/goliathAI.jsx

// L'IA antagoniste qui commente vos actions
export default function GoliathAI({ message, mood = "neutral" }) {
  const moods = {
    neutral: "bg-blue-500",
    angry: "bg-red-500 animate-pulse",
    confused: "bg-yellow-500",
    defeated: "bg-green-500"
  };

  return (
    <div className="fixed top-4 right-4 w-64 bg-gray-900 border-2 border-red-500 rounded-lg p-4 shadow-2xl animate-slide-in z-50">
      <div className="flex items-center gap-3 mb-2">
        {/* Avatar de l'IA */}
        <div className={`w-12 h-12 rounded-full ${moods[mood]} flex items-center justify-center text-2xl`}>
          🤖
        </div>
        <div>
          <h3 className="font-bold text-red-400">GOLIATH IA</h3>
          <p className="text-xs text-gray-400">Système de Contrôle</p>
        </div>
      </div>
      {/* Message de l'IA */}
      <p className="text-sm text-gray-200 italic">"{message}"</p>
    </div>
  );
}