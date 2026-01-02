"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Star, RefreshCcw, Flame, ShieldCheck, Cpu, Download, Sparkles, Target, Heart, Clock, Bomb } from "lucide-react";
import { Results } from "@/types";
import { cn } from "@/lib/utils";

interface ResultViewProps {
  results: Results | null;
  handleReset: () => void;
}

const ModeIcon = ({ mode }: { mode: string }) => {
  switch (mode) {
    case "SURVIVAL": return <Heart className="w-5 h-5 text-red-500" />;
    case "TIME_ATTACK": return <Clock className="w-5 h-5 text-amber-500" />;
    case "HIDDEN_BOMB": return <Bomb className="w-5 h-5 text-black" />;
    default: return <Target className="w-5 h-5 text-primary" />;
  }
};

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    const animate = async () => {
      await new Promise(resolve => setTimeout(resolve, delay * 1000));
      for (let i = 0; i <= text.length; i++) {
        setDisplayText(text.slice(0, i));
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    };
    animate();
  }, [text, delay]);

  return <span>{displayText}</span>;
};

export const ResultView = ({ results, handleReset }: ResultViewProps) => {
  if (!results) return null;

  return (
    <div className="max-w-6xl mx-auto pt-48 pb-16 px-6 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-48 h-48 glass rounded-[60px] flex items-center justify-center mx-auto mb-16 shadow-2xl relative border border-white/20"
        >
          <Trophy className="w-24 h-24 text-primary animate-pulse" />
          <div className="absolute -top-6 -right-6 w-16 h-16 bg-amber-400 rounded-3xl flex items-center justify-center text-white shadow-2xl rotate-12 group-hover:rotate-0 transition-transform">
            <Star className="w-8 h-8 fill-current" />
          </div>
        </motion.div>
        
        <h1 className="text-8xl font-black mb-6 tracking-tighter uppercase italic leading-[0.85]">
          <TypewriterText text="Mission" /> <br />
          <span className="text-primary underline decoration-primary/20">
            <TypewriterText text="Accomplished." delay={0.5} />
          </span>
        </h1>
        <p className="text-2xl text-gray-500 font-black uppercase italic tracking-widest mb-24 max-w-3xl mx-auto leading-relaxed">
          {results.isPractice 
            ? "Simulation sequence terminated. operational parameters verified." 
            : "High-performance neural analysis complete. results verified by system protocol."}
        </p>

        {!results.isPractice ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="lg:col-span-8 glass rounded-[60px] p-20 shadow-2xl relative overflow-hidden border border-white/20 text-left group"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">Accuracy Performance Index</span>
                </div>
                
                <div className="flex items-baseline gap-6 mb-16">
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", damping: 10, delay: 1.2 }}
                    className="text-[14rem] font-black tracking-tighter leading-none italic text-light-text dark:text-dark-text"
                  >
                    {Math.round(results.score)}
                  </motion.span>
                  <span className="text-8xl font-black text-primary italic">%</span>
                </div>
                
                <div className="w-full h-10 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden mb-16 p-2 shadow-inner border border-white/10">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${results.score}%` }}
                    transition={{ duration: 2.5, ease: "circOut", delay: 1.5 }}
                    className="h-full bg-primary rounded-full relative overflow-hidden shadow-[0_0_40px_rgba(19,91,236,0.6)]"
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] animate-shimmer" />
                  </motion.div>
                </div>

                <div className="grid grid-cols-2 gap-20">
                  <div className="group/stat">
                    <span className="text-[11px] font-black uppercase tracking-[0.5em] text-gray-400 mb-4 block group-hover/stat:text-emerald-500 transition-colors">Successful Hits</span>
                    <div className="text-7xl font-black text-emerald-500 italic flex items-center gap-4">
                      {results.correct}
                      <Sparkles className="w-8 h-8 opacity-0 group-hover/stat:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-[0.5em] text-gray-400 mb-4 block">Total Challenges</span>
                    <div className="text-7xl font-black italic">{results.total}</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] group-hover:bg-primary/10 transition-colors duration-1000" />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
              className="lg:col-span-4 flex flex-col gap-10"
            >
              <div className="flex-1 p-14 rounded-[60px] glass border border-white/20 shadow-2xl text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                      <ModeIcon mode={results.gameMode} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Deployment Mode</span>
                  </div>
                  <h3 className="text-4xl font-black mb-4 tracking-tighter uppercase italic">{results.gameMode.replace("_", " ")}</h3>
                  
                  {results.gameMode === "SURVIVAL" && results.livesRemaining !== undefined && (
                    <div className="space-y-4">
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Vitality Maintained</span>
                      <div className="flex gap-2">
                        {[...Array(3)].map((_, i) => (
                          <Heart 
                            key={i} 
                            className={cn(
                              "w-8 h-8 transition-colors duration-500",
                              i < results.livesRemaining! ? "text-red-500 fill-current" : "text-gray-200 dark:text-gray-800"
                            )} 
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {results.gameMode === "TIME_ATTACK" && (
                    <p className="text-xs font-bold text-amber-500 uppercase tracking-widest leading-relaxed">Temporal synchronization achieved under extreme pressure.</p>
                  )}
                  
                  {results.gameMode === "HIDDEN_BOMB" && (
                    <p className="text-xs font-bold text-black uppercase tracking-widest leading-relaxed">Neural integrity maintained. Bomb defused successfully.</p>
                  )}
                  
                  {results.gameMode === "CLASSIC" && (
                    <p className="text-xs font-bold text-primary uppercase tracking-widest leading-relaxed">Standard protocol executed with precision.</p>
                  )}
                </div>
              </div>

              <div className="flex-1 p-14 rounded-[60px] bg-primary text-white shadow-2xl shadow-primary/30 text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <Flame className="w-24 h-24 absolute -right-4 -bottom-4 text-white/10 group-hover:scale-150 group-hover:rotate-12 transition-all duration-1000" />
                <div className="w-24 h-24 bg-white/20 rounded-[32px] flex items-center justify-center mb-10 relative z-10 backdrop-blur-md border border-white/20">
                  <Star className="w-12 h-12 fill-current text-white" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-5xl font-black mb-6 tracking-tighter uppercase italic leading-none">Apex <br />Hunter</h3>
                  <p className="font-bold text-white/80 leading-relaxed uppercase tracking-widest text-xs">Operational proficiency exceeds elite standard protocols.</p>
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="glass rounded-[60px] p-24 shadow-2xl mb-24 border border-white/20 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-amber-400/5 animate-pulse" />
            <RefreshCcw className="w-24 h-24 text-amber-500 mx-auto mb-12 animate-spin-slow" />
            <h2 className="text-7xl font-black mb-8 tracking-tighter uppercase italic">Training Mode Active</h2>
            <p className="text-2xl text-gray-500 font-bold max-w-2xl mx-auto leading-relaxed uppercase italic tracking-wide">Simulation scoring disabled. Validation keys not present in source metadata.</p>
          </motion.div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
          <motion.button
            whileHover={{ scale: 1.05, y: -8 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="group relative w-full sm:w-auto bg-primary text-white h-28 px-16 rounded-[40px] font-black text-2xl shadow-[0_30px_60px_-15px_rgba(19,91,236,0.5)] flex items-center justify-center gap-6 overflow-hidden uppercase italic tracking-tighter"
          >
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative z-10">New Operation</span>
            <RefreshCcw className="relative z-10 w-8 h-8 group-hover:rotate-180 transition-transform duration-700" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -8 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.print()}
            className="group w-full sm:w-auto px-16 h-28 rounded-[40px] border-4 border-gray-200 dark:border-white/10 font-black text-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all uppercase italic tracking-tighter flex items-center justify-center gap-6"
          >
            <span className="text-gray-600 dark:text-gray-300">Export Intel</span>
            <Download className="w-8 h-8 text-gray-400 group-hover:translate-y-2 transition-transform" />
          </motion.button>
        </div>
      </motion.div>

      {/* High-Octane Background Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[130px] animate-pulse" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, delay: Math.random() * 5 }}
              className="absolute w-1 h-1 bg-primary rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
