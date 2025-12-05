// src/components/ui/modal.jsx

export default function Modal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center">
      <div className="bg-gray-800 p-6 rounded-xl shadow-xl max-w-lg text-white">
        {children}

        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}
