import React, { useState, useCallback } from 'react';
import { GameState, MemoryGameSettings } from '../../types.ts';
import MemorySetupScreen from './MemorySetupScreen.tsx';
import MemoryGameScreen from './MemoryGameScreen.tsx';

interface MemoryGameProps {
    onBackToMenu: () => void;
}

const MemoryGame: React.FC<MemoryGameProps> = ({ onBackToMenu }) => {
    const [gameState, setGameState] = useState<GameState>(GameState.SETUP);
    const [gameSettings, setGameSettings] = useState<MemoryGameSettings | null>(null);
    const [pairs, setPairs] = useState<string[]>([]);
    const [apiError, setApiError] = useState<string | null>(null);

    const handleStartGame = useCallback((settings: MemoryGameSettings, generatedPairs: string[]) => {
        if (generatedPairs.length === 0) {
            setApiError("La IA no pudo generar pares. Por favor, intenta con otra categoría.");
            setGameState(GameState.SETUP);
            return;
        }
        setApiError(null);
        setGameSettings(settings);
        setPairs(generatedPairs);
        setGameState(GameState.PLAYING);
    }, []);

    const handleGameEnd = useCallback((_moves: number) => {
        setGameState(GameState.SETUP);
        setGameSettings(null);
    }, []);

    if (gameState === GameState.PLAYING && gameSettings) {
        return (
            <MemoryGameScreen
                settings={gameSettings}
                pairs={pairs}
                onGameEnd={handleGameEnd}
                onBackToMenu={onBackToMenu}
            />
        );
    }

    return (
        <MemorySetupScreen
            onStartGame={handleStartGame}
            initialError={apiError}
            onBack={onBackToMenu}
        />
    );
};

export default MemoryGame;