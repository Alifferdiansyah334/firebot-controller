"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, RefreshCcw, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppView } from "@/types";

interface HeaderProps {
  appView: AppView;
  handleReset: () => void;
}

export const Header = ({ appView, handleReset }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 pt-6 flex justify-center pointer-events-none">
      <motion.div 
        layout
        className={cn(
          "pointer-events-auto flex items-center justify-between transition-all duration-500 shadow-2xl border border-white/10 glass",
          isScrolled ? "w-fit px-8 py-3 rounded-full" : "w-full max-w-6xl px-10 py-5 rounded-[40px]"
        )}
      >
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.8, ease: "anticipate" }}
            className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30 text-white"
          >
            <Zap className="w-6 h-6 fill-current" />
          </motion.div>
          {!isScrolled && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col text-left">
              <span className="font-black text-2xl leading-none tracking-tight uppercase italic">Quizify</span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/70">Engine v2.0</span>
            </motion.div>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          {(appView !== "UPLOAD") && (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReset}
              className={cn(
                "flex items-center justify-center rounded-full transition-all duration-300 hover:bg-primary hover:text-white group",
                isScrolled ? "w-12 h-12" : "px-6 py-3 gap-3 text-sm font-black bg-primary/10 text-primary uppercase italic tracking-widest"
              )}
            >
              <RefreshCcw className={cn("w-5 h-5 transition-transform duration-700", !isScrolled && "group-hover:rotate-180")} />
              {!isScrolled && <span>Reset</span>}
            </motion.button>
          )}
        </div>
      </motion.div>
    </header>
  );
};
