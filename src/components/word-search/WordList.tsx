import React from 'react';

interface WordListProps {
  words: string[];
  foundWords: string[];
}

const WordList: React.FC<WordListProps> = ({ words, foundWords }) => {
  return (
    <div>
      <h3 className="text-2xl font-bold text-sky-700 mb-4 text-center">Palabras</h3>
      <ul className="space-y-2">
        {words.map(word => (
          <li
            key={word}
            className={`text-lg font-medium text-slate-600 transition-all duration-300 relative ${
              foundWords.includes(word) ? 'text-slate-400' : ''
            }`}
          >
            <span className={`transition-all duration-500 ease-out bg-lime-300 h-1 absolute left-0 top-1/2 transform -translate-y-1/2 ${foundWords.includes(word) ? 'w-full' : 'w-0'}`}></span>
            <span className="relative">{word}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WordList;
