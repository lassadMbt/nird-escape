// src/components/visuals/HackingBar.jsx



// Barre de progression simple
export default function HackingBar({ progress }) {
  return (
    <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden border border-cyan-500/30">
      <div 
        className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      >
      </div>
    </div>
  );
}