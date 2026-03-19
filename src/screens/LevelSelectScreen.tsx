import React from 'react';
import { useGame } from '../store/GameContext';
import { Header } from '../components/Header';
import { motion } from 'motion/react';
import { Lock, Star } from 'lucide-react';
import { playClick } from '../utils/audio';

const world1Levels = [
  { id: 'Animals', name: 'Hewan', icon: '🐶' },
  { id: 'Colors', name: 'Warna', icon: '🎨' },
  { id: 'Numbers 1-20', name: 'Angka', icon: '🔢' },
  { id: 'Fruits', name: 'Buah', icon: '🍎' },
  { id: 'Body parts', name: 'Anggota Tubuh', icon: '👤' },
  { id: 'Family', name: 'Keluarga', icon: '👨‍👩‍👧‍👦' },
  { id: 'Shapes', name: 'Bentuk', icon: '⭐' },
  { id: 'Classroom objects', name: 'Benda Kelas', icon: '🎒' },
];

const world2Levels = [
  { id: 'Vegetables', name: 'Sayuran', icon: '🥕' },
  { id: 'Transportation', name: 'Transportasi', icon: '🚗' },
  { id: 'Jobs', name: 'Pekerjaan', icon: '👨‍⚕️' },
  { id: 'Daily activities', name: 'Aktivitas Harian', icon: '🏃' },
  { id: 'Weather', name: 'Cuaca', icon: '☀️' },
  { id: 'Toys', name: 'Mainan', icon: '🧸' },
  { id: 'Food and drink', name: 'Makanan & Minuman', icon: '🍔' },
  { id: 'Clothes', name: 'Pakaian', icon: '👕' },
];

const world3Levels = [
  { id: 'Places', name: 'Tempat', icon: '🏫' },
  { id: 'Sports', name: 'Olahraga', icon: '⚽' },
  { id: 'Nature', name: 'Alam', icon: '🌳' },
  { id: 'Hobbies', name: 'Hobi', icon: '🎨' },
  { id: 'Days and Months', name: 'Hari & Bulan', icon: '📅' },
  { id: 'Feelings', name: 'Perasaan', icon: '😊' },
];

const world4Levels = [
  { id: 'Rooms in a House', name: 'Ruangan di Rumah', icon: '🏠' },
  { id: 'Sea Animals', name: 'Hewan Laut', icon: '🐬' },
  { id: 'Sickness', name: 'Penyakit', icon: '🤒' },
  { id: 'Directions', name: 'Arah', icon: '🧭' },
  { id: 'Musical Instruments', name: 'Alat Musik', icon: '🎸' },
  { id: 'School Subjects', name: 'Mata Pelajaran', icon: '📚' },
];

const world5Levels = [
  { id: 'Wild Animals', name: 'Hewan Liar', icon: '🦁' },
  { id: 'Professions', name: 'Profesi', icon: '👨‍🔬' },
  { id: 'Technology', name: 'Teknologi', icon: '💻' },
  { id: 'Space', name: 'Luar Angkasa', icon: '🚀' },
  { id: 'Materials', name: 'Bahan', icon: '🪵' },
  { id: 'Adjectives', name: 'Kata Sifat', icon: '✨' },
];

const world6Levels = [
  { id: 'Environment', name: 'Lingkungan', icon: '🌍' },
  { id: 'Public Places', name: 'Tempat Umum', icon: '🏥' },
  { id: 'Transportation', name: 'Transportasi', icon: '✈️' },
  { id: 'Daily Routines', name: 'Rutinitas', icon: '⏰' },
  { id: 'Countries', name: 'Negara', icon: '🗺️' },
  { id: 'Weather', name: 'Cuaca', icon: '⛅' },
];

export const LevelSelectScreen: React.FC = () => {
  const { setCurrentScreen, selectedClass, setSelectedLevel, profile } = useGame();

  const levels = selectedClass === 1 ? world1Levels : 
                 selectedClass === 2 ? world2Levels : 
                 selectedClass === 3 ? world3Levels : 
                 selectedClass === 4 ? world4Levels : 
                 selectedClass === 5 ? world5Levels : 
                 selectedClass === 6 ? world6Levels : [];

  const handleSelectLevel = (levelId: string, isUnlocked: boolean) => {
    if (isUnlocked) {
      playClick();
      setSelectedLevel(levelId);
      setCurrentScreen('stage_select');
    }
  };

  const getStarsForLevel = (levelId: string) => {
    let totalStars = 0;
    if (profile.progress[selectedClass]?.[levelId]) {
      totalStars = (Object.values(profile.progress[selectedClass][levelId]) as number[]).reduce((a: number, b: number) => a + b, 0);
    }
    return totalStars;
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans overflow-hidden relative">
      <Header title={`Kelas ${selectedClass} - Materi`} onBack={() => setCurrentScreen('world_map')} />
      
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="flex-1 p-6 overflow-y-auto pb-24 z-10">
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          {levels.map((level, index) => {
            // Level 1 is unlocked. Level N is unlocked if Level N-1 has > 0 stars.
            const isUnlocked = index === 0 || getStarsForLevel(levels[index - 1].id) > 0;
            const totalStars = getStarsForLevel(level.id);

            return (
              <motion.button
                key={level.id}
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, type: 'spring', bounce: 0.5 }}
                onClick={() => handleSelectLevel(level.id, isUnlocked)}
                className={`relative p-5 rounded-3xl border-4 flex flex-col items-center justify-center gap-3 transition-all ${
                  isUnlocked 
                    ? 'bg-white border-sky-300 hover:border-sky-500 hover:-translate-y-1 shadow-[0_6px_0_rgb(125,211,252)]' 
                    : 'bg-slate-100 border-slate-300 opacity-80 cursor-not-allowed shadow-[0_6px_0_rgb(203,213,225)]'
                }`}
              >
                {!isUnlocked && (
                  <div className="absolute top-3 right-3 bg-slate-200 p-1.5 rounded-full">
                    <Lock className="w-4 h-4 text-slate-500" />
                  </div>
                )}
                <div className={`text-5xl drop-shadow-md ${!isUnlocked && 'grayscale opacity-50'}`}>
                  {level.icon}
                </div>
                <div className="text-center w-full">
                  <h3 className={`font-black text-lg leading-tight truncate px-1 ${isUnlocked ? 'text-slate-700' : 'text-slate-500'}`}>
                    {level.name}
                  </h3>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider truncate px-1">{level.id}</p>
                </div>
                
                {isUnlocked ? (
                  <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1.5 rounded-full border-2 border-yellow-300 mt-1">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-black text-yellow-700">{totalStars}/30</span>
                  </div>
                ) : (
                  <div className="mt-1 px-3 py-1.5 rounded-full bg-slate-200 border-2 border-slate-300">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Terkunci</span>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

