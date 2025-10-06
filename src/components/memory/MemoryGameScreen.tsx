import React, { useState, useEffect, useMemo } from 'react';
import { MemoryGameSettings, MemoryCardData } from '../../types.ts';
import { shuffleArray } from '../../utils/arrayUtils.ts';
import MemoryCard from './MemoryCard.tsx';
import VictoryModal from './VictoryModal.tsx';

interface MemoryGameScreenProps {
  settings: MemoryGameSettings;
  pairs: string[];
  onGameEnd: (moves: number) => void;
  onBackToMenu: () => void;
}

const MemoryGameScreen: React.FC<MemoryGameScreenProps> = ({ settings, pairs, onGameEnd, onBackToMenu }) => {
  const [cards, setCards] = useState<MemoryCardData[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isGameWon, setIsGameWon] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    const gameCards = pairs.flatMap(pair => ([
      { id: `${pair}-1`, content: pair, isFlipped: false, isMatched: false },
      { id: `${pair}-2`, content: pair, isFlipped: false, isMatched: false },
    ]));
    setCards(shuffleArray(gameCards));
  }, [pairs]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      setIsChecking(true);
      const [firstIndex, secondIndex] = flippedIndices;
      if (cards[firstIndex].content === cards[secondIndex].content) {
        setCards(prev => prev.map((card, index) => 
          index === firstIndex || index === secondIndex ? { ...card, isMatched: true } : card
        ));
        setFlippedIndices([]);
        setIsChecking(false);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((card, index) =>
            index === firstIndex || index === secondIndex ? { ...card, isFlipped: false } : card
          ));
          setFlippedIndices([]);
          setIsChecking(false);
        }, 1000);
      }
      setMoves(prev => prev + 1);
    }
  }, [flippedIndices, cards]);

  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.isMatched)) {
        setIsGameWon(true);
    }
  }, [cards]);

  const handleCardClick = (index: number) => {
    if (isChecking || cards[index].isFlipped || flippedIndices.length === 2) {
      return;
    }
    setCards(prev => prev.map((card, i) => i === index ? { ...card, isFlipped: true } : card));
    setFlippedIndices(prev => [...prev, index]);
  };
  
  const gridStyle = useMemo(() => {
      const columns = settings.difficulty === 12 ? 4 : (settings.difficulty === 16 ? 4 : 5);
      return { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` };
  }, [settings.difficulty]);

  return (
    <div className="container mx-auto p-4 lg:p-8 flex flex-col items-center relative">
       {isGameWon && <VictoryModal moves={moves} onPlayAgain={() => onGameEnd(moves)} />}
       <button 
         onClick={onBackToMenu} 
         className="absolute top-4 left-4 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 group"
         title="Volver al menú"
       >
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-600 group-hover:text-sky-600 transition-colors" viewBox="0 0 20 20" fill="currentColor">
           <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
         </svg>
       </button>
       <div className="w-full max-w-2xl mb-6 bg-white/70 backdrop-blur-sm p-4 rounded-2xl shadow-lg flex justify-between items-center">
            <h2 className="text-2xl font-bold text-sky-700">Tema: <span className="text-amber-500">{settings.category}</span></h2>
            <div className="text-right">
                <span className="text-sm font-medium text-slate-500">Movimientos</span>
                <p className="text-3xl font-bold text-sky-600">{moves}</p>
            </div>
       </div>
       <div className="grid gap-3 md:gap-4" style={gridStyle}>
            {cards.map((card, index) => (
                <MemoryCard key={card.id} card={card} onClick={() => handleCardClick(index)} />
            ))}
       </div>
    </div>
  );
};

export default MemoryGameScreen;