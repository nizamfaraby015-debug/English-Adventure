import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useGame } from '../store/GameContext';
import { Sparkles } from 'lucide-react';

export const SplashScreen: React.FC = () => {
  const { setCurrentScreen } = useGame();

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScreen('home');
    }, 2500);
    return () => clearTimeout(timer);
  }, [setCurrentScreen]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 to-indigo-600 flex flex-col items-center justify-center font-sans overflow-hidden relative">
      {/* Background decorative elements */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 right-10 opacity-20"
      >
        <Sparkles size={120} color="white" />
      </motion.div>
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-10 left-10 opacity-20"
      >
        <Sparkles size={80} color="white" />
      </motion.div>

      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.6, duration: 1 }}
        className="flex flex-col items-center z-10"
      >
        <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-2xl mb-8 relative">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-7xl"
          >
            🦉
          </motion.div>
          
          {/* Orbiting stars */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-4 border-dashed border-yellow-400/30"
          />
        </div>
        
        <h1 className="text-5xl font-black text-white drop-shadow-lg text-center leading-tight mb-2">
          English<br/>
          <span className="text-yellow-300">Adventure</span>
        </h1>
        <p className="text-sky-100 font-medium text-lg tracking-wide">
          Belajar Bahasa Inggris Seru!
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-16 flex flex-col items-center"
      >
        <div className="flex gap-2 mb-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
              className="w-3 h-3 bg-white rounded-full"
            />
          ))}
        </div>
        <span className="text-white/70 text-sm font-semibold uppercase tracking-widest">Loading</span>
      </motion.div>
    </div>
  );
};
