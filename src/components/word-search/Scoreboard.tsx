import React from 'react';

interface ScoreboardProps {
  score: number;
  time: number;
  timerEnabled: boolean;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ score, time, timerEnabled }) => {
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-md">
      <div>
        <span className="text-sm font-medium text-slate-500">Puntuación</span>
        <p className="text-3xl font-bold text-amber-500">{score}</p>
      </div>
      {timerEnabled && (
        <div className="text-right">
          <span className="text-sm font-medium text-slate-500">Tiempo</span>
          <p className="text-3xl font-bold text-sky-600">{formatTime(time)}</p>
        </div>
      )}
    </div>
  );
};

export default Scoreboard;
