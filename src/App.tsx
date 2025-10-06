import React, { useState } from 'react';
import GameSelectionScreen from './components/GameSelectionScreen.tsx';
import WordSearch from './components/word-search/WordSearch.tsx';
import MemoryGame from './components/memory/MemoryGame.tsx';
import { Game } from './types.ts';

const App: React.FC = () => {
    const [currentGame, setCurrentGame] = useState<Game | null>(null);

    const selectGame = (game: Game) => setCurrentGame(game);
    const backToMenu = () => setCurrentGame(null);

    const renderGame = () => {
        switch (currentGame) {
            case 'word-search':
                return <WordSearch onBackToMenu={backToMenu} />;
            case 'memory':
                return <MemoryGame onBackToMenu={backToMenu} />;
            default:
                return <GameSelectionScreen onSelectGame={selectGame} />;
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br from-sky-200 to-indigo-200">
            {renderGame()}
        </div>
    );
};

export default App;