
import React from 'react';

interface RewardModalProps {
  show: boolean;
  badge: string;
  onClose: () => void;
}

const RewardModal: React.FC<RewardModalProps> = ({ show, badge, onClose }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[3rem] p-10 max-w-sm w-full text-center border-8 border-yellow-400 pop-in relative">
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-8xl">
          🥳
        </div>
        
        <h2 className="text-4xl font-black text-cyan-900 mb-4 mt-8">XUẤT SẮC!</h2>
        <p className="text-xl text-gray-700 mb-6">Bé đã nhận được huy hiệu mới:</p>
        
        <div className="text-9xl mb-10 animate-bounce">
          {badge}
        </div>
        
        <button 
          onClick={onClose}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white text-2xl font-bold py-4 rounded-full shadow-lg transition active:scale-95"
        >
          TIẾP TỤC ĐẾM
        </button>
      </div>
    </div>
  );
};

export default RewardModal;
