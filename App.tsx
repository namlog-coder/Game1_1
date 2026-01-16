
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, GameLevel } from './types';
import { BADGE_LIST, EMOJIS, VOICES } from './constants';
import { speakText } from './services/geminiService';
import Header from './components/Header';
import GameArea from './components/GameArea';
import ControlPanel from './components/ControlPanel';
import RewardModal from './components/RewardModal';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentCount: 1,
    score: 0,
    level: GameLevel.EASY,
    badges: [],
    isStarted: false,
    showReward: false,
    lastAttemptCorrect: null,
  });

  const generateNewQuestion = useCallback((forceLevel?: GameLevel) => {
    const newCount = Math.floor(Math.random() * 6); // 0 to 5
    setGameState(prev => ({
      ...prev,
      currentCount: newCount,
      lastAttemptCorrect: null,
      level: forceLevel || prev.level
    }));
    
    if (newCount === 0) {
      speakText(VOICES.ZERO);
    } else {
      speakText(VOICES.INSTRUCTION);
    }
  }, []);

  const handleStartGame = () => {
    setGameState(prev => ({ ...prev, isStarted: true }));
    generateNewQuestion(GameLevel.EASY);
  };

  const handleAnswer = (val: number) => {
    if (val === gameState.currentCount) {
      const newScore = gameState.score + 1;
      let newBadges = [...gameState.badges];
      let showReward = false;
      let nextLevel = gameState.level;

      // Award badge every 3 points
      if (newScore % 3 === 0) {
        newBadges.push(BADGE_LIST[Math.floor(Math.random() * BADGE_LIST.length)]);
        showReward = true;
      }

      // Progress level
      if (newScore > 10) nextLevel = GameLevel.HARD;
      else if (newScore > 5) nextLevel = GameLevel.MEDIUM;

      setGameState(prev => ({
        ...prev,
        score: newScore,
        badges: newBadges,
        showReward: showReward,
        lastAttemptCorrect: true,
        level: nextLevel
      }));

      speakText(VOICES.CORRECT);

      if (!showReward) {
        setTimeout(() => generateNewQuestion(), 1500);
      }
    } else {
      setGameState(prev => ({ ...prev, lastAttemptCorrect: false }));
      speakText(VOICES.WRONG);
    }
  };

  const closeReward = () => {
    setGameState(prev => ({ ...prev, showReward: false }));
    generateNewQuestion();
  };

  if (!gameState.isStarted) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-cyan-100 p-6 text-center">
        <h1 className="text-6xl font-bold text-cyan-800 mb-8 bounce">Bé Tập Đếm Số! 🍎</h1>
        <div className="bg-white p-8 rounded-3xl shadow-xl border-4 border-cyan-400 max-w-md">
          <p className="text-2xl text-gray-700 mb-6">Chào mừng bé đến với thế giới của những con số vui nhộn!</p>
          <button 
            onClick={handleStartGame}
            className="bg-orange-500 hover:bg-orange-600 text-white text-3xl font-bold py-6 px-12 rounded-full shadow-lg transform transition active:scale-95"
          >
            BẮT ĐẦU CHƠI
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-cyan-50 overflow-hidden">
      <Header 
        score={gameState.score} 
        level={gameState.level} 
        badges={gameState.badges} 
      />
      
      <main className="flex-grow flex flex-col md:flex-row p-4 gap-4 overflow-hidden">
        <div className="flex-grow bg-white rounded-3xl border-4 border-cyan-300 relative flex items-center justify-center overflow-hidden shadow-inner">
          <GameArea 
            count={gameState.currentCount} 
            level={gameState.level} 
            lastAttemptCorrect={gameState.lastAttemptCorrect} 
          />
        </div>

        <div className="w-full md:w-48 flex-shrink-0">
          <ControlPanel onAnswer={handleAnswer} />
        </div>
      </main>

      <footer className="bg-cyan-100/50 py-2 px-4 text-center border-t border-cyan-200">
        <p className="text-cyan-800 font-bold text-sm">Tên Tác giả: NGUYỄN NHẬT QUỲNH</p>
        <p className="text-cyan-700 text-xs">Đơn vị công tác: TRƯỜNG TIỂU HỌC KIM ĐỒNG</p>
      </footer>

      <RewardModal 
        show={gameState.showReward} 
        badge={gameState.badges[gameState.badges.length - 1]} 
        onClose={closeReward} 
      />
    </div>
  );
};

export default App;
