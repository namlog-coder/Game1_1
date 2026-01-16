
import React from 'react';

interface ControlPanelProps {
  onAnswer: (val: number) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ onAnswer }) => {
  const buttons = [
    { val: 0, color: 'bg-orange-400 hover:bg-orange-500 shadow-orange-700' },
    { val: 1, color: 'bg-green-400 hover:bg-green-500 shadow-green-700' },
    { val: 2, color: 'bg-blue-400 hover:bg-blue-500 shadow-blue-700' },
    { val: 3, color: 'bg-purple-400 hover:bg-purple-500 shadow-purple-700' },
    { val: 4, color: 'bg-pink-400 hover:bg-pink-500 shadow-pink-700' },
    { val: 5, color: 'bg-yellow-400 hover:bg-yellow-500 shadow-yellow-700' },
  ];

  return (
    <div className="flex md:flex-col flex-wrap justify-center items-center gap-4 h-full">
      {buttons.map((btn) => (
        <button
          key={btn.val}
          onClick={() => onAnswer(btn.val)}
          className={`
            ${btn.color}
            w-20 h-20 md:w-32 md:h-32 
            rounded-full 
            text-white text-4xl md:text-6xl font-black 
            flex items-center justify-center 
            shadow-[0_8px_0_0] 
            active:shadow-none active:translate-y-2 
            transition-all transform
          `}
        >
          {btn.val}
        </button>
      ))}
    </div>
  );
};

export default ControlPanel;
