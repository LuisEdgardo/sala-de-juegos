import React from 'react';

interface VictoryModalProps {
  score: number;
  onPlayAgain: () => void;
}

const StarIcon: React.FC<{className?: string; style?: React.CSSProperties}> = ({className, style}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-12 h-12 text-amber-400 ${className}`} style={style}>
        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
    </svg>
);


const VictoryModal: React.FC<VictoryModalProps> = ({ score, onPlayAgain }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-2xl p-8 text-center max-w-md w-full relative overflow-hidden animate-fade-in-up">
        <div className="absolute -top-10 -left-10">
            <StarIcon className="w-24 h-24 opacity-20 transform -rotate-12" />
        </div>
         <div className="absolute -bottom-12 -right-8">
            <StarIcon className="w-32 h-32 opacity-20 transform rotate-12" />
        </div>

        <div className="relative z-10">
            <h2 className="text-4xl font-bold text-lime-600 mb-2">¡Genial!</h2>
            <p className="text-slate-600 text-lg mb-6">Completaste la sopa de letras.</p>
            
            <div className="flex justify-center my-6 space-x-2">
                <StarIcon className="animate-bounce" />
                <StarIcon className="animate-bounce" style={{animationDelay: '0.1s'}} />
                <StarIcon className="animate-bounce" style={{animationDelay: '0.2s'}} />
            </div>

            <div className="bg-sky-100 p-4 rounded-xl mb-8">
                <p className="text-lg text-sky-700">Tu puntuación final</p>
                <p className="text-5xl font-extrabold text-sky-600">{score}</p>
            </div>

            <button
                onClick={onPlayAgain}
                className="w-full px-6 py-3 bg-amber-500 text-white text-xl font-bold rounded-xl shadow-lg hover:bg-amber-600 transform hover:scale-105 transition-all duration-200"
            >
                Jugar de Nuevo
            </button>
        </div>
      </div>
       <style>{`
        @keyframes fade-in-up {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default VictoryModal;
