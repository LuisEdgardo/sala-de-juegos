import React from 'react';

interface VictoryModalProps {
  moves: number;
  onPlayAgain: () => void;
}

const VictoryModal: React.FC<VictoryModalProps> = ({ moves, onPlayAgain }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-2xl p-8 text-center max-w-md w-full relative overflow-hidden animate-fade-in-up">
        <div className="relative z-10">
            <h2 className="text-4xl font-bold text-lime-600 mb-2">¡Felicidades!</h2>
            <p className="text-slate-600 text-lg mb-6">Encontraste todas las parejas.</p>
            
            <div className="flex justify-center my-6">
                 <span className="text-6xl animate-bounce">🎉</span>
            </div>

            <div className="bg-sky-100 p-4 rounded-xl mb-8">
                <p className="text-lg text-sky-700">Total de movimientos</p>
                <p className="text-5xl font-extrabold text-sky-600">{moves}</p>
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
