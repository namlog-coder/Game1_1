
import React, { useMemo } from 'react';
import { GameLevel } from '../types';
import { EMOJIS } from '../constants';

interface GameAreaProps {
  count: number;
  level: GameLevel;
  lastAttemptCorrect: boolean | null;
}

const GameArea: React.FC<GameAreaProps> = ({ count, level, lastAttemptCorrect }) => {
  const items = useMemo(() => {
    const selectedEmoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      emoji: selectedEmoji,
      delay: Math.random() * 0.5,
      rotate: Math.random() * 30 - 15,
      size: level === GameLevel.EASY ? 'text-8xl' : 
            level === GameLevel.MEDIUM ? (Math.random() > 0.5 ? 'text-9xl' : 'text-7xl') : 'text-8xl'
    }));
  }, [count, level]);

  if (count === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center animate-pulse">
        <span className="text-9xl mb-4">🫙</span>
        <p className="text-3xl font-bold text-cyan-700">Trống trơn rồi! Có bao nhiêu nhỉ?</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-8 flex flex-wrap justify-center items-center gap-8 content-center overflow-auto">
      {items.map((item) => (
        <div 
          key={item.id}
          className={`
            relative transform transition-all duration-500 pop-in
            ${item.size}
            ${level === GameLevel.HARD ? 'moving' : ''}
            cursor-default
          `}
          style={{ 
            animationDelay: `${item.delay}s`,
            transform: `rotate(${item.rotate}deg)`
          }}
        >
          {item.emoji}
          {lastAttemptCorrect === false && (
            <div className="absolute -top-4 -right-4 bg-red-500 text-white text-xl font-black w-10 h-10 rounded-full flex items-center justify-center border-2 border-white shadow-lg animate-bounce">
              {item.id + 1}
            </div>
          )}
        </div>
      ))}
      
      {lastAttemptCorrect === true && (
        <div className="absolute inset-0 bg-green-500/10 flex items-center justify-center pointer-events-none">
          <span className="text-9xl animate-ping opacity-50">✨</span>
        </div>
      )}
    </div>
  );
};

export default GameArea;
