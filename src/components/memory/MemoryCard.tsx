import React from 'react';
import { MemoryCardData } from '../../types.ts';

interface MemoryCardProps {
  card: MemoryCardData;
  onClick: () => void;
}

const MemoryCard: React.FC<MemoryCardProps> = ({ card, onClick }) => {
  const { isFlipped, isMatched, content } = card;

  return (
    <div className="w-20 h-24 md:w-24 md:h-32 perspective" onClick={!isFlipped && !isMatched ? onClick : undefined}>
      <div className={`relative w-full h-full transition-transform duration-500 preserve-3d ${isFlipped || isMatched ? 'rotate-y-180' : ''}`}>
        {/* Card Back */}
        <div className="absolute w-full h-full backface-hidden bg-sky-500 rounded-lg flex items-center justify-center shadow-lg cursor-pointer">
          <span className="text-4xl">🧠</span>
        </div>
        {/* Card Front */}
        <div className={`absolute w-full h-full backface-hidden rounded-lg flex items-center justify-center shadow-lg rotate-y-180 ${isMatched ? 'bg-lime-400 animate-match-dance' : 'bg-white'}`}>
          <span className="text-2xl md:text-3xl font-bold text-slate-700 p-2 text-center break-all">{content}</span>
        </div>
      </div>
       <style>{`
        .perspective { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .backface-hidden { backface-visibility: hidden; }
        @keyframes card-match-dance {
            0% { transform: rotateY(180deg) scale(1) rotate(0); }
            25% { transform: rotateY(180deg) scale(1.1) rotate(-5deg); }
            50% { transform: rotateY(180deg) scale(1.1) rotate(5deg); }
            75% { transform: rotateY(180deg) scale(1.1) rotate(-5deg); }
            100% { transform: rotateY(180deg) scale(1) rotate(0); }
        }
        .animate-match-dance {
            animation: card-match-dance 0.6s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default MemoryCard;
