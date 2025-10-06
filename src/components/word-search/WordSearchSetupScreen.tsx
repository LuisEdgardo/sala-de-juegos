import React, { useState, useEffect } from 'react';
import { GameSettings, Difficulty } from '../../types.ts';
import { getWordsForCategory } from '../../services/geminiService.ts';

interface WordSearchSetupScreenProps {
  onStartGame: (settings: GameSettings, words: string[]) => void;
  initialError: string | null;
  onBack: () => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
);

const WordSearchSetupScreen: React.FC<WordSearchSetupScreenProps> = ({ onStartGame, initialError, onBack }) => {
  const [category, setCategory] = useState<string>('Animales');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.EASY);
  const [timer, setTimer] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(initialError);

  useEffect(() => { setError(initialError); }, [initialError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!category.trim()) {
      setError('Por favor, introduce una categoría.');
      return;
    }
    setIsLoading(true);
    try {
      const words = await getWordsForCategory(category, difficulty);
      const settings: GameSettings = { category, difficulty, timer };
      onStartGame(settings, words);
    } catch (e) {
      setError(e instanceof Error ? `Error de la IA: ${e.message}` : 'Ocurrió un error inesperado.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const difficultyOptions = [
      { value: Difficulty.EASY, label: 'Fácil' },
      { value: Difficulty.MEDIUM, label: 'Medio' },
      { value: Difficulty.HARD, label: 'Difícil' },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-lg text-center transform transition-all duration-500 relative">
       <button onClick={onBack} className="absolute top-4 left-4 text-slate-500 hover:text-sky-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L9.414 11H13a1 1 0 100-2H9.414l1.293-1.293z" clipRule="evenodd" />
          </svg>
      </button>

      <h1 className="text-5xl md:text-6xl font-bold text-sky-600 mb-2 drop-shadow-md">Sopa de Letras</h1>
      <h2 className="text-2xl text-amber-500 font-semibold mb-8">Mágica</h2>
      
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="category" className="block text-xl font-medium text-slate-700 mb-2">Elige un tema</label>
          <input
            id="category"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Ej: Frutas, Países"
            className="w-full px-4 py-3 text-lg border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors"
          />
        </div>

        <div>
            <label className="block text-xl font-medium text-slate-700 mb-3">Selecciona la dificultad</label>
            <div className="grid grid-cols-3 gap-3">
                {difficultyOptions.map(opt => (
                     <button
                        key={opt.value}
                        type="button"
                        onClick={() => setDifficulty(opt.value)}
                        className={`p-3 text-lg font-semibold rounded-xl transition-all duration-200 ${difficulty === opt.value ? 'bg-sky-500 text-white scale-105 shadow-lg' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}
                    >{opt.label}</button>
                ))}
            </div>
        </div>
        
        <div className="flex items-center justify-center pt-2">
            <label htmlFor="timer-toggle" className="flex items-center cursor-pointer">
                <div className="relative">
                    <input type="checkbox" id="timer-toggle" className="sr-only" checked={timer} onChange={() => setTimer(!timer)} />
                    <div className="block bg-gray-300 w-14 h-8 rounded-full"></div>
                    <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${timer ? 'translate-x-full bg-lime-400' : ''}`}></div>
                </div>
                <div className="ml-3 text-slate-700 font-medium text-lg">Temporizador</div>
            </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center gap-3 px-6 py-4 bg-amber-500 text-white text-2xl font-bold rounded-2xl shadow-lg hover:bg-amber-600 disabled:bg-slate-400 transform hover:scale-105 transition-all duration-200"
        >
          {isLoading ? <LoadingSpinner /> : '¡Jugar!'}
        </button>
      </form>
    </div>
  );
};

export default WordSearchSetupScreen;