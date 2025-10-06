import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, MemoryDifficulty } from '../types.ts';
import { API_KEY } from '../apiKey';

let ai: GoogleGenAI | null = null;

const getGenAIClient = (): GoogleGenAI => {
    if (!ai) {
        try {
            ai = new GoogleGenAI({ apiKey: API_KEY });
        } catch (error) {
            console.error("Error initializing GenAI client:", error);
            // Propagate the error to be caught by the UI components
            throw error;
        }
    }
    return ai;
};

// --- Word Search Functions ---

const getWordCountByDifficulty = (difficulty: Difficulty): number => {
    switch(difficulty) {
        case Difficulty.EASY: return 5;
        case Difficulty.MEDIUM: return 8;
        case Difficulty.HARD: return 10;
        default: return 5;
    }
};

export const getWordsForCategory = async (category: string, difficulty: Difficulty): Promise<string[]> => {
    const wordCount = getWordCountByDifficulty(difficulty);
    const maxWordLength = difficulty - 1;
    
    try {
        const client = getGenAIClient();
        const prompt = `Genera una lista de ${wordCount} palabras en español relacionadas con la categoría "${category}" para una sopa de letras para niños. Las palabras no deben tener más de ${maxWordLength} letras, no deben contener espacios ni caracteres especiales, y deben estar en mayúsculas.`;

        const response = await client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        words: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ['words']
                }
            },
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);

        if (result && Array.isArray(result.words)) {
            return result.words
                .map((word: unknown) => String(word).toUpperCase().replace(/[^A-Z]/g, ''))
                .filter(word => word.length > 0 && word.length <= maxWordLength)
                .slice(0, wordCount);
        } else {
            throw new Error("La respuesta de la IA no tiene el formato esperado.");
        }
    } catch (error) {
        console.error("Error al obtener palabras de la API de Gemini:", error);
        throw new Error("No se pudieron generar las palabras. Revisa la categoría o inténtalo más tarde.");
    }
};

// --- Memory Game Functions ---

export const getPairsForCategory = async (category: string, difficulty: MemoryDifficulty): Promise<string[]> => {
    const pairCount = difficulty / 2;
    
    try {
        const client = getGenAIClient();
        const prompt = `Genera una lista de ${pairCount} conceptos únicos en español relacionados con "${category}" para un juego de memoria para niños. Deben ser palabras cortas y simples, de una sola palabra, y en mayúsculas.`;

        const response = await client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        pairs: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ['pairs']
                }
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);

        if (result && Array.isArray(result.pairs)) {
            return result.pairs
                .map((word: unknown) => String(word).toUpperCase().replace(/[^A-Z\s]/g, ''))
                .filter(word => word.length > 0)
                .slice(0, pairCount);
        } else {
            throw new Error("La respuesta de la IA no tiene el formato esperado.");
        }
    } catch (error) {
        console.error("Error al obtener pares de la API de Gemini:", error);
        throw new Error("No se pudieron generar los pares. Revisa la categoría o inténtalo más tarde.");
    }
};