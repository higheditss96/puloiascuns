import React from 'react';

export const BackgroundAmbiance = () => {
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    return null;
  }
  
  // These are large, blurred, colored circles that slowly drift and fade, simulating warm ambient light or steam.
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-0 overflow-hidden pointer-events-none opacity-0 dark:opacity-100 transition-opacity duration-1000">
        <div className="absolute bottom-0 left-[-10%] w-1/2 h-1/2 bg-dark-accent-focus/5 rounded-full blur-3xl animate-ambient-steam1"></div>
        <div className="absolute top-[-25%] right-[-15%] w-2/3 h-2/3 bg-dark-accent/5 rounded-full blur-3xl animate-ambient-steam2"></div>
        <div className="absolute bottom-[-20%] right-[5%] w-1/2 h-1/2 bg-dark-accent/10 rounded-full blur-3xl animate-ambient-steam3"></div>
    </div>
  );
};