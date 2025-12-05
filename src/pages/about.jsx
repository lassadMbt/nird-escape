// src/pages/about.jsx
// Page À propos - claire et concise
export default function About() {
  return (
    <main className="min-h-screen bg-gray-900 text-white p-10">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-green-400 mb-6">À propos du projet NIRD</h2>

        <p className="text-gray-300 leading-relaxed text-lg mb-4">
          Ce jeu sensibilise au Numérique Inclusif, Responsable et Durable. Il met en scène des
          problématiques réelles : obsolescence programmée, souveraineté numérique, logiciels libres,
          réemploi et autonomie pédagogique.
        </p>

        <section className="bg-white/6 p-6 rounded-2xl border border-white/8">
          <h3 className="font-semibold text-xl text-cyan-300 mb-3">Objectifs pédagogiques</h3>
          <ul className="list-disc pl-5 text-gray-300 space-y-2">
            <li>Découvrir les alternatives libres et respectueuses de la vie privée.</li>
            <li>Apprendre à prolonger la durée de vie du matériel.</li>
            <li>Encourager l'autonomie numérique chez les élèves et enseignants.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}