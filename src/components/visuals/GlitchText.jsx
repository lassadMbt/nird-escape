// src/components/visuals/GlitchText.jsx

// Effet de texte glitché (comme un bug visuel)
export default function GlitchText({ children, active = false }) {
  return (
    <span className={active ? "animate-glitch inline-block" : ""}>
      {children}
    </span>
  );
}