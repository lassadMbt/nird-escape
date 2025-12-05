// src/components/game/inventory.jsx



// Inventaire - Design carte simple
export default function Inventory({ items }) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      <h3 className="text-2xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
        <span>🎒</span> Inventaire
      </h3>
      
      {items.length === 0 ? (
        <p className="text-gray-400 italic text-center py-4">
          Aucun objet récupéré pour le moment
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 p-4 rounded-xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300"
            >
              <p className="text-white font-medium">{item}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}