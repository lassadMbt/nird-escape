// src/components/ui/SoundToggle.jsx

// Bouton pour activer/désactiver les sons
import { useState } from 'react';
import { soundManager } from '../../assets/sounds/soundManager';

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(true);

  const toggleSound = () => {
    const newState = soundManager.toggle();
    setEnabled(newState);
    soundManager.play('click');
  };

  return (
    <button
      onClick={toggleSound}
      className="fixed top-4 left-4 z-50 bg-gray-800 hover:bg-gray-700 p-3 rounded-full border-2 border-green-500 transition-all transform hover:scale-110 shadow-lg"
      title={enabled ? 'Désactiver les sons' : 'Activer les sons'}
    >
      <span className="text-2xl">
        {enabled ? '🔊' : '🔇'}
      </span>
    </button>
  );
}