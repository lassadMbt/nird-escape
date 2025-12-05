// src/pages/game/gameOver.jsx
// Page de fin - UI claire et responsive
import { useGameStore } from "../../store/useGameStore";

export default function GameOver({ onRestart }) {
  const { score, inventory } = useGameStore();

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-slate-900 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="bg-white/6 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-xl">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-green-500/10 border border-green-400/20 mx-auto mb-4 animate-bounce">
              <span className="text-6xl">🎉</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent">
              Mission Accomplie !
            </h1>
            <p className="text-green-200 mt-2">Tu as libéré le village numérique 🏆</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-2xl p-5 bg-slate-900/30 border border-green-500/20 text-center">
              <div className="text-4xl font-bold text-green-300">{score}</div>
              <div className="text-sm text-gray-300 mt-1">Points gagnés</div>
            </div>
            <div className="rounded-2xl p-5 bg-slate-900/30 border border-blue-500/20 text-center">
              <div className="text-4xl font-bold text-blue-300">{inventory.length}</div>
              <div className="text-sm text-gray-300 mt-1">Outils récupérés</div>
            </div>
          </div>

          <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700 mb-6">
            <h3 className="text-lg font-semibold text-green-300 mb-3 flex items-center gap-2">🎓 Ce que tu as appris</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>✓ Linux peut remplacer Windows sur du matériel ancien</li>
              <li>✓ Les logiciels libres respectent la vie privée</li>
              <li>✓ L'obsolescence programmée peut être combattue</li>
              <li>✓ La souveraineté numérique est atteignable localement</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={onRestart}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 font-semibold shadow hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-emerald-400/30"
            >
              🔄 Rejouer
            </button>
            <a
              href="https://nird.forge.apps.education.fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-slate-700 text-white font-semibold text-center shadow hover:bg-slate-600"
            >
              🌐 Découvrir NIRD
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-gray-400 italic">"Le numérique libre, c'est la liberté de choisir son avenir"</p>
      </div>
    </main>
  );
}