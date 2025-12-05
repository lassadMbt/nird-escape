
// src/pages/lobby.jsx
// Lobby : choix du rôle avec cartes accessibles
import { Link } from "react-router-dom";

export default function Lobby() {
  const roles = [
    { id: "eleve", label: "Élève", emoji: "🧑‍🎓", desc: "Découvre et apprends en t'amusant" },
    { id: "prof", label: "Enseignant", emoji: "👩‍🏫", desc: "Oriente la progression pédagogique" },
    { id: "parent", label: "Parent", emoji: "🧑‍👩‍👧‍👦", desc: "Soutiens l'apprentissage à la maison" },
  ];

  return (
    <main className="min-h-screen bg-gray-800 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-green-400">Choisis ton rôle</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((r) => (
            <Link
              key={r.id}
              to="/game"
              className="group block rounded-2xl p-6 bg-white/6 border border-white/8 hover:bg-white/8 focus:ring-4 focus:ring-cyan-400/20 transition"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl">{r.emoji}</div>
                <div>
                  <h3 className="text-2xl font-semibold">{r.label}</h3>
                  <p className="text-gray-300 mt-1">{r.desc}</p>
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-400">Commencer en tant que {r.label.toLowerCase()}</div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}