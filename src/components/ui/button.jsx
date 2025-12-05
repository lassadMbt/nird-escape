// src/components/ui/button.jsx

export default function Button({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-3 bg-green-500 hover:bg-green-600 rounded-xl font-bold transition ${className}`}
    >
      {children}
    </button>
  );
}
