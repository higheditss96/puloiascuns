import React, { useRef, useState, useEffect } from 'react';
import { usePoemTyping } from '../hooks/usePoemTyping';

declare const html2canvas: any;

interface PoemPanelProps {
  poem: string;
  onNewPoem: () => void;
}

export const PoemPanel: React.FC<PoemPanelProps> = ({ poem, onNewPoem }) => {
  const displayedPoem = usePoemTyping(poem);
  const poemRef = useRef<HTMLDivElement>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');
  const [isShareSupported, setIsShareSupported] = useState(false);

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      setIsShareSupported(true);
    }
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(poem);
    setCopyStatus('copied');
    setTimeout(() => setCopyStatus('idle'), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'A poem from CAFELUTZA ☕',
          text: poem,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Sharing failed or was cancelled', error);
      }
    }
  };

  const handleSaveImage = () => {
    if (poemRef.current) {
        const isDarkMode = document.documentElement.classList.contains('dark');
        html2canvas(poemRef.current, { 
            backgroundColor: isDarkMode ? '#6F4E37' : '#FFFDF8', // Dark coffee vs light surface
            scale: 2 // for better resolution
        }).then((canvas: HTMLCanvasElement) => {
            const link = document.createElement('a');
            link.download = 'cafelutza-poem.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        });
    }
  };

  const actionButtonStyles = "text-sm font-medium text-light-accent dark:text-dark-accent hover:underline focus:outline-none focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent-focus rounded-md px-2 py-1";

  return (
    <div className="bg-light-surface dark:bg-white/5 dark:backdrop-blur-lg dark:border dark:border-white/10 p-6 sm:p-8 rounded-4xl shadow-card-light dark:shadow-card-dark animate-[fadeIn_300ms_ease-out] transition-all duration-300">
        <div ref={poemRef} className="p-4 bg-transparent">
            <pre className="font-serif text-lg leading-loose text-light-text dark:text-dark-text whitespace-pre-wrap min-h-[144px]">
                {displayedPoem}
            </pre>
        </div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6 border-t border-light-border dark:border-white/10 pt-6">
        <button onClick={handleCopy} className={actionButtonStyles}>
          {copyStatus === 'idle' ? 'Copy' : 'Copied!'}
        </button>
        {isShareSupported && (
          <button onClick={handleShare} className={actionButtonStyles}>
            Share
          </button>
        )}
        <button onClick={handleSaveImage} className={actionButtonStyles}>
          Save as image
        </button>
        <button onClick={onNewPoem} className={actionButtonStyles}>
          New poem
        </button>
      </div>
    </div>
  );
};