import React from 'react';

const SteamAnimation = () => {
    const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        return null;
    }

    return (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-2">
            <span className="h-4 w-px bg-light-accent/50 dark:bg-dark-accent/50 animate-steam1"></span>
            <span className="h-4 w-px bg-light-accent/50 dark:bg-dark-accent/50 animate-steam2"></span>
            <span className="h-4 w-px bg-light-accent/50 dark:bg-dark-accent/50 animate-steam3"></span>
        </div>
    );
};


export const Header = () => {
  return (
    <header className="text-center py-8 sm:py-12 relative">
      <SteamAnimation />
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-light-text dark:text-dark-text dark:text-shadow-title-dark tracking-wide-2 animate-steamUp">
        CAFELUTZA ☕
      </h1>
    </header>
  );
};