// src/pages/Home.jsx
// Page d'accueil - UI modernisée et accessible avec animations
import { useNavigate } from 'react-router-dom';
import PageTransition, { 
  ParticleBackground,
  GlitchText 
} from '../components/transitions/PageTransition';

export default function Home({ onStart }) {
  const navigate = useNavigate();

  const handleStart = () => {
    if (onStart) {
      onStart();
    } else {
      navigate('/game');
    }
  };

  return (
    <>
      {/* Animated particle background */}
      <ParticleBackground count={40} color="#06b6d4" />

      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white flex items-center justify-center p-6">
        <PageTransition type="page" duration={600}>
          <div className="w-full max-w-4xl relative z-10">
            
            {/* Animated Header */}
            <header className="mb-8 text-center">
              <PageTransition type="bounce" delay={200}>
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-white/6 backdrop-blur-md border border-white/10 mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                  <span className="text-5xl" aria-hidden>
                    🏰
                  </span>
                </div>
              </PageTransition>

              <PageTransition type="fade-slide" delay={400}>
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                  Le Village Numérique Résistant
                </h1>
              </PageTransition>

              <PageTransition type="fade-slide" delay={600}>
                <p className="mt-2 text-blue-200 text-lg">
                  Escape Game NIRD — Numérique Inclusif & Responsable
                </p>
              </PageTransition>
            </header>

            {/* Animated Content Section */}
            <PageTransition type="zoom" delay={800}>
              <section className="bg-white/6 backdrop-blur-md rounded-3xl p-6 md:p-10 border border-white/10 shadow-lg hover:shadow-2xl hover:border-cyan-400/50 transition-all duration-500">
                <div className="md:flex md:items-start md:gap-8">
                  
                  {/* Mission Card with Animation */}
                  <PageTransition type="slide-left" delay={1000}>
                    <div className="md:w-2/5 mb-6 md:mb-0">
                      <div className="rounded-2xl bg-gradient-to-br from-blue-600/10 to-cyan-600/6 p-6 h-full flex flex-col justify-between hover:scale-105 transition-transform duration-300 border border-cyan-500/20 hover:border-cyan-500/50">
                        <h2 className="text-xl font-bold text-cyan-300 mb-3">
                          Ta mission
                        </h2>
                        <p className="text-gray-300 leading-relaxed">
                          Infiltre les serveurs de{" "}
                          <span className="text-red-400 font-semibold">
                            <GlitchText active={true}>GOLIATH CORP</GlitchText>
                          </span>{" "}
                          pour libérer l'école de l'emprise des Big Tech. Résous des
                          énigmes, découvre le libre et gagne en autonomie.
                        </p>
                        <ul className="mt-4 space-y-2 text-sm text-gray-300">
                          <li className="hover:text-cyan-300 transition-colors">• Durée par niveau adaptée</li>
                          <li className="hover:text-cyan-300 transition-colors">• Récompenses & outils à récupérer</li>
                          <li className="hover:text-cyan-300 transition-colors">• Pensé pour salles et ateliers pédagogiques</li>
                        </ul>
                      </div>
                    </div>
                  </PageTransition>

                  <div className="md:flex-1">
                    {/* Feature Cards with Staggered Animation */}
                    <div className="grid sm:grid-cols-3 gap-4 mb-6">
                      {[
                        {
                          emoji: "🧩",
                          title: "Énigmes",
                          desc: "Logique & résolution",
                        },
                        { emoji: "🆓", title: "Libre", desc: "Logiciels éthiques" },
                        {
                          emoji: "🏆",
                          title: "Autonomie",
                          desc: "Savoirs réutilisables",
                        },
                      ].map((c, index) => (
                        <PageTransition 
                          key={c.title} 
                          type="zoom" 
                          delay={1200 + index * 150}
                        >
                          <div className="rounded-lg bg-gradient-to-br from-blue-600/10 to-cyan-600/6 p-4 text-center hover:bg-slate-700/50 hover:border-cyan-400/50 hover:scale-105 transition-all duration-300 cursor-pointer group border border-transparent">
                            <div className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300">
                              {c.emoji}
                            </div>
                            <div className="font-semibold text-white">{c.title}</div>
                            <div className="text-sm text-gray-300 mt-1">{c.desc}</div>
                          </div>
                        </PageTransition>
                      ))}
                    </div>

                    {/* Animated Button */}
                    <PageTransition type="bounce" delay={1600}>
                      <div className="text-center">
                        <button
                          onClick={handleStart}
                          className="btn-primary group relative overflow-hidden"
                          style={{
                            padding: '1rem 2rem',
                            fontSize: '1.125rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            zIndex: 10,
                            position: 'relative',
                            pointerEvents: 'auto'
                          }}
                        >
                          <span className="relative z-10 flex items-center gap-3">
                            <span className="group-hover:rotate-12 transition-transform duration-300">🚀</span>
                            <span className="font-bold">Commencer l'aventure</span>
                          </span>
                          
                          {/* Animated glow effect on hover */}
                          <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                        </button>
                        
                        <p className="mt-4 text-sm text-gray-400">
                          Numérique Inclusif, Responsable & Durable
                        </p>
                      </div>
                    </PageTransition>
                  </div>
                </div>
              </section>
            </PageTransition>

            {/* Animated Footer */}
            <PageTransition type="fade-slide" delay={1800}>
              <footer className="mt-6 text-center">
                <a
                  className="text-blue-400 hover:text-blue-300 underline relative inline-block hover:scale-105 transition-transform duration-300"
                  href="https://nird.forge.apps.education.fr/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  En savoir plus sur le projet NIRD
                </a>
              </footer>
            </PageTransition>
          </div>
        </PageTransition>
      </main>
    </>
  );
}