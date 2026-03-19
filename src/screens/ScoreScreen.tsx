import React, { useEffect } from 'react';
import { useGame } from '../store/GameContext';
import { motion } from 'motion/react';
import { Star, Coins, ArrowRight, RotateCcw, Map } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playClick, playWin } from '../utils/audio';

export const ScoreScreen: React.FC = () => {
  const { setCurrentScreen, currentScore, selectedClass, selectedLevel, selectedStage, updateProgress, updateProfile, profile, gameMode } = useGame();

  useEffect(() => {
    // Save progress
    updateProgress(selectedClass, selectedLevel, selectedStage, currentScore.stars);
    updateProfile({ coins: profile.coins + currentScore.coins });

    // Confetti
    if (currentScore.stars > 0) {
      playWin();
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
      }, 250);
    }
  }, []);

  const handleNext = () => {
    playClick();
    if (selectedStage < 10) {
      setCurrentScreen(gameMode === 'match' ? 'match_stage_select' : 'stage_select');
    } else {
      setCurrentScreen(gameMode === 'match' ? 'match_level_select' : 'level_select');
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col items-center justify-center font-sans p-6 overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', bounce: 0.6 }}
        className="bg-white rounded-[2rem] shadow-2xl p-8 max-w-sm w-full text-center border-4 border-sky-200 relative z-10"
      >
        <h2 className="text-4xl font-black text-sky-600 mb-8 drop-shadow-sm uppercase tracking-wider">
          {currentScore.stars === 3 ? 'Luar Biasa!' : currentScore.stars > 0 ? 'Kerja Bagus!' : 'Coba Lagi!'}
        </h2>

        <div className="flex justify-center gap-3 mb-10">
          {[1, 2, 3].map(s => (
            <motion.div
              key={s}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: s * 0.2, type: 'spring', bounce: 0.7 }}
            >
              <Star 
                className={`w-20 h-20 ${s <= currentScore.stars ? 'text-amber-400 fill-amber-400 drop-shadow-lg' : 'text-slate-200 fill-slate-200'}`} 
              />
            </motion.div>
          ))}
        </div>

        <div className="bg-amber-50 rounded-2xl p-5 flex items-center justify-center gap-4 mb-10 border-2 border-amber-200 shadow-inner">
          <div className="flex items-center gap-3 text-3xl font-black text-amber-600">
            <Coins className="w-10 h-10 text-amber-500 fill-amber-500 drop-shadow-sm" />
            +{currentScore.coins}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {currentScore.stars > 0 && selectedStage < 10 && (
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="w-full bg-gradient-to-b from-emerald-400 to-emerald-500 text-white font-black text-xl py-5 rounded-2xl shadow-[0_6px_0_rgb(16,185,129)] hover:shadow-[0_4px_0_rgb(16,185,129)] hover:translate-y-[2px] transition-all flex items-center justify-center gap-3 border-2 border-emerald-300"
            >
              Lanjut Stage {selectedStage + 1}
              <ArrowRight className="w-7 h-7" />
            </motion.button>
          )}
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { playClick(); setCurrentScreen(gameMode === 'match' ? 'match_game' : 'game'); }}
            className="w-full bg-white text-sky-600 font-black text-xl py-5 rounded-2xl shadow-[0_6px_0_rgb(186,230,253)] hover:shadow-[0_4px_0_rgb(186,230,253)] hover:translate-y-[2px] transition-all flex items-center justify-center gap-3 border-4 border-sky-200"
          >
            <RotateCcw className="w-7 h-7" />
            Ulangi Stage
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { playClick(); setCurrentScreen(gameMode === 'match' ? 'match_stage_select' : 'stage_select'); }}
            className="w-full bg-white text-slate-500 font-black text-lg py-4 rounded-2xl shadow-[0_4px_0_rgb(203,213,225)] hover:shadow-[0_2px_0_rgb(203,213,225)] hover:translate-y-[2px] transition-all flex items-center justify-center gap-3 border-4 border-slate-200 mt-2"
          >
            <Map className="w-6 h-6" />
            Kembali ke Peta
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
