import React, { useState, useEffect, useMemo } from 'react';
import { useGame } from '../store/GameContext';
import { Header } from '../components/Header';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Zap, HelpCircle, Shuffle } from 'lucide-react';
import { playCorrect, playIncorrect, playClick } from '../utils/audio';
import { generateStageData } from '../data/matchGame/dynamicData';

interface Pair {
  en: string;
  id: string;
}

export const MatchGameScreen: React.FC = () => {
  const { setCurrentScreen, selectedClass, selectedLevel, selectedStage, setCurrentScore } = useGame();

  const [pairs, setPairs] = useState<Pair[]>([]);
  const [leftWords, setLeftWords] = useState<string[]>([]);
  const [rightWords, setRightWords] = useState<string[]>([]);
  
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]); // Array of English words that are matched
  const [wrongMatch, setWrongMatch] = useState<{left: string, right: string} | null>(null);

  const [score, setLocalScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    // Load data based on class, level, stage
    const stageData = generateStageData(selectedClass, selectedLevel, selectedStage);
    const currentPairs = stageData.pairs;
    setPairs(currentPairs);
    
    // Shuffle left and right words independently
    const left = [...currentPairs].map(p => p.en).sort(() => Math.random() - 0.5);
    const right = [...currentPairs].map(p => p.id).sort(() => Math.random() - 0.5);
    
    setLeftWords(left);
    setRightWords(right);
  }, [selectedClass, selectedLevel, selectedStage]);

  // Timer
  useEffect(() => {
    if (timeLeft > 0 && !isGameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isGameOver) {
      handleGameOver();
    }
  }, [timeLeft, isGameOver]);

  const handleGameOver = () => {
    setIsGameOver(true);
    
    // Calculate stars based on matched pairs and time
    let stars = 0;
    if (matchedPairs.length === 5) {
      stars = 3;
      if (timeLeft > 15) stars = 3;
      else if (timeLeft > 5) stars = 2;
      else stars = 1;
    } else if (matchedPairs.length >= 3) {
      stars = 1;
    }

    setCurrentScore({ stars, coins: score });
    
    setTimeout(() => {
      setCurrentScreen('score');
    }, 1500);
  };

  // Check match when both are selected
  useEffect(() => {
    if (selectedLeft && selectedRight) {
      const pair = pairs.find(p => p.en === selectedLeft);
      if (pair && pair.id === selectedRight) {
        // Match!
        playCorrect();
        setMatchedPairs(prev => [...prev, selectedLeft]);
        const points = 10 + (combo * 5);
        setLocalScore(prev => prev + points);
        setCombo(prev => prev + 1);
        setSelectedLeft(null);
        setSelectedRight(null);

        if (matchedPairs.length + 1 === 5) {
          handleGameOver();
        }
      } else {
        // Wrong!
        playIncorrect();
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
        setWrongMatch({ left: selectedLeft, right: selectedRight });
        setCombo(0);
        
        setTimeout(() => {
          setWrongMatch(null);
          setSelectedLeft(null);
          setSelectedRight(null);
        }, 800);
      }
    }
  }, [selectedLeft, selectedRight, pairs, combo, matchedPairs.length]);

  const handleLeftClick = (word: string) => {
    if (matchedPairs.includes(word) || wrongMatch) return;
    playClick();
    setSelectedLeft(word === selectedLeft ? null : word);
  };

  const handleRightClick = (word: string) => {
    // Find the english word for this indonesian word to check if it's already matched
    const pair = pairs.find(p => p.id === word);
    if ((pair && matchedPairs.includes(pair.en)) || wrongMatch) return;
    playClick();
    setSelectedRight(word === selectedRight ? null : word);
  };

  const handleHint = () => {
    if (timeLeft < 5) return; // Cost 5 seconds
    setTimeLeft(prev => prev - 5);
    
    // Find an unmatched pair
    const unmatched = pairs.find(p => !matchedPairs.includes(p.en));
    if (unmatched) {
      setSelectedLeft(unmatched.en);
      setSelectedRight(unmatched.id);
    }
  };

  const handleShuffle = () => {
    playClick();
    setLeftWords(prev => [...prev].sort(() => Math.random() - 0.5));
    setRightWords(prev => [...prev].sort(() => Math.random() - 0.5));
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans overflow-hidden relative">
      <Header title={`Stage ${selectedStage}`} onBack={() => setCurrentScreen('match_stage_select')} />
      
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="flex-1 p-4 flex flex-col max-w-md mx-auto w-full z-10">
        {/* Top Bar: Timer, Score, Combo */}
        <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-md border-2 border-sky-100 mb-6">
          <div className={`flex items-center gap-2 font-black text-xl px-3 py-1 rounded-full ${timeLeft <= 10 ? 'bg-rose-100 text-rose-600 animate-pulse' : 'bg-sky-100 text-sky-600'}`}>
            <Timer className="w-6 h-6" />
            <span>{timeLeft}s</span>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Skor</span>
            <span className="text-3xl font-black text-indigo-600 leading-none">{score}</span>
          </div>

          <div className={`flex items-center gap-1 font-black text-lg px-3 py-1 rounded-full ${combo > 1 ? 'bg-amber-100 text-amber-500 animate-bounce' : 'bg-slate-100 text-slate-400'}`}>
            <Zap className="w-5 h-5" />
            <span>x{combo}</span>
          </div>
        </div>

        {/* Game Area */}
        <div className="flex-1 flex justify-between gap-4 relative">
          {/* Left Column (English) */}
          <div className="flex-1 flex flex-col gap-3">
            {leftWords.map((word) => {
              const isMatched = matchedPairs.includes(word);
              const isSelected = selectedLeft === word;
              const isWrong = wrongMatch?.left === word;

              return (
                <motion.button
                  key={`left-${word}`}
                  animate={isWrong ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  onClick={() => handleLeftClick(word)}
                  disabled={isMatched}
                  className={`p-4 rounded-2xl font-black text-lg shadow-[0_4px_0_rgb(203,213,225)] border-4 transition-all flex-1 flex items-center justify-center text-center ${
                    isMatched ? 'bg-emerald-100 border-emerald-300 text-emerald-600 opacity-50 shadow-none translate-y-1' :
                    isSelected ? 'bg-indigo-100 border-indigo-400 text-indigo-700 scale-105 z-10 shadow-[0_4px_0_rgb(129,140,248)]' :
                    isWrong ? 'bg-rose-100 border-rose-400 text-rose-700 shadow-[0_4px_0_rgb(251,113,133)]' :
                    'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:-translate-y-1'
                  }`}
                >
                  {word}
                </motion.button>
              );
            })}
          </div>

          {/* Right Column (Indonesian) */}
          <div className="flex-1 flex flex-col gap-3">
            {rightWords.map((word) => {
              const pair = pairs.find(p => p.id === word);
              const isMatched = pair ? matchedPairs.includes(pair.en) : false;
              const isSelected = selectedRight === word;
              const isWrong = wrongMatch?.right === word;

              return (
                <motion.button
                  key={`right-${word}`}
                  animate={isWrong ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  onClick={() => handleRightClick(word)}
                  disabled={isMatched}
                  className={`p-4 rounded-2xl font-black text-lg shadow-[0_4px_0_rgb(203,213,225)] border-4 transition-all flex-1 flex items-center justify-center text-center ${
                    isMatched ? 'bg-emerald-100 border-emerald-300 text-emerald-600 opacity-50 shadow-none translate-y-1' :
                    isSelected ? 'bg-pink-100 border-pink-400 text-pink-700 scale-105 z-10 shadow-[0_4px_0_rgb(244,114,182)]' :
                    isWrong ? 'bg-rose-100 border-rose-400 text-rose-700 shadow-[0_4px_0_rgb(251,113,133)]' :
                    'bg-white border-slate-200 text-slate-700 hover:border-pink-300 hover:-translate-y-1'
                  }`}
                >
                  {word}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Bottom Tools */}
        <div className="flex justify-center gap-6 mt-8 mb-4">
          <button 
            onClick={handleHint}
            className="flex flex-col items-center gap-1 text-slate-500 hover:text-indigo-500 transition-colors group"
          >
            <div className="w-14 h-14 rounded-full bg-white shadow-[0_4px_0_rgb(203,213,225)] border-4 border-slate-200 flex items-center justify-center group-hover:-translate-y-1 group-hover:shadow-[0_6px_0_rgb(203,213,225)] transition-all">
              <HelpCircle className="w-7 h-7" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider">-5s Hint</span>
          </button>

          <button 
            onClick={handleShuffle}
            className="flex flex-col items-center gap-1 text-slate-500 hover:text-indigo-500 transition-colors group"
          >
            <div className="w-14 h-14 rounded-full bg-white shadow-[0_4px_0_rgb(203,213,225)] border-4 border-slate-200 flex items-center justify-center group-hover:-translate-y-1 group-hover:shadow-[0_6px_0_rgb(203,213,225)] transition-all">
              <Shuffle className="w-7 h-7" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider">Acak</span>
          </button>
        </div>
      </div>
    </div>
  );
};
