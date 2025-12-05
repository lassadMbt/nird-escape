// src/hooks/useTimer.js

// Hook personnalisé pour gérer le timer
import { useState, useEffect, useRef } from "react";

export default function useTimer(initialTime = 0, onFinish = () => {}) {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const intervalRef = useRef(null);

  // Démarrer le timer
  const start = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onFinish(); // Appelle la fonction quand le temps est écoulé
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Arrêter le timer
  const stop = () => {
    clearInterval(intervalRef.current);
  };

  // Réinitialiser le timer
  const reset = (value) => {
    clearInterval(intervalRef.current);
    setTimeLeft(value);
  };

  // Nettoyer à la fin
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return { timeLeft, start, stop, reset };
}