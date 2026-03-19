import React from 'react';
import { useGame } from '../store/GameContext';
import { Play, User, Trophy, Calendar, Puzzle, Star, Coins } from 'lucide-react';
import { motion } from 'motion/react';
import { playClick } from '../utils/audio';

export const HomeScreen: React.FC = () => {
  const { setCurrentScreen, setGameMode, profile } = useGame();

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-200 to-indigo-300 flex flex-col items-center font-sans overflow-hidden relative">
      {/* Top Bar */}
      <div className="w-full p-6 flex justify-between items-center z-10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { playClick(); setCurrentScreen('profile'); }}
          className="flex items-center gap-3 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-md border-2 border-white"
        >
          <div className="text-3xl bg-sky-100 rounded-full w-12 h-12 flex items-center justify-center border-2 border-sky-300 shadow-inner">
            {profile.avatar}
          </div>
          <div className="flex flex-col items-start">
            <span className="font-bold text-slate-700 text-sm">{profile.name}</span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-bold text-slate-600">{profile.stars}</span>
            </div>
          </div>
        </motion.button>

        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white/80 backdrop-blur-md rounded-full shadow-md border-2 border-white flex items-center justify-center text-yellow-500"
          >
            <Trophy className="w-6 h-6 fill-yellow-500" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white/80 backdrop-blur-md rounded-full shadow-md border-2 border-white flex items-center justify-center text-pink-500"
          >
            <Calendar className="w-6 h-6 fill-pink-500" />
          </motion.button>
        </div>
      </div>

      {/* Mascot and Title */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0.6 }}
        className="flex-1 flex flex-col items-center justify-center z-10 mt-4"
      >
        <div className="relative">
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-48 h-48 bg-white rounded-full flex items-center justify-center shadow-2xl border-8 border-sky-100 relative z-10"
          >
            <span className="text-8xl">🦉</span>
          </motion.div>
          
          {/* Decorative clouds behind mascot */}
          <motion.div 
            animate={{ x: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-10 top-10 text-6xl opacity-80 z-0"
          >
            ☁️
          </motion.div>
          <motion.div 
            animate={{ x: [10, -10, 10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-12 bottom-10 text-5xl opacity-80 z-0"
          >
            ☁️
          </motion.div>
        </div>

        <h1 className="text-5xl font-black text-white drop-shadow-lg mt-6 text-center leading-tight">
          English<br/>
          <span className="text-yellow-300 stroke-text">Adventure</span>
        </h1>
      </motion.div>

      {/* Main Actions */}
      <div className="w-full max-w-md p-6 flex flex-col gap-4 z-10 mb-8">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => { playClick(); setGameMode('main'); setCurrentScreen('world_map'); }}
          className="w-full bg-gradient-to-b from-emerald-400 to-emerald-600 p-6 rounded-[2rem] shadow-[0_8px_0_rgb(4,120,87)] border-4 border-white flex flex-col items-center justify-center gap-2 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <Play className="w-16 h-16 text-white fill-white drop-shadow-md" />
          <span className="text-3xl font-black text-white drop-shadow-md tracking-wide">MAIN SEKARANG</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => { playClick(); setGameMode('match'); setCurrentScreen('match_world_map'); }}
          className="w-full bg-gradient-to-b from-purple-400 to-purple-600 p-4 rounded-3xl shadow-[0_6px_0_rgb(126,34,206)] border-4 border-white flex items-center justify-center gap-4 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <div className="bg-white/20 p-2 rounded-2xl">
            <Puzzle className="w-8 h-8 text-white fill-white" />
          </div>
          <span className="text-xl font-bold text-white drop-shadow-md">Match Vocabulary</span>
        </motion.button>
      </div>

      {/* Background elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-indigo-500/50 to-transparent pointer-events-none" />
    </div>
  );
};
