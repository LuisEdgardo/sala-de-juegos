import React, { useState, useCallback } from 'react';
import { GameState, GameSettings, WordPlacement } from '../../types.ts';
import WordSearchSetupScreen from './WordSearchSetupScreen.tsx';
import WordSearchGameScreen from './WordSearchGameScreen.tsx';
import { generateWordSearch } from '../../utils/wordSearchGenerator.ts';

interface WordSearchProps {
    onBackToMenu: () => void;
}

const WordSearch: React.FC<WordSearchProps> = ({ onBackToMenu }) => {
    const [gameState, setGameState] = useState<GameState>(GameState.SETUP);
    const [gameSettings, setGameSettings] = useState<GameSettings | null>(null);
    const [grid, setGrid] = useState<string[][]>([]);
    const [wordPlacements, setWordPlacements] = useState<WordPlacement[]>([]);
    const [apiError, setApiError] = useState<string | null>(null);

    const handleStartGame = useCallback((settings: GameSettings, words: string[]) => {
        if (words.length === 0) {
            setApiError("La IA no pudo generar palabras. Por favor, intenta con otra categoría.");
            setGameState(GameState.SETUP);
            return;
        }
        setApiError(null);
        const { grid, placements } = generateWordSearch(words, settings.difficulty);
        setGameSettings(settings);
        setGrid(grid);
        setWordPlacements(placements);
        setGameState(GameState.PLAYING);
    }, []);

    const handleGameEnd = useCallback((_score: number) => {
        setGameState(GameState.SETUP);
        setGameSettings(null);
    }, []);

    if (gameState === GameState.PLAYING && gameSettings) {
        return (
            <WordSearchGameScreen
                settings={gameSettings}
                grid={grid}
                wordPlacements={wordPlacements}
                onGameEnd={handleGameEnd}
                onBackToMenu={onBackToMenu}
            />
        );
    }

    return (
        <WordSearchSetupScreen
            onStartGame={handleStartGame}
            initialError={apiError}
            onBack={onBackToMenu}
        />
    );
};

export default WordSearch;