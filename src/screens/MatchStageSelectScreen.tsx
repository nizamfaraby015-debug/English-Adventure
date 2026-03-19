import React from 'react';
import { useGame } from '../store/GameContext';
import { Header } from '../components/Header';
import { motion } from 'motion/react';
import { Lock, Star } from 'lucide-react';
import { playClick } from '../utils/audio';

export const MatchStageSelectScreen: React.FC = () => {
  const { setCurrentScreen, selectedClass, selectedLevel, setSelectedStage, profile } = useGame();

  const stages = Array.from({ length: 10 }, (_, i) => i + 1);

  const handleSelectStage = (stage: number, isUnlocked: boolean) => {
    if (isUnlocked) {
      playClick();
      setSelectedStage(stage);
      setCurrentScreen('match_game');
    }
  };

  const getStarsForStage = (stage: number) => {
    return profile.progress[selectedClass]?.[selectedLevel]?.[stage] || 0;
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans overflow-hidden relative">
      <Header title={`Match Game - ${selectedLevel}`} onBack={() => setCurrentScreen('match_level_select')} />
      
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="flex-1 p-6 overflow-y-auto pb-24 z-10">
        <div className="max-w-md mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4">
          {stages.map((stage, index) => {
            const isUnlocked = true; // Unlock all stages for match game
            const stars = getStarsForStage(stage);

            return (
              <motion.button
                key={stage}
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, type: 'spring', bounce: 0.5 }}
                onClick={() => handleSelectStage(stage, isUnlocked)}
                className={`relative aspect-square rounded-3xl border-4 flex flex-col items-center justify-center gap-2 transition-all ${
                  isUnlocked 
                    ? 'bg-gradient-to-br from-emerald-400 to-teal-500 border-emerald-300 hover:border-emerald-200 hover:-translate-y-1 shadow-[0_6px_0_rgb(16,185,129)]' 
                    : 'bg-slate-200 border-slate-300 opacity-80 cursor-not-allowed shadow-[0_6px_0_rgb(203,213,225)]'
                }`}
              >
                {!isUnlocked ? (
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Lock className="w-10 h-10 text-slate-400 drop-shadow-sm" />
                    <span className="text-sm font-black text-slate-400 uppercase tracking-wider">Terkunci</span>
                  </div>
                ) : (
                  <>
                    <span className="text-5xl font-black text-white drop-shadow-lg">
                      {stage}
                    </span>
                    <div className="flex gap-1 mt-2 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/20">
                      {[1, 2, 3].map(s => (
                        <Star 
                          key={s} 
                          className={`w-4 h-4 ${s <= stars ? 'text-yellow-300 fill-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]' : 'text-white/30'}`} 
                        />
                      ))}
                    </div>
                  </>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
