import React from 'react';
import { useGame } from '../store/GameContext';
import { Header } from '../components/Header';
import { motion } from 'motion/react';
import { Lock, Star } from 'lucide-react';
import { playClick } from '../utils/audio';

const class1MatchLevels = [
  { id: 'Animals', name: 'Hewan', icon: '🦁' },
  { id: 'Colors', name: 'Warna', icon: '🎨' },
  { id: 'Fruits', name: 'Buah', icon: '🍎' },
  { id: 'Numbers 1-20', name: 'Angka', icon: '🔢' },
  { id: 'Body parts', name: 'Anggota Tubuh', icon: '👀' },
  { id: 'Family', name: 'Keluarga', icon: '👨‍👩‍👧‍👦' },
  { id: 'Shapes', name: 'Bentuk', icon: '⭐' },
  { id: 'Classroom objects', name: 'Benda di Kelas', icon: '🎒' },
];

const class2MatchLevels = [
  { id: 'Vegetables', name: 'Sayuran', icon: '🥕' },
  { id: 'Transportation', name: 'Transportasi', icon: '🚗' },
  { id: 'Jobs', name: 'Pekerjaan', icon: '👨‍🍳' },
  { id: 'Daily activities', name: 'Aktivitas Harian', icon: '🏃' },
  { id: 'Weather', name: 'Cuaca', icon: '⛅' },
  { id: 'Toys', name: 'Mainan', icon: '🧸' },
  { id: 'Food and drink', name: 'Makanan & Minuman', icon: '🍔' },
  { id: 'Clothes', name: 'Pakaian', icon: '👕' },
];

const class3MatchLevels = [
  { id: 'Places', name: 'Tempat', icon: '🏥' },
  { id: 'Sports', name: 'Olahraga', icon: '⚽' },
  { id: 'Nature', name: 'Alam', icon: '🌳' },
  { id: 'Hobbies', name: 'Hobi', icon: '🎨' },
  { id: 'Days and Months', name: 'Hari & Bulan', icon: '📅' },
  { id: 'Feelings', name: 'Perasaan', icon: '😊' },
];

const class4MatchLevels = [
  { id: 'Rooms in a House', name: 'Ruangan di Rumah', icon: '🏠' },
  { id: 'Sea Animals', name: 'Hewan Laut', icon: '🐬' },
  { id: 'Sickness', name: 'Penyakit', icon: '🤒' },
  { id: 'Directions', name: 'Arah', icon: '🧭' },
  { id: 'Musical Instruments', name: 'Alat Musik', icon: '🎸' },
  { id: 'School Subjects', name: 'Mata Pelajaran', icon: '📚' },
];

const class5MatchLevels = [
  { id: 'Wild Animals', name: 'Hewan Liar', icon: '🐅' },
  { id: 'Professions', name: 'Profesi', icon: '👨‍⚕️' },
  { id: 'Technology', name: 'Teknologi', icon: '💻' },
  { id: 'Space', name: 'Luar Angkasa', icon: '🚀' },
  { id: 'Materials', name: 'Bahan', icon: '🧱' },
  { id: 'Adjectives', name: 'Kata Sifat', icon: '✨' },
];

const class6MatchLevels = [
  { id: 'Environment', name: 'Lingkungan', icon: '🌍' },
  { id: 'Public Places', name: 'Tempat Umum', icon: '🏢' },
  { id: 'Transportation', name: 'Transportasi', icon: '🚆' },
  { id: 'Daily Routines', name: 'Rutinitas', icon: '⏰' },
  { id: 'Countries', name: 'Negara', icon: '🏳️' },
  { id: 'Weather', name: 'Cuaca', icon: '⛈️' },
];

export const MatchLevelSelectScreen: React.FC = () => {
  const { setCurrentScreen, selectedClass, setSelectedLevel, profile } = useGame();

  const getLevels = () => {
    switch (selectedClass) {
      case 1: return class1MatchLevels;
      case 2: return class2MatchLevels;
      case 3: return class3MatchLevels;
      case 4: return class4MatchLevels;
      case 5: return class5MatchLevels;
      case 6: return class6MatchLevels;
      default: return [];
    }
  };

  const levels = getLevels();

  const handleSelectLevel = (levelId: string, isUnlocked: boolean) => {
    if (isUnlocked) {
      playClick();
      setSelectedLevel(levelId);
      setCurrentScreen('match_stage_select');
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans overflow-hidden relative">
      <Header title={`Match Game - Kelas ${selectedClass}`} onBack={() => setCurrentScreen('match_world_map')} />
      
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="flex-1 p-6 overflow-y-auto pb-24 z-10">
        <div className="max-w-md mx-auto grid grid-cols-2 gap-4">
          {levels.map((level, index) => {
            // Unlock all levels for match game
            const isUnlocked = true;
            
            return (
              <motion.button
                key={level.id}
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, type: 'spring', bounce: 0.5 }}
                onClick={() => handleSelectLevel(level.id, isUnlocked)}
                className={`relative p-5 rounded-3xl border-4 flex flex-col items-center justify-center gap-3 transition-all bg-white border-sky-300 hover:border-sky-500 hover:-translate-y-1 shadow-[0_6px_0_rgb(125,211,252)]`}
              >
                <div className="text-5xl drop-shadow-md">
                  {level.icon}
                </div>
                <div className="text-center w-full">
                  <h3 className="font-black text-lg leading-tight truncate px-1 text-slate-700">
                    {level.name}
                  </h3>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider truncate px-1">{level.id}</p>
                </div>
                
                <div className="mt-1 px-3 py-1.5 rounded-full bg-sky-100 border-2 border-sky-300">
                  <span className="text-[10px] font-bold text-sky-600 uppercase tracking-wider">Mulai</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
