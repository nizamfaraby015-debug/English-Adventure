import React from 'react';
import { useGame } from '../store/GameContext';
import { Coins, Star, User } from 'lucide-react';
import { playClick } from '../utils/audio';

export const Header: React.FC<{ title?: string, onBack?: () => void }> = ({ title, onBack }) => {
  const { profile, setCurrentScreen } = useGame();

  return (
    <div className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="flex items-center gap-4">
        {onBack && (
          <button onClick={() => { playClick(); onBack(); }} className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
        )}
        <h1 className="text-xl font-bold text-slate-800">{title || 'English Adventure'}</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full text-yellow-700 font-bold">
          <Coins className="w-5 h-5 text-yellow-500" />
          {profile.coins}
        </div>
        <div className="flex items-center gap-1 bg-blue-100 px-3 py-1 rounded-full text-blue-700 font-bold">
          <Star className="w-5 h-5 text-blue-500" />
          {profile.stars}
        </div>
        <button 
          onClick={() => { playClick(); setCurrentScreen('profile'); }}
          className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-2xl shadow-sm border-2 border-indigo-200 hover:scale-105 transition-transform"
        >
          {profile.avatar}
        </button>
      </div>
    </div>
  );
};
