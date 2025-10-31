import React from 'react';
import { Spinner } from './Spinner';

interface GeneratorCardProps {
  name: string;
  setName: (name: string) => void;
  mood: string;
  setMood: (mood: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  error: string | null;
}

export const GeneratorCard: React.FC<GeneratorCardProps> = ({
  name, setName, mood, setMood, onSubmit, isLoading, error
}) => {
  // Styles for light mode are kept, dark mode styles will be overridden by the new CSS in index.html
  const inputStyles = "w-full bg-light-surface border border-light-border rounded-lg px-4 py-2 text-light-text placeholder:text-light-text/50 focus:outline-none focus:ring-2 focus:ring-light-accent transition-all dark:text-dark-text dark:placeholder:text-dark-text/50";
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-form bg-light-surface p-6 sm:p-8 rounded-4xl shadow-card-light transition-all duration-300 dark:bg-transparent dark:border-none dark:shadow-none"
    >
      <div className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-light-text/80 dark:text-dark-text/80 mb-2">Name(s)</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Elara, Kai"
            maxLength={100}
            className={inputStyles}
            required
          />
        </div>
        <div>
          <label htmlFor="mood" className="block text-sm font-medium text-light-text/80 dark:text-dark-text/80 mb-2">Mood/Theme (optional)</label>
          <input
            id="mood"
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder="e.g., autumn nostalgia"
            maxLength={120}
            className={inputStyles}
          />
        </div>
        <div className="pt-2">
            <button
                type="submit"
                disabled={isLoading || !name.trim()}
                className="submit-button w-full flex items-center justify-center bg-light-accent text-light-surface font-medium py-3 px-4 rounded-xl-12 transition-transform duration-200 ease-in-out hover:scale-[1.05] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-light-surface focus:ring-light-accent disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
            >
                {isLoading ? <Spinner /> : 'Brew my poem ☕'}
            </button>
        </div>
        {error && <p className="text-center text-red-500 text-sm mt-4">{error}</p>}
      </div>
    </form>
  );
};