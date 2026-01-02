"use client";

import React, { useState, useEffect } from "react";
import Papa from "papaparse";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

import { Header } from "@/components/quiz/Header";
import { UploadView } from "@/components/quiz/UploadView";
import { PreviewView } from "@/components/quiz/PreviewView";
import { QuizView } from "@/components/quiz/QuizView";
import { ResultView } from "@/components/quiz/ResultView";
import { AppView, Question, Results, GameMode } from "@/types";
import { cn } from "@/lib/utils";

export default function QuizApp() {
  const [appView, setAppView] = useState<AppView>("UPLOAD");
  const [gameMode, setGameMode] = useState<GameMode>("CLASSIC");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [streak, setStreak] = useState(0);
  const [showCrack, setShowCrack] = useState(false);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isExploding, setIsExploding] = useState(false);

  const startQuiz = (mode: GameMode) => {
    setGameMode(mode);
    setAppView("QUIZ");
    setCurrentIndex(0);
    setUserAnswers({});
    setStreak(0);
    setLives(3);
    setTimeLeft(15);
  };

  const handleReset = () => {
    setAppView("UPLOAD");
    setQuestions([]);
    setCurrentIndex(0);
    setUserAnswers({});
    setResults(null);
    setError(null);
    setStreak(0);
    setShowCrack(false);
    setLives(3);
    setGameMode("CLASSIC");
    setIsExploding(false);
  };

  const handleFileUpload = (file: File) => {
    if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
      setError("Please upload a valid CSV file.");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data as any[];
        const headers = results.meta.fields || [];
        
        const mapping = {
          id: headers.find(h => h.toLowerCase() === "id"),
          kategori: headers.find(h => h.toLowerCase() === "kategori"),
          pertanyaan: headers.find(h => h.toLowerCase() === "pertanyaan"),
          A: headers.find(h => ["a", "pilihan_a"].includes(h.toLowerCase())),
          B: headers.find(h => ["b", "pilihan_b"].includes(h.toLowerCase())),
          C: headers.find(h => ["c", "pilihan_c"].includes(h.toLowerCase())),
          kunci: headers.find(h => ["kunci", "jawaban"].includes(h.toLowerCase()))
        };

        const mandatory = ["id", "kategori", "pertanyaan", "A", "B", "C"];
        const missing = mandatory.filter(m => !mapping[m as keyof typeof mapping]);

        if (missing.length > 0) {
          setError(`Missing required columns: ${missing.join(", ")}`);
          return;
        }

        const sanitizedData: Question[] = data.map(item => ({
          id: String(item[mapping.id!]).trim(),
          kategori: String(item[mapping.kategori!]).trim(),
          pertanyaan: String(item[mapping.pertanyaan!]).trim(),
          A: String(item[mapping.A!]).trim(),
          B: String(item[mapping.B!]).trim(),
          C: String(item[mapping.C!]).trim(),
          kunci: mapping.kunci && item[mapping.kunci] 
            ? String(item[mapping.kunci]).trim().toUpperCase() 
            : undefined
        }));

        setQuestions(sanitizedData);
        setAppView("PREVIEW");
        setError(null);
      },
      error: (err) => setError("Error parsing CSV: " + err.message)
    });
  };

  const handleSelectAnswer = (option: string) => {
    const q = questions[currentIndex];
    if (userAnswers[q.id]) return;
    
    setUserAnswers(prev => ({ ...prev, [q.id]: option }));

    if (q.kunci) {
      if (option === q.kunci) {
        setStreak(prev => prev + 1);
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 },
          colors: ["#10b981", "#34d399", "#6ee7b7"],
        });
      } else {
        if (streak >= 3) {
          setShowCrack(true);
          setTimeout(() => setShowCrack(false), 800);
        }
        setStreak(0);
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);

        if (gameMode === "SURVIVAL") {
          setLives(prev => {
            const newLives = prev - 1;
            if (newLives <= 0) {
              setTimeout(() => handleFinish(), 500);
            }
            return newLives;
          });
        }

        if (gameMode === "HIDDEN_BOMB") {
          setIsExploding(true);
          setTimeout(() => handleFinish(), 800);
        }

        confetti({
          particleCount: 100,
          spread: 90,
          origin: { y: 0.7 },
          colors: ["#ef4444", "#f87171", "#b91c1c"],
          startVelocity: 40,
          gravity: 1.1,
          scalar: 0.8,
          shapes: ["square"]
        });
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setTimeLeft(15);
    } else {
      handleFinish();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    const hasKeys = questions.every(q => q.kunci);
    let finalResults: Results;
    
    if (!hasKeys) {
      finalResults = { 
        score: 0, 
        correct: 0, 
        total: questions.length, 
        isPractice: true, 
        gameMode 
      };
    } else {
      let correctCount = 0;
      questions.forEach(q => { if (userAnswers[q.id] === q.kunci) correctCount++; });
      finalResults = { 
        score: (correctCount / questions.length) * 100, 
        correct: correctCount, 
        total: questions.length, 
        isPractice: false, 
        gameMode,
        livesRemaining: gameMode === "SURVIVAL" ? lives : undefined
      };
    }
    
    setResults(finalResults);
    setAppView("RESULT");

    if (!finalResults.isPractice && finalResults.score >= 50) {
      const end = Date.now() + 4 * 1000;
      const colors = ["#135bec", "#10b981", "#f59e0b"];
      (function frame() {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors });
        if (Date.now() < end) requestAnimationFrame(frame);
      }());
    }
  };

  // Timer Effect for TIME_ATTACK
  useEffect(() => {
    if (appView === "QUIZ" && gameMode === "TIME_ATTACK" && timeLeft > 0 && !userAnswers[questions[currentIndex]?.id]) {
      const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (appView === "QUIZ" && gameMode === "TIME_ATTACK" && timeLeft === 0 && !userAnswers[questions[currentIndex]?.id]) {
      // Auto fail this question
      handleSelectAnswer("TIMEOUT"); // Special case for timeout
      setTimeout(() => handleNext(), 1000);
    }
  }, [appView, gameMode, timeLeft, currentIndex, userAnswers, questions]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleReset();
      if (appView === "QUIZ") {
        if (e.key === "Enter") handleNext();
        if (["1", "2", "3"].includes(e.key)) {
          const options = ["A", "B", "C"];
          handleSelectAnswer(options[parseInt(e.key) - 1]);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [appView, currentIndex, questions, userAnswers]);

  return (
    <div className="min-h-screen bg-mesh selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <Header appView={appView} handleReset={handleReset} />
      
      <main className="relative">
        <AnimatePresence mode="wait">
          {appView === "UPLOAD" && (
            <motion.div key="upload" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}>
              <UploadView 
                isDragging={isDragging} 
                setIsDragging={setIsDragging} 
                handleFileUpload={handleFileUpload} 
                error={error} 
              />
            </motion.div>
          )}

          {appView === "PREVIEW" && (
            <motion.div key="preview" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, x: -100 }}>
              <PreviewView questions={questions} startQuiz={startQuiz} />
            </motion.div>
          )}

          {appView === "QUIZ" && (
            <motion.div key="quiz" initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(10px)" }}>
              <QuizView 
                questions={questions}
                currentIndex={currentIndex}
                userAnswers={userAnswers}
                handleSelectAnswer={handleSelectAnswer}
                handleNext={handleNext}
                handlePrev={handlePrev}
                isShaking={isShaking}
                streak={streak}
                showCrack={showCrack}
                gameMode={gameMode}
                lives={lives}
                timeLeft={timeLeft}
                isExploding={isExploding}
              />
            </motion.div>
          )}


          {appView === "RESULT" && (
            <motion.div key="result" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ResultView results={results} handleReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[20%] -left-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[20%] -right-40 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] animate-float" style={{ animationDelay: "2s" }} />
      </div>
    </div>
  );
}
