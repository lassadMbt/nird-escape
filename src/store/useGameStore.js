// src/store/useGameStore.js


// Gestion de l'état global du jeu avec Zustand
import { create } from 'zustand';

export const useGameStore = create((set) => ({
  // États
  currentLevel: 0,
  levels: [],
  score: 0,
  inventory: [],
  hackingProgress: 0,

  // Actions
  loadLevels: (levels) => set({ levels }),
  
  nextLevel: () => set((state) => ({
    currentLevel: state.currentLevel + 1,
    hackingProgress: 0
  })),
  
  addScore: (points) => set((state) => ({
    score: state.score + points
  })),
  
  addToInventory: (item) => set((state) => ({
    inventory: [...state.inventory, item]
  })),
  
  setHackingProgress: (progress) => set({ hackingProgress: progress }),
  
  resetGame: () => set({
    currentLevel: 0,
    score: 0,
    inventory: [],
    hackingProgress: 0
  })
}));