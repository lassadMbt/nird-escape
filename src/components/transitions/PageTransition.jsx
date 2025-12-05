// src/components/transitions/PageTransition.jsx
// Component wrapper for smooth page transitions

import { useEffect, useState } from 'react';

export default function PageTransition({ 
  children, 
  type = 'fade-slide', 
  duration = 600,
  delay = 0 
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const animationClasses = {
    'fade-slide': 'fade-slide-in',
    'zoom': 'zoom-in',
    'slide-left': 'slide-in-left',
    'slide-bottom': 'slide-in-bottom',
    'rotate': 'rotate-in',
    'bounce': 'bounce-in',
    'page': 'page-enter'
  };

  return (
    <div 
      className={animationClasses[type] || 'fade-slide-in'}
      style={{ 
        animationDuration: `${duration}ms`,
        animationDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

// Particle background effect
export function ParticleBackground({ count = 30, color = '#06b6d4' }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 20,
    size: 2 + Math.random() * 4
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full opacity-20 animate-float"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: color,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            boxShadow: `0 0 ${particle.size * 2}px ${color}`
          }}
        />
      ))}
    </div>
  );
}

// Glitch text effect
export function GlitchText({ children, active = true }) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 3000);

    return () => clearInterval(interval);
  }, [active]);

  return (
    <span className={`relative inline-block ${isGlitching ? 'animate-glitch' : ''}`}>
      {children}
      {isGlitching && (
        <>
          <span 
            className="absolute top-0 left-0 opacity-70 text-cyan-400"
            style={{ 
              transform: 'translate(-2px, 1px)',
              clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)'
            }}
          >
            {children}
          </span>
          <span 
            className="absolute top-0 left-0 opacity-70 text-red-400"
            style={{ 
              transform: 'translate(2px, -1px)',
              clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)'
            }}
          >
            {children}
          </span>
        </>
      )}
    </span>
  );
}

// Confetti animation component
export function ConfettiEffect({ active, duration = 3000 }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!active) return;

    const colors = ['#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
    const particleCount = 50;
    
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 500,
      duration: 2000 + Math.random() * 1000,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      size: 8 + Math.random() * 8
    }));

    setParticles(newParticles);

    const timer = setTimeout(() => {
      setParticles([]);
    }, duration);

    return () => clearTimeout(timer);
  }, [active, duration]);

  if (!active || particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute animate-confetti-fall"
          style={{
            left: `${particle.left}%`,
            top: '-20px',
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            borderRadius: '50%',
            animationDelay: `${particle.delay}ms`,
            animationDuration: `${particle.duration}ms`,
            transform: `rotate(${particle.rotation}deg)`,
            boxShadow: `0 0 10px ${particle.color}`
          }}
        />
      ))}
    </div>
  );
}

// Animated number counter
export function AnimatedCounter({ value, duration = 2000, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <span className="count-up">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

// Typing animation component
export function TypeWriter({ text, speed = 50, delay = 0, cursor = true }) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      if (currentIndex < text.length) {
        const timer = setTimeout(() => {
          setDisplayedText(prev => prev + text[currentIndex]);
          setCurrentIndex(prev => prev + 1);
        }, speed);

        return () => clearTimeout(timer);
      }
    }, delay);

    return () => clearTimeout(startTimer);
  }, [currentIndex, text, speed, delay]);

  return (
    <span className="font-mono">
      {displayedText}
      {cursor && currentIndex < text.length && (
        <span className="terminal-cursor inline-block w-2 h-5 bg-cyan-400 ml-1 animate-pulse">|</span>
      )}
    </span>
  );
}