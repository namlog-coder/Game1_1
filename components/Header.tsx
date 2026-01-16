
import React from 'react';
import { GameLevel } from '../types';

interface HeaderProps {
  score: number;
  level: GameLevel;
  badges: string[];
}

const Header: React.FC<HeaderProps> = ({ score, level, badges }) => {
  const getLevelName = () => {
    switch(level) {
      case GameLevel.EASY: return 'Cơ bản';
      case GameLevel.MEDIUM: return 'Thử thách';
      case GameLevel.HARD: return 'Siêu nhí';
      default: return '';
    }
  };

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-cyan-200 border-b-4 border-cyan-400">
      <div className="flex flex-col">
        <span className="text-sm font-bold text-cyan-800 uppercase tracking-widest">Cấp độ: {getLevelName()}</span>
        <span className="text-3xl font-black text-cyan-900">Điểm: {score}</span>
      </div>
      
      <div className="flex gap-2 items-center">
        {badges.slice(-5).map((badge, idx) => (
          <span key={idx} className="text-4xl pop-in drop-shadow-sm">{badge}</span>
        ))}
        {badges.length > 5 && <span className="text-xl font-bold text-cyan-800">+{badges.length - 5}</span>}
      </div>
    </header>
  );
};

export default Header;
