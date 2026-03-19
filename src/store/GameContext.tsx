import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, ScreenState } from '../types';

interface GameContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updateProgress: (classNum: number, level: string, stage: number, stars: number) => void;
  currentScreen: ScreenState;
  setCurrentScreen: (screen: ScreenState) => void;
  gameMode: 'main' | 'match';
  setGameMode: (mode: 'main' | 'match') => void;
  selectedClass: number;
  setSelectedClass: (cls: number) => void;
  selectedLevel: string;
  setSelectedLevel: (lvl: string) => void;
  selectedStage: number;
  setSelectedStage: (stg: number) => void;
  currentScore: { stars: number, coins: number };
  setCurrentScore: (score: { stars: number, coins: number }) => void;
}

const defaultProfile: UserProfile = {
  name: 'Player 1',
  avatar: '👦',
  coins: 0,
  stars: 0,
  progress: {
    1: {
      "Animals": { 1: 0 } // Start with World 1, Level 1, Stage 1 unlocked
    }
  }
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('english_adventure_profile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  const [currentScreen, setCurrentScreen] = useState<ScreenState>('splash');
  const [gameMode, setGameMode] = useState<'main' | 'match'>('main');
  const [selectedClass, setSelectedClass] = useState<number>(1);
  const [selectedLevel, setSelectedLevel] = useState<string>('');
  const [selectedStage, setSelectedStage] = useState<number>(1);
  const [currentScore, setCurrentScore] = useState({ stars: 0, coins: 0 });

  useEffect(() => {
    localStorage.setItem('english_adventure_profile', JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const updateProgress = (classNum: number, level: string, stage: number, stars: number) => {
    setProfile(prev => {
      const newProgress = { ...prev.progress };
      if (!newProgress[classNum]) newProgress[classNum] = {};
      if (!newProgress[classNum][level]) newProgress[classNum][level] = {};
      
      const currentStars = newProgress[classNum][level][stage] || 0;
      if (stars > currentStars) {
        newProgress[classNum][level][stage] = stars;
      }

      // Unlock next stage if passed (stars > 0)
      if (stars > 0) {
        if (stage < 10) {
          newProgress[classNum][level][stage + 1] = newProgress[classNum][level][stage + 1] || 0;
        } else {
          // Unlock next level logic would go here, but we need the ordered list of levels
          // For simplicity, we'll handle level unlocks in the LevelSelect screen based on total stars or just unlock sequentially
        }
      }

      return { ...prev, progress: newProgress, stars: prev.stars + (stars - currentStars) };
    });
  };

  return (
    <GameContext.Provider value={{
      profile, updateProfile, updateProgress,
      currentScreen, setCurrentScreen,
      gameMode, setGameMode,
      selectedClass, setSelectedClass,
      selectedLevel, setSelectedLevel,
      selectedStage, setSelectedStage,
      currentScore, setCurrentScore
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
};
