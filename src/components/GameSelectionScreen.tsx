import React from 'react';
import { Game } from '../types.ts';

interface GameSelectionScreenProps {
  onSelectGame: (game: Game) => void;
}

const GameCard: React.FC<{ title: string; description: string; emoji: string; onClick: () => void }> = ({ title, description, emoji, onClick }) => (
    <button
        onClick={onClick}
        className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300 ease-in-out text-center w-full md:w-80"
    >
        <div className="text-7xl mb-4">{emoji}</div>
        <h3 className="text-3xl font-bold text-sky-600 mb-2">{title}</h3>
        <p className="text-slate-600">{description}</p>
    </button>
);


const GameSelectionScreen: React.FC<GameSelectionScreenProps> = ({ onSelectGame }) => {
  return (
    <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">Sala de Juegos</h1>
        <h2 className="text-2xl text-amber-300 font-semibold mb-12 drop-shadow-md">Mágica</h2>
        <div className="flex flex-col md:flex-row gap-8">
           <GameCard 
                title="Sopa de Letras"
                description="Encuentra las palabras ocultas en la cuadrícula."
                emoji="🔍"
                onClick={() => onSelectGame('word-search')}
           />
           <GameCard 
                title="Juego de Memoria"
                description="Voltea las cartas y encuentra todas las parejas."
                emoji="🧠"
                onClick={() => onSelectGame('memory')}
           />
        </div>
    </div>
  );
};

export default GameSelectionScreen;