import React from 'react';
import { useGame } from '../store/GameContext';
import { Header } from '../components/Header';
import { motion } from 'motion/react';
import { Lock, Unlock, Star } from 'lucide-react';
import { playClick } from '../utils/audio';

const worlds = [
  { id: 1, name: 'Kelas 1', icon: '🐾', color: 'from-green-400 to-emerald-600', shadow: 'shadow-[0_8px_0_rgb(4,120,87)]' },
  { id: 2, name: 'Kelas 2', icon: '🚗', color: 'from-blue-400 to-indigo-600', shadow: 'shadow-[0_8px_0_rgb(67,56,202)]' },
  { id: 3, name: 'Kelas 3', icon: '🏫', color: 'from-purple-400 to-fuchsia-600', shadow: 'shadow-[0_8px_0_rgb(162,28,175)]' },
  { id: 4, name: 'Kelas 4', icon: '📚', color: 'from-pink-400 to-rose-600', shadow: 'shadow-[0_8px_0_rgb(225,29,72)]' },
  { id: 5, name: 'Kelas 5', icon: '🌍', color: 'from-orange-400 to-red-600', shadow: 'shadow-[0_8px_0_rgb(220,38,38)]' },
  { id: 6, name: 'Kelas 6', icon: '🎓', color: 'from-yellow-400 to-amber-600', shadow: 'shadow-[0_8px_0_rgb(217,119,6)]' },
];

export const WorldMapScreen: React.FC = () => {
  const { setCurrentScreen, setSelectedClass, profile } = useGame();

  // Calculate total stars per world
  const getStarsForWorld = (worldId: number) => {
    let total = 0;
    const worldProgress = profile.progress[worldId];
    if (worldProgress) {
      Object.values(worldProgress).forEach(levelProgress => {
        Object.values(levelProgress).forEach(stars => {
          total += stars;
        });
      });
    }
    return total;
  };

  const handleSelectWorld = (worldId: number, isUnlocked: boolean) => {
    if (isUnlocked) {
      playClick();
      setSelectedClass(worldId);
      setCurrentScreen('level_select');
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans overflow-hidden relative">
      <Header title="Pilih Kelas" onBack={() => setCurrentScreen('home')} />
      
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="flex-1 p-6 overflow-y-auto pb-24 z-10">
        <div className="max-w-md mx-auto space-y-12 relative py-8">
          {/* Animated Path line */}
          <svg className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-16 h-full z-0 pointer-events-none" preserveAspectRatio="none">
            <motion.path 
              d="M 32 0 Q 64 100 32 200 T 32 400 T 32 600 T 32 800 T 32 1000" 
              fill="transparent" 
              stroke="#cbd5e1" 
              strokeWidth="8" 
              strokeDasharray="16 16"
              className="opacity-50"
            />
          </svg>

          {worlds.map((world, index) => {
            // World 1 is always unlocked. World N is unlocked if World N-1 has > 0 stars
            const isUnlocked = world.id === 1 || getStarsForWorld(world.id - 1) > 0;
            const isLeft = index % 2 === 0;
            const stars = getStarsForWorld(world.id);

            return (
              <motion.div
                key={world.id}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15, type: 'spring', bounce: 0.5 }}
                className={`relative z-10 flex ${isLeft ? 'justify-start' : 'justify-end'} items-center w-full`}
              >
                <button
                  onClick={() => handleSelectWorld(world.id, isUnlocked)}
                  className={`relative w-[85%] p-5 rounded-[2rem] border-4 transition-all ${
                    isUnlocked 
                      ? `bg-gradient-to-br ${world.color} border-white hover:-translate-y-2 ${world.shadow}` 
                      : 'bg-slate-200 border-slate-300 opacity-90 cursor-not-allowed shadow-[0_8px_0_rgb(148,163,184)]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-4xl shadow-inner border-4 ${isUnlocked ? 'bg-white/20 border-white/30' : 'bg-slate-300 border-slate-400'}`}>
                      {isUnlocked ? world.icon : '🔒'}
                    </div>
                    <div className="text-left flex-1">
                      <h3 className={`text-2xl font-black tracking-wide ${isUnlocked ? 'text-white drop-shadow-md' : 'text-slate-500'}`}>
                        {world.name}
                      </h3>
                      {isUnlocked ? (
                        <div className="flex items-center gap-1 mt-1 bg-black/20 w-fit px-3 py-1 rounded-full">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-bold text-white">{stars} Bintang</span>
                        </div>
                      ) : (
                        <p className="text-sm font-bold text-slate-400 mt-1">
                          Selesaikan Kelas {world.id - 1}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
