import React, { useState, useEffect } from 'react';
import { useGame } from '../store/GameContext';
import { Header } from '../components/Header';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { world1Questions } from '../data/world1';
import { world2Questions } from '../data/world2';
import { world3Questions } from '../data/world3';
import { world4Questions } from '../data/world4';
import { world5Questions } from '../data/world5';
import { world6Questions } from '../data/world6';
import { Question } from '../types';
import { playCorrect, playIncorrect, playClick } from '../utils/audio';

export const GameScreen: React.FC = () => {
  const { setCurrentScreen, selectedClass, selectedLevel, selectedStage, setCurrentScore } = useGame();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15); // 15 seconds per question

  useEffect(() => {
    // Load questions for the current stage
    let stageQuestions: Question[] = [];
    if (selectedClass === 1) {
      stageQuestions = world1Questions.filter(
        q => q.level === selectedLevel && q.stage === selectedStage
      );
    } else if (selectedClass === 2) {
      stageQuestions = world2Questions.filter(
        q => q.level === selectedLevel && q.stage === selectedStage
      );
    } else if (selectedClass === 3) {
      stageQuestions = world3Questions.filter(
        q => q.level === selectedLevel && q.stage === selectedStage
      );
    } else if (selectedClass === 4) {
      stageQuestions = world4Questions.filter(
        q => q.level === selectedLevel && q.stage === selectedStage
      );
    } else if (selectedClass === 5) {
      stageQuestions = world5Questions.filter(
        q => q.level === selectedLevel && q.stage === selectedStage
      );
    } else if (selectedClass === 6) {
      stageQuestions = world6Questions.filter(
        q => q.level === selectedLevel && q.stage === selectedStage
      );
    }
    setQuestions(stageQuestions.slice(0, 5)); // Just in case, ensure 5 questions
  }, [selectedClass, selectedLevel, selectedStage]);

  // Timer logic
  useEffect(() => {
    if (questions.length === 0 || selectedOption !== null) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, questions.length, selectedOption]);

  const handleTimeOut = () => {
    if (selectedOption) return;
    
    playIncorrect();
    if (navigator.vibrate) navigator.vibrate(200);
    setSelectedOption('TIMEOUT');
    setIsCorrect(false);

    setTimeout(() => {
      moveToNextQuestion(false);
    }, 1500);
  };

  const handleOptionClick = (option: string) => {
    if (selectedOption) return; // Prevent multiple clicks

    setSelectedOption(option);
    const correct = option === questions[currentIndex].answer;
    setIsCorrect(correct);

    if (correct) {
      playCorrect();
      setScore(prev => prev + 1);
    } else {
      playIncorrect();
      if (navigator.vibrate) navigator.vibrate([100, 50, 100]); // Vibrate pattern for wrong answer
    }

    setTimeout(() => {
      moveToNextQuestion(correct);
    }, 1500);
  };

  const moveToNextQuestion = (wasCorrect: boolean) => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setTimeLeft(15); // Reset timer
    } else {
      // End of stage
      const finalScore = score + (wasCorrect ? 1 : 0);
      const stars = finalScore >= 4 ? 3 : finalScore >= 3 ? 2 : finalScore >= 1 ? 1 : 0;
      const coins = finalScore * 10;
      setCurrentScore({ stars, coins });
      setCurrentScreen('score');
    }
  };

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-sky-50 flex items-center justify-center">
        <div className="animate-spin text-4xl">⏳</div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans overflow-hidden relative">
      <Header title={`Stage ${selectedStage} - ${currentIndex + 1}/5`} onBack={() => setCurrentScreen('stage_select')} />
      
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="flex-1 p-6 flex flex-col items-center justify-center pb-24 max-w-md mx-auto w-full z-10">
        
        {/* Progress Bar & Timer */}
        <div className="w-full flex items-center gap-4 mb-6">
          <div className="flex-1 bg-slate-200 h-4 rounded-full overflow-hidden shadow-inner">
            <motion.div 
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500"
              initial={{ width: `${(currentIndex / 5) * 100}%` }}
              animate={{ width: `${((currentIndex + 1) / 5) * 100}%` }}
              transition={{ duration: 0.5, type: 'spring' }}
            />
          </div>
          <div className={`flex items-center gap-1 font-black text-lg px-3 py-1 rounded-full border-2 shadow-sm ${timeLeft <= 5 ? 'bg-rose-100 text-rose-600 border-rose-300 animate-pulse' : 'bg-white text-slate-600 border-slate-200'}`}>
            <Clock className="w-5 h-5" />
            <span>{timeLeft}s</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ.id}
            initial={{ x: 50, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -50, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', bounce: 0.4 }}
            className={`w-full bg-white rounded-[2rem] shadow-xl p-8 border-4 flex flex-col items-center gap-6 ${
              isCorrect === true ? 'border-emerald-400 shadow-[0_8px_0_rgb(52,211,153)]' : 
              isCorrect === false ? 'border-rose-400 shadow-[0_8px_0_rgb(251,113,133)] animate-shake' : 
              'border-sky-200 shadow-[0_8px_0_rgb(186,230,253)]'
            }`}
          >
            
            {/* Question Type Indicator */}
            <div className="text-[10px] font-black text-sky-600 uppercase tracking-widest bg-sky-100 px-4 py-1.5 rounded-full border-2 border-sky-200">
              {currentQ.type.replace('_', ' ')}
            </div>

            {/* Visuals / Audio */}
            {currentQ.type === 'guess_picture' && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.6, delay: 0.2 }}
                className="text-9xl drop-shadow-lg"
              >
                {currentQ.image}
              </motion.div>
            )}
            
            {currentQ.type === 'listening' && (
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  playClick();
                  playAudio(currentQ.audioText || currentQ.answer);
                }}
                className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white shadow-lg border-4 border-white"
              >
                <Volume2 className="w-14 h-14" />
              </motion.button>
            )}

            {/* Question Text */}
            <h2 className="text-3xl font-black text-center text-slate-800 leading-tight">
              {currentQ.question}
            </h2>

            {/* Options */}
            <div className="w-full grid grid-cols-1 gap-4 mt-2">
              {currentQ.options.map((opt, idx) => {
                let btnClass = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:-translate-y-1 shadow-[0_4px_0_rgb(203,213,225)]";
                let icon = null;

                if (selectedOption) {
                  if (opt === currentQ.answer) {
                    btnClass = "bg-emerald-100 border-emerald-400 text-emerald-800 shadow-[0_4px_0_rgb(52,211,153)] translate-y-1";
                    icon = <CheckCircle2 className="w-8 h-8 text-emerald-500" />;
                  } else if (opt === selectedOption) {
                    btnClass = "bg-rose-100 border-rose-400 text-rose-800 shadow-[0_4px_0_rgb(251,113,133)] translate-y-1";
                    icon = <XCircle className="w-8 h-8 text-rose-500" />;
                  } else {
                    btnClass = "bg-slate-50 border-slate-200 text-slate-400 opacity-50 shadow-none translate-y-1";
                  }
                }

                return (
                  <motion.button
                    key={idx}
                    whileTap={!selectedOption ? { scale: 0.95, y: 4, boxShadow: '0 0px 0 rgb(203,213,225)' } : {}}
                    onClick={() => handleOptionClick(opt)}
                    disabled={!!selectedOption}
                    className={`relative w-full p-5 rounded-2xl border-4 font-black text-xl flex items-center justify-between transition-all ${btnClass}`}
                  >
                    <span>{opt}</span>
                    {icon}
                  </motion.button>
                );
              })}
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
};

