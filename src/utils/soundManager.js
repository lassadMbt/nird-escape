// src/utils/soundManager.js

// Gestionnaire de sons centralisé
class SoundManager {
  constructor() {
    this.sounds = {
      // Sons d'ambiance
      backgroundMusic: new Audio('/assets/sounds/ambient.mp3'),
      
      // Sons d'interface
      click: new Audio('/assets/sounds/click.mp3'),
      hover: new Audio('/assets/sounds/hover.mp3'),
      
      // Sons de jeu
      correct: new Audio('/assets/sounds/correct.mp3'),
      wrong: new Audio('/assets/sounds/wrong.mp3'),
      typing: new Audio('/assets/sounds/typing.mp3'),
      hack: new Audio('/assets/sounds/hack.mp3'),
      alarm: new Audio('/assets/sounds/alarm.mp3'),
      victory: new Audio('/assets/sounds/victory.mp3'),
      
      // Sons de Goliath
      goliathAngry: new Audio('/assets/sounds/goliath-angry.mp3'),
      goliathLaugh: new Audio('/assets/sounds/goliath-laugh.mp3'),
      goliathDefeat: new Audio('/assets/sounds/goliath-defeat.mp3')
    };

    // Configuration des volumes
    this.sounds.backgroundMusic.volume = 0.3;
    this.sounds.backgroundMusic.loop = true;
    
    Object.values(this.sounds).forEach(sound => {
      if (sound !== this.sounds.backgroundMusic) {
        sound.volume = 0.5;
      }
    });

    this.enabled = true;
  }

  play(soundName) {
    if (!this.enabled || !this.sounds[soundName]) return;
    
    const sound = this.sounds[soundName];
    sound.currentTime = 0;
    sound.play().catch(e => console.log('Audio play failed:', e));
  }

  stop(soundName) {
    if (this.sounds[soundName]) {
      this.sounds[soundName].pause();
      this.sounds[soundName].currentTime = 0;
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stop('backgroundMusic');
    }
    return this.enabled;
  }
}

export const soundManager = new SoundManager();