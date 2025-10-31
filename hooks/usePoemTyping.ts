
import { useState, useEffect } from 'react';

export function usePoemTyping(text: string, speed: number = 35): string {
  const [displayedText, setDisplayedText] = useState('');
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(text);
      return;
    }

    setDisplayedText('');
    if (text) {
      let i = 0;
      const timer = setInterval(() => {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
        if (i === text.length) {
          clearInterval(timer);
        }
      }, speed);
      return () => clearInterval(timer);
    }
  }, [text, speed, prefersReducedMotion]);

  return displayedText;
}
