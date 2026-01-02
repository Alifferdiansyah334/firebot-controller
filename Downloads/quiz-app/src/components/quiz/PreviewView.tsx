"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Database, ShieldCheck, Target, Activity, Plus, Zap, Heart, Clock, Bomb } from "lucide-react";
import { cn, getCategoryColor } from "@/lib/utils";
import { Question, GameMode } from "@/types";

interface PreviewViewProps {
  questions: Question[];
  startQuiz: (mode: GameMode) => void;
}

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let isMounted = true;
    const animate = async () => {
      await new Promise(resolve => setTimeout(resolve, delay * 1000));
      for (let i = 0; i <= text.length; i++) {
        if (!isMounted) return;
        setDisplayText(text.slice(0, i));
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    };
    animate();
    return () => { isMounted = false; };
  }, [text, delay]);

  return <span>{displayText}</span>;
};

export const PreviewView = ({ questions, startQuiz }: PreviewViewProps) => {
  const [selectedMode, setSelectedMode] = useState<GameMode>("CLASSIC");

  const modes = [
    {
      id: "CLASSIC" as GameMode,
      name: "Classic",
      icon: <Target className="w-6 h-6" />,
      desc: "Standard experience. Answer all questions.",
      color: "bg-blue-500"
    },
    {
      id: "SURVIVAL" as GameMode,
      name: "Survival",
      icon: <Heart className="w-6 h-6" />,
      desc: "3 lives only. Wrong answer costs a life.",
      color: "bg-red-500"
    },
    {
      id: "TIME_ATTACK" as GameMode,
      name: "Time Attack",
      icon: <Clock className="w-6 h-6" />,
      desc: "15 seconds per question. Quick thinking!",
      color: "bg-amber-500"
    },
    {
      id: "HIDDEN_BOMB" as GameMode,
      name: "Hidden Bomb",
      icon: <Bomb className="w-6 h-6" />,
      desc: "One wrong move and it's game over. Extreme risk!",
      color: "bg-black"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto pt-48 pb-20 px-6 relative z-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16">
        <div className="max-w-3xl text-left">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-[0.4em] mb-8 border border-emerald-500/20"
          >
            <ShieldCheck className="w-4 h-4" />
            Verification Successful
          </motion.div>
          <h1 className="text-8xl font-black mb-8 tracking-tighter leading-none uppercase italic">
            <TypewriterText text="Payload" /> <br />
            <span className="text-primary underline decoration-primary/20">
              <TypewriterText text="Decoded." delay={0.5} />
            </span>
          </h1>
          <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-xl">
            Our neural engine successfully parsed <span className="text-primary font-bold">{questions.length} challenge modules</span>. Select your deployment protocol.
          </p>
        </div>

        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => startQuiz(selectedMode)}
          className="relative group bg-primary text-white h-28 px-14 rounded-[40px] font-black text-2xl shadow-[0_30px_60px_-15px_rgba(19,91,236,0.4)] flex items-center justify-center gap-6 overflow-hidden uppercase italic tracking-tighter"
        >
          <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          <span className="relative z-10">Initialize Session</span>
          <ChevronRight className="relative z-10 w-10 h-10 group-hover:translate-x-3 transition-transform duration-500" />
        </motion.button>
      </div>

      {/* Mode Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {modes.map((mode, idx) => (
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + idx * 0.1 }}
            onClick={() => setSelectedMode(mode.id)}
            className={cn(
              "p-8 rounded-[40px] cursor-pointer border-4 transition-all duration-500 relative overflow-hidden group",
              selectedMode === mode.id 
                ? "bg-white dark:bg-dark-card border-primary shadow-2xl scale-[1.02]" 
                : "glass border-transparent hover:border-primary/30"
            )}
          >
            <div className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 transition-transform duration-500 group-hover:rotate-12 shadow-lg",
              mode.color
            )}>
              {mode.icon}
            </div>
            <h4 className="text-2xl font-black italic uppercase tracking-tighter mb-2">{mode.name}</h4>
            <p className="text-gray-400 text-sm font-medium italic">{mode.desc}</p>
            
            {selectedMode === mode.id && (
              <motion.div 
                layoutId="active-mode"
                className="absolute top-6 right-6"
              >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
                  <Plus className="w-4 h-4 rotate-45" />
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 relative z-10">
        {questions.slice(0, 5).map((q, idx) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + idx * 0.1 }}
            className="glass group hover:bg-white/90 dark:hover:bg-dark-card/90 transition-all duration-500 p-8 rounded-[40px] flex flex-col md:flex-row md:items-center gap-8 border border-white/20 shadow-xl"
          >
            <div className="relative">
              <div className="w-20 h-20 rounded-3xl bg-primary/5 flex items-center justify-center border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <Database className="w-8 h-8 opacity-60 group-hover:opacity-100" />
              </div>
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-black dark:bg-white text-white dark:text-black text-[10px] font-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                {idx + 1}
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-4">
                <span className={cn("px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm", getCategoryColor(q.kategori))}>
                  {q.kategori}
                </span>
                <div className="flex items-center gap-2 text-emerald-500 text-[9px] font-black uppercase tracking-widest">
                  <Activity className="w-3 h-3 animate-pulse" />
                  Verified
                </div>
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tight text-light-text dark:text-dark-text group-hover:text-primary transition-colors">
                {q.pertanyaan}
              </h3>
            </div>

            <div className="hidden md:flex items-center gap-12 px-8">
              <div className="text-center">
                <div className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Options</div>
                <div className="text-2xl font-black italic">03</div>
              </div>
              <div className="w-px h-12 bg-gray-100 dark:bg-gray-800" />
              <div className="text-center">
                <div className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Diff</div>
                <div className="text-emerald-500 text-sm font-black uppercase tracking-widest px-3 py-1 bg-emerald-500/10 rounded-lg">Optimized</div>
              </div>
            </div>
          </motion.div>
        ))}

        {questions.length > 5 && (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-12 p-12 rounded-[50px] border-4 border-dashed border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center gap-6"
          >
            <div className="w-16 h-16 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
              <Plus className="w-8 h-8 text-gray-300" />
            </div>
            <p className="text-sm font-black uppercase tracking-[0.6em] text-gray-400">
              + {questions.length - 5} Supplemental nodes ready in background
            </p>
          </motion.div>
        )}
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>
    </div>
  );
};
