"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Star, CheckCircle2, CircleX, Zap, Target, Cpu, Fingerprint, Activity, Layers, Flame, Heart, Clock, Bomb } from "lucide-react";
import { cn, getCategoryColor } from "@/lib/utils";
import { Question, GameMode } from "@/types";

interface QuizViewProps {
  questions: Question[];
  currentIndex: number;
  userAnswers: Record<string, string>;
  handleSelectAnswer: (option: string) => void;
  handleNext: () => void;
  handlePrev: () => void;
  isShaking: boolean;
  streak: number;
  showCrack: boolean;
  gameMode: GameMode;
  lives: number;
  timeLeft: number;
  isExploding: boolean;
}

const TypewriterText = ({ text, delay = 0, speed = 20 }: { text: string; delay?: number; speed?: number }) => {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let isMounted = true;
    setDisplayText("");
    const animate = async () => {
      await new Promise(resolve => setTimeout(resolve, delay * 1000));
      for (let i = 0; i <= text.length; i++) {
        if (!isMounted) return;
        setDisplayText(text.slice(0, i));
        await new Promise(resolve => setTimeout(resolve, speed));
      }
    };
    animate();
    return () => { isMounted = false; };
  }, [text, delay, speed]);

  return <span>{displayText}</span>;
};

const ExplosionOverlay = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[150] pointer-events-none flex items-center justify-center overflow-hidden"
  >
    <motion.div 
      initial={{ scale: 0, opacity: 1 }}
      animate={{ 
        scale: [0, 20], 
        opacity: [1, 1, 0],
      }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute w-20 h-20 bg-orange-500 rounded-full blur-3xl"
    />
    <motion.div 
      initial={{ scale: 0, opacity: 1 }}
      animate={{ 
        scale: [0, 15], 
        opacity: [1, 1, 0],
      }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      className="absolute w-20 h-20 bg-red-600 rounded-full blur-2xl"
    />
    <motion.div 
      initial={{ scale: 0, opacity: 1 }}
      animate={{ 
        scale: [0, 10], 
        opacity: [1, 1, 0],
      }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
      className="absolute w-20 h-20 bg-yellow-400 rounded-full blur-xl"
    />
    
    {/* Particles */}
    {[...Array(30)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
        animate={{ 
          x: (Math.random() - 0.5) * 1000,
          y: (Math.random() - 0.5) * 1000,
          scale: 0,
          opacity: 0,
          rotate: Math.random() * 360
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute w-4 h-4 bg-orange-500"
      />
    ))}
    
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 bg-white z-[160]"
    />
  </motion.div>
);

const CrackedGlass = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 1.2 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
  >
    <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]" />
    <svg className="w-full h-full opacity-80" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M0,0 L100,100 M100,0 L0,100 M50,0 L50,100 M0,50 L100,50 M20,0 L80,100 M80,0 L20,100" stroke="rgba(255,255,255,0.4)" strokeWidth="0.2" fill="none" />
      <path d="M30,30 L40,20 M60,60 L70,80 M20,70 L10,80 M80,20 L90,10" stroke="rgba(255,255,255,0.6)" strokeWidth="0.5" fill="none" />
      <circle cx="50" cy="50" r="2" fill="rgba(255,255,255,0.2)" />
    </svg>
  </motion.div>
);

const RagingFire = () => (
  <motion.div 
    initial={{ opacity: 0, y: 100 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 100 }}
    className="fixed bottom-0 left-0 w-full h-64 pointer-events-none z-[5] overflow-hidden"
  >
    <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-orange-600/40 via-red-500/20 to-transparent" />
    <div className="flex justify-around items-end w-full h-full">
      {[...Array(15)].map((_, i) => (
        <div 
          key={i}
          className="w-24 h-full bg-gradient-to-t from-orange-500 via-red-500 to-transparent rounded-full blur-2xl animate-fire-rise opacity-40"
          style={{ 
            animationDelay: `${Math.random() * 2}s`,
            marginLeft: `-${Math.random() * 50}px`
          }}
        />
      ))}
    </div>
  </motion.div>
);

export const QuizView = ({ 
  questions, 
  currentIndex, 
  userAnswers, 
  handleSelectAnswer, 
  handleNext, 
  handlePrev,
  isShaking,
  streak,
  showCrack,
  gameMode,
    lives,
    timeLeft,
    isExploding
  }: QuizViewProps) => {
    const q = questions[currentIndex];
    const progress = ((currentIndex + 1) / questions.length) * 100;
    const selected = userAnswers[q.id];
  
    return (
      <div className={cn(
        "min-h-[100vh] flex flex-col items-center justify-center pt-32 pb-16 px-6 relative z-10 overflow-hidden transition-all duration-300",
        showCrack && "animate-crack",
        isExploding && "scale-110"
      )}>
        <AnimatePresence>
          {showCrack && <CrackedGlass />}
        </AnimatePresence>
  
        <AnimatePresence>
          {isExploding && <ExplosionOverlay />}
        </AnimatePresence>
  
        <AnimatePresence>
          {streak >= 5 && <RagingFire />}
        </AnimatePresence>
  
        {/* HUD - Top Info */}
        <div className="w-full max-w-6xl mb-10 flex items-end justify-between px-6 relative z-20">
          <div className="flex items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <Layers className="w-6 h-6 text-primary animate-pulse" />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] leading-none mb-1">Session Data</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-primary italic uppercase tracking-tighter">Question {currentIndex + 1}</span>
                  <span className="text-sm font-black text-gray-300 italic tracking-tighter">OF {questions.length}</span>
                </div>
              </div>
            </motion.div>
  
            {gameMode === "SURVIVAL" && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <Heart className={cn("w-6 h-6 text-red-500", lives === 1 && "animate-pulse")} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] leading-none mb-1">Vitality</p>
                  <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "w-6 h-2 rounded-full transition-all duration-500",
                          i < lives ? "bg-red-500" : "bg-gray-200 dark:bg-gray-800"
                        )} 
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
  
            {gameMode === "TIME_ATTACK" && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                  <Clock className={cn("w-6 h-6 text-amber-500", timeLeft <= 5 && "animate-ping")} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] leading-none mb-1">Temporal Sync</p>
                  <div className="flex items-baseline gap-1">
                    <span className={cn(
                      "text-2xl font-black italic tracking-tighter",
                      timeLeft <= 5 ? "text-red-500" : "text-amber-500"
                    )}>{timeLeft}</span>
                    <span className="text-[10px] font-black text-gray-300">SEC</span>
                  </div>
                </div>
              </motion.div>
            )}
  
            {gameMode === "HIDDEN_BOMB" && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-black/10 flex items-center justify-center border border-black/20">
                  <Bomb className="w-6 h-6 text-black animate-bounce" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] leading-none mb-1">Threat Level</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black italic tracking-tighter text-black">CRITICAL</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
  

        {/* Streak Display */}
        <div className="flex flex-col items-center">
          <AnimatePresence mode="wait">
            {streak > 0 && (
              <motion.div
                key={streak}
                initial={{ scale: 0, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, y: -20 }}
                className="flex flex-col items-center"
              >
                <div className="relative">
                  <Flame className={cn(
                    "w-12 h-12 transition-all duration-500",
                    streak >= 3 ? "text-orange-500 animate-flame" : "text-amber-400"
                  )} />
                  {streak >= 5 && (
                    <motion.div 
                      animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 2] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="absolute inset-0 bg-orange-500 rounded-full blur-xl -z-10"
                    />
                  )}
                </div>
                <span className="text-2xl font-black italic text-orange-500 tracking-tighter">
                  {streak} STREAK
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="text-right">
          <div className="flex items-baseline gap-2">
            <span className="text-8xl font-black italic tracking-tighter text-light-text dark:text-dark-text">
              {Math.round(progress)}
            </span>
            <span className="text-3xl font-black text-primary italic">%</span>
          </div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mt-1">Operational Progress</p>
        </div>
      </div>

      {/* Main Command Card */}
      <div className="w-full max-w-6xl relative z-20">
        <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full -z-10 animate-pulse" />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, filter: "blur(20px)", scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              filter: "blur(0px)",
              scale: isShaking ? [1, 0.99, 1.01, 0.99, 1] : 1,
            }}
            exit={{ opacity: 0, filter: "blur(20px)", scale: 1.05 }}
            transition={{ duration: 0.4, ease: "anticipate" }}
            className="glass rounded-[60px] border border-white/20 shadow-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Question Panel */}
              <div className="p-16 lg:p-20 border-b lg:border-b-0 lg:border-r border-white/10 relative overflow-hidden flex flex-col justify-center min-h-[500px]">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-primary/20" />
                <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={cn(
                    "inline-flex items-center gap-3 px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-[0.4em] mb-12 border self-start shadow-xl",
                    getCategoryColor(q.kategori)
                  )}
                >
                  <Cpu className="w-4 h-4" />
                  {q.kategori}
                </motion.div>

                <h2 className="text-5xl md:text-6xl font-black mb-10 leading-[1.05] tracking-tight uppercase italic text-light-text dark:text-dark-text">
                  <TypewriterText text={q.pertanyaan} />
                </h2>

                <div className="flex items-center gap-6 mt-6">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-dark-card bg-gray-100 dark:bg-gray-800 shadow-sm" />
                    ))}
                  </div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Awaiting User Response...</p>
                </div>
              </div>

              {/* Response Panel */}
              <div className="p-16 lg:p-20 bg-black/5 dark:bg-white/5 flex flex-col justify-center space-y-5 relative">
                {["A", "B", "C"].map((key, idx) => {
                  const label = q[key as keyof Question];
                  const isSelected = userAnswers[q.id] === key;
                  const isCorrect = q.kunci === key;
                  const isRevealed = !!userAnswers[q.id] && !!q.kunci;

                  return (
                    <motion.button
                      key={key}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + idx * 0.1 }}
                      whileHover={!userAnswers[q.id] ? { x: 15, scale: 1.02 } : {}}
                      whileTap={!userAnswers[q.id] ? { scale: 0.98 } : {}}
                      onClick={() => handleSelectAnswer(key)}
                      disabled={!!userAnswers[q.id]}
                      className={cn(
                        "w-full text-left p-8 rounded-[32px] border-4 transition-all duration-300 flex items-center justify-between group relative overflow-hidden shadow-xl",
                        isSelected && !isRevealed && "border-primary bg-primary/20",
                        isRevealed && isCorrect && "border-emerald-500 bg-emerald-500/20 shadow-lg shadow-emerald-500/10",
                        isRevealed && isSelected && !isCorrect && "border-red-500 bg-red-500/20 shadow-lg shadow-red-500/10",
                        !isSelected && (!isRevealed || !isCorrect) && "border-white/10 hover:border-primary/40 hover:bg-white/10"
                      )}
                    >
                      <div className="flex items-center gap-8 relative z-10">
                        <div className={cn(
                          "w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black transition-all duration-500 border-2 shadow-lg",
                          isSelected && !isRevealed && "bg-primary text-white border-white/20 rotate-12",
                          isRevealed && isCorrect && "bg-emerald-500 text-white border-white/20 scale-110 rotate-0",
                          isRevealed && isSelected && !isCorrect && "bg-red-500 text-white border-white/20 -rotate-12",
                          !isSelected && (!isRevealed || !isCorrect) && "bg-white/10 text-gray-400 border-transparent group-hover:bg-primary group-hover:text-white"
                        )}>
                          {key}
                        </div>
                        <span className={cn(
                          "font-black text-xl md:text-2xl tracking-tighter uppercase italic transition-colors",
                          isSelected && !isRevealed && "text-primary",
                          isRevealed && isCorrect && "text-emerald-500",
                          isRevealed && isSelected && !isCorrect && "text-red-600 dark:text-red-400",
                          !isSelected && (!isRevealed || !isCorrect) && "text-gray-500 dark:text-gray-400 group-hover:text-light-text dark:group-hover:text-dark-text"
                        )}>{label}</span>
                      </div>

                      <AnimatePresence>
                        {isRevealed && (isCorrect || isSelected) && (
                          <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }}>
                            {isCorrect ? (
                              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                            ) : (
                              <CircleX className="w-10 h-10 text-red-500" />
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Floating Navigation HUD */}
        <div className="mt-12 flex items-center justify-center gap-8 relative z-20">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            disabled={currentIndex === 0}
            onClick={handlePrev}
            className="w-20 h-20 rounded-[28px] glass flex items-center justify-center border border-white/10 hover:border-primary/40 disabled:opacity-20 transition-all shadow-2xl"
          >
            <ChevronLeft className="w-10 h-10 text-gray-400" />
          </motion.button>

          <div className="h-20 px-12 rounded-[28px] glass border border-white/10 flex items-center gap-10 shadow-2xl">
            <div className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
            <div className="flex gap-2.5">
              {questions.map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all duration-500",
                    i === currentIndex ? "bg-primary w-8" : i < currentIndex ? "bg-emerald-500" : "bg-gray-300 dark:bg-gray-700"
                  )} 
                />
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            disabled={!selected}
            className="w-20 h-20 rounded-[28px] bg-primary text-white flex items-center justify-center border border-primary/20 shadow-[0_20px_40px_-10px_rgba(19,91,236,0.5)] disabled:opacity-50 transition-all"
          >
            <ChevronRight className="w-12 h-12" />
          </motion.button>
        </div>
      </div>

      {/* Neural Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden opacity-20">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-primary/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/10 rounded-full" />
      </div>
    </div>
  );
};