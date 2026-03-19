import React, { useState } from 'react';
import { useGame } from '../store/GameContext';
import { Header } from '../components/Header';
import { motion } from 'motion/react';
import { Camera, Edit2, Check, Star, Coins } from 'lucide-react';
import { playClick } from '../utils/audio';

const avatars = ['👦', '👧', '🧑', '👩', '👨', '👱', '🧔', '👵', '👴', '👶', '🐱', '🐶', '🦊', '🐼', '🐯', '🦁'];

export const ProfileScreen: React.FC = () => {
  const { setCurrentScreen, profile, updateProfile } = useGame();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [showAvatars, setShowAvatars] = useState(false);

  const handleSave = () => {
    playClick();
    updateProfile({ name });
    setIsEditing(false);
  };

  const handleAvatarSelect = (avatar: string) => {
    playClick();
    updateProfile({ avatar });
    setShowAvatars(false);
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans overflow-hidden relative">
      <Header title="Profil Saya" onBack={() => setCurrentScreen('home')} />
      
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="flex-1 p-6 overflow-y-auto pb-24 z-10">
        <div className="max-w-md mx-auto bg-white rounded-[2rem] shadow-xl overflow-hidden border-4 border-sky-100">
          
          {/* Header Profile */}
          <div className="bg-gradient-to-br from-sky-400 to-indigo-500 p-8 flex flex-col items-center justify-center relative">
            <button 
              onClick={() => { playClick(); setShowAvatars(!showAvatars); }}
              className="relative w-32 h-32 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-6xl shadow-inner border-4 border-white hover:scale-105 transition-transform group"
            >
              <div className="drop-shadow-md">{profile.avatar}</div>
              <div className="absolute bottom-0 right-0 bg-white p-2.5 rounded-full shadow-lg text-indigo-600 group-hover:bg-indigo-50 transition-colors border-2 border-indigo-100">
                <Camera className="w-5 h-5" />
              </div>
            </button>

            <div className="mt-6 flex items-center gap-3">
              {isEditing ? (
                <div className="flex items-center gap-2 bg-white/20 p-1.5 rounded-full backdrop-blur-sm border border-white/30">
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-transparent text-white font-black text-2xl text-center outline-none w-40 placeholder-white/50"
                    autoFocus
                  />
                  <button onClick={handleSave} className="p-2 bg-white text-indigo-600 rounded-full hover:bg-indigo-50 shadow-sm">
                    <Check className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-black text-white drop-shadow-md">{profile.name}</h2>
                  <button onClick={() => { playClick(); setIsEditing(true); }} className="p-2 text-white/80 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20">
                    <Edit2 className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Avatar Selection */}
          {showAvatars && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="p-6 bg-slate-50 border-b-4 border-slate-100"
            >
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Pilih Avatar</h3>
              <div className="grid grid-cols-4 gap-3">
                {avatars.map(a => (
                  <button 
                    key={a}
                    onClick={() => handleAvatarSelect(a)}
                    className={`text-4xl p-3 rounded-2xl transition-all ${profile.avatar === a ? 'bg-indigo-100 ring-4 ring-indigo-400 scale-110 shadow-md' : 'bg-white border-2 border-slate-200 hover:bg-slate-100 hover:scale-105'}`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Stats */}
          <div className="p-6">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Statistik Belajar</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-amber-50 p-6 rounded-3xl border-4 border-amber-100 flex flex-col items-center justify-center gap-2 shadow-sm">
                <Coins className="w-12 h-12 text-amber-500 fill-amber-500 drop-shadow-sm" />
                <div className="text-3xl font-black text-amber-600">{profile.coins}</div>
                <div className="text-[10px] font-black uppercase tracking-wider text-amber-500">Koin Terkumpul</div>
              </div>
              
              <div className="bg-sky-50 p-6 rounded-3xl border-4 border-sky-100 flex flex-col items-center justify-center gap-2 shadow-sm">
                <Star className="w-12 h-12 text-sky-500 fill-sky-500 drop-shadow-sm" />
                <div className="text-3xl font-black text-sky-600">{profile.stars}</div>
                <div className="text-[10px] font-black uppercase tracking-wider text-sky-500">Bintang Diraih</div>
              </div>
            </div>

            {/* Progress Summary */}
            <div className="mt-8">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Progress Dunia</h3>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5, 6].map(world => {
                  const isUnlocked = world === 1 || !!profile.progress[world];
                  // Calculate progress percentage (simplified)
                  let progress = 0;
                  if (profile.progress[world]) {
                    const levels = Object.keys(profile.progress[world]);
                    const totalStages = levels.length * 10;
                    let completedStages = 0;
                    levels.forEach(l => {
                      completedStages += Object.keys(profile.progress[world][l]).length;
                    });
                    progress = Math.round((completedStages / (8 * 10)) * 100);
                  }

                  return (
                    <div key={world} className={`p-4 rounded-2xl border-2 ${isUnlocked ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-black text-slate-700">Kelas {world}</span>
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">{isUnlocked ? `${progress}% Selesai` : 'Terkunci'}</span>
                      </div>
                      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden shadow-inner">
                        <div 
                          className={`h-full ${isUnlocked ? 'bg-gradient-to-r from-sky-400 to-indigo-500' : 'bg-slate-300'}`} 
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
