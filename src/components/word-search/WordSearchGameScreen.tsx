import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GameSettings, WordPlacement, Cell } from '../../types.ts';
import GameGrid from './GameGrid.tsx';
import WordList from './WordList.tsx';
import Scoreboard from './Scoreboard.tsx';
import VictoryModal from './VictoryModal.tsx';

interface GameScreenProps {
  settings: GameSettings;
  grid: string[][];
  wordPlacements: WordPlacement[];
  onGameEnd: (score: number) => void;
  onBackToMenu: () => void;
}

const WordSearchGameScreen: React.FC<GameScreenProps> = ({ settings, grid, wordPlacements, onGameEnd, onBackToMenu }) => {
  const [score, setScore] = useState(0);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [time, setTime] = useState(settings.timer ? 180 : 0);
  
  const wordsToFind = useMemo(() => wordPlacements.map(p => p.word), [wordPlacements]);

  useEffect(() => {
    if (!settings.timer || isFinished) return;

    if (time === 0) {
      setIsFinished(true);
      return;
    }

    const intervalId = setInterval(() => {
      setTime(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [time, settings.timer, isFinished]);

  const handleWordFound = useCallback((word: string) => {
    if (foundWords.includes(word)) return;
    setFoundWords(prev => [...prev, word]);
    const basePoints = word.length * 10;
    const timeBonus = settings.timer ? Math.max(0, time) : 50;
    setScore(prev => prev + basePoints + timeBonus);
  }, [foundWords, time, settings.timer]);

  useEffect(() => {
    if (foundWords.length > 0 && foundWords.length === wordsToFind.length) {
      setIsFinished(true);
    }
  }, [foundWords, wordsToFind.length]);
  
  const handleModalClose = () => {
     onGameEnd(score);
  }

  return (
    <div className="container mx-auto p-4 lg:p-8 relative">
       {isFinished && <VictoryModal score={score} onPlayAgain={handleModalClose} />}
       <button 
         onClick={onBackToMenu} 
         className="absolute top-4 left-4 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 group"
         title="Volver al menú"
       >
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-600 group-hover:text-sky-600 transition-colors" viewBox="0 0 20 20" fill="currentColor">
           <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
         </svg>
       </button>
      <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
        <div className="w-full lg:w-auto flex-shrink-0">
          <GameGrid 
            grid={grid} 
            wordPlacements={wordPlacements} 
            onWordFound={handleWordFound}
            foundWords={foundWords}
          />
        </div>
        <div className="w-full lg:w-64 xl:w-80 bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg space-y-6">
          <Scoreboard score={score} time={time} timerEnabled={settings.timer} />
          <WordList words={wordsToFind} foundWords={foundWords} />
        </div>
      </div>
    </div>
  );
};

export default WordSearchGameScreen;