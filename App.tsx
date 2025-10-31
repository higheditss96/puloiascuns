import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { GeneratorCard } from './components/GeneratorCard';
import { PoemPanel } from './components/PoemPanel';
import { Footer } from './components/Footer';
import { BackgroundAmbiance } from './components/BackgroundAmbiance';
import { useTheme } from './hooks/useTheme';
import { generatePoem } from './services/geminiService';

export default function App() {
  const [theme, setTheme] = useTheme();
  const [view, setView] = useState<'form' | 'poem'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [name, setName] = useState('');
  const [mood, setMood] = useState('');
  const [poem, setPoem] = useState('');

  const handleGeneratePoem = useCallback(async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter at least one name.');
      return;
    }

    const namesArray = trimmedName.split(',').map(n => n.trim()).filter(Boolean);
    if (namesArray.length === 0) {
        setError('Please enter at least one name.');
        return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const result = await generatePoem(namesArray, mood);
      setPoem(result);
      setView('poem');
    } catch (err) {
      setError('Failed to brew your poem. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [name, mood]);

  const handleNewPoem = () => {
    setView('form');
    // Keep inputs for easy re-generation
  };

  useEffect(() => {
    // Set a default language for accessibility
    document.documentElement.lang = 'en';
  }, []);

  return (
    <div className="bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 font-sans transition-colors duration-200 ease-in-out animate-[fadeIn_300ms_ease-out] relative overflow-hidden vignette-container">
      <BackgroundAmbiance />
      <img 
        src="https://i.imgur.com/XqQXn3p.png" 
        alt="A cup of coffee with latte art" 
        className="absolute top-6 left-6 w-16 h-16 rounded-full shadow-lg opacity-80 dark:opacity-90 z-20 select-none object-cover"
        draggable="false"
      />
      <div className="w-full max-w-2xl mx-auto flex flex-col flex-grow justify-center z-10">
        <Header />
        <main className="w-full transition-all duration-300">
          {view === 'form' ? (
            <GeneratorCard
              name={name}
              setName={setName}
              mood={mood}
              setMood={setMood}
              onSubmit={handleGeneratePoem}
              isLoading={isLoading}
              error={error}
            />
          ) : (
            <PoemPanel poem={poem} onNewPoem={handleNewPoem} />
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}