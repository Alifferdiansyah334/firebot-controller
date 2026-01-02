"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileSpreadsheet, CheckCircle2, Plus, Sparkles, CircleX, Copy, Check, Terminal, Zap, Code2, Braces, ChevronDown, Monitor, Cpu, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { Highlight, themes } from "prism-react-renderer";

interface UploadViewProps {
  isDragging: boolean;
  setIsDragging: (value: boolean) => void;
  handleFileUpload: (file: File) => void;
  error: string | null;
}

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let isMounted = true;
    setDisplayText("");
    const animate = async () => {
      await new Promise(resolve => setTimeout(resolve, delay * 1000));
      for (let i = 0; i <= text.length; i++) {
        if (!isMounted) return;
        setDisplayText(text.slice(0, i));
        await new Promise(resolve => setTimeout(resolve, 30));
      }
    };
    animate();
    return () => { isMounted = false; };
  }, [text, delay]);

  return <span>{displayText}</span>;
};

export const UploadView = ({ isDragging, setIsDragging, handleFileUpload, error }: UploadViewProps) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"csv" | "json">("csv");

  const exampleCsv = `id,kategori,pertanyaan,pilihan_a,pilihan_b,pilihan_c,jawaban
1,Dasar,Apa itu variabel?,Tempat simpan data,Jenis monitor,Kabel power,A
2,Logika,Hasil dari 1 + 1?,1,2,3,B
3,HTML,Tag untuk judul?,<p>,<div>,<h1>,C`;

  const masterPromptJson = {
    role: "Professional Quiz Creator",
    task: "Generate a quiz in CSV format",
    columns: ["id", "kategori", "pertanyaan", "pilihan_a", "pilihan_b", "pilihan_c", "jawaban"],
    rules: [
      "'jawaban' column MUST be 'A', 'B', or 'C'",
      "Use comma (,) as delimiter",
      "Wrap text in double quotes if it contains commas",
      "Language: Indonesian",
      "Topic: [YOUR_TOPIC]",
      "Total Questions: [NUMBER]"
    ],
    output_format: "Raw CSV content starting with the header ONLY"
  };

  const masterPromptString = JSON.stringify(masterPromptJson, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTab === "csv" ? exampleCsv : masterPromptString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto pt-40 pb-24 px-8 relative z-10">
      {/* Refined Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-12">
        <div className="text-left">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-[0.2em] mb-8 border border-primary/20 shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            Next-Gen Quiz Platform
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-8xl font-black mb-8 tracking-tighter leading-[0.9] uppercase italic"
          >
            Data to <br /><span className="text-primary underline decoration-primary/10">Victory.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl text-gray-400 font-medium leading-relaxed max-w-xl italic"
          >
            Transform your static datasets into <span className="text-light-text dark:text-dark-text font-black">high-octane</span> competitive experiences instantly.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative group"
        >
          <div 
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files[0]);
            }}
            onClick={() => {
              const input = document.createElement("input");
              input.type = "file";
              input.accept = ".csv";
              input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0];
                if (file) handleFileUpload(file);
              };
              input.click();
            }}
            className={cn(
              "relative aspect-video rounded-[60px] p-16 transition-all duration-700 flex flex-col items-center justify-center text-center overflow-hidden cursor-pointer",
              "glass shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] hover:shadow-primary/20",
              isDragging ? "ring-8 ring-primary ring-offset-[20px] dark:ring-offset-dark-bg scale-[0.98]" : "hover:scale-[1.02] border-4 border-dashed border-gray-200 dark:border-white/10"
            )}
          >
            <div className="absolute top-12 left-12 w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
              <Upload className="w-8 h-8 text-primary" />
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <motion.div 
                animate={{ rotate: isDragging ? 180 : 0, scale: isDragging ? 1.1 : 1 }}
                className="w-32 h-32 rounded-[40px] bg-primary/5 flex items-center justify-center mb-10 group-hover:rotate-12 transition-all duration-700 border border-primary/10 shadow-inner"
              >
                <FileSpreadsheet className="w-16 h-16 text-primary" />
              </motion.div>
              <h3 className="text-4xl font-black mb-4 tracking-tight uppercase italic">Deploy Data</h3>
              <p className="text-gray-400 font-black uppercase tracking-[0.4em] text-sm">Drag or click to import CSV</p>
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-amber-400 rounded-3xl -rotate-12 -z-10 animate-float" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/20 rounded-full -z-10 animate-float" style={{ animationDelay: "1s" }} />
        </motion.div>
      </div>

      {/* Futuristic Bento Section for Code */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
        <div className="lg:col-span-4 space-y-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass p-10 rounded-[40px] border border-white/20"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-8 border border-emerald-500/20">
              <Shield className="w-8 h-8 text-emerald-500" />
            </div>
            <h4 className="text-3xl font-black uppercase italic tracking-tighter mb-3">Integrity Check</h4>
            <p className="text-gray-400 text-base font-medium leading-relaxed italic">Neural engine verification protocol active. Ensuring seamless deployment.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass p-10 rounded-[40px] border border-white/20 bg-primary shadow-2xl shadow-primary/20"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-8 border border-white/30 backdrop-blur-md">
              <Monitor className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-3xl font-black uppercase italic tracking-tighter mb-3 text-white">Full Console</h4>
            <p className="text-white/80 text-base font-medium leading-relaxed italic">Align your datasets with the blueprints provided in the command module.</p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 glass rounded-[50px] border border-white/20 overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Terminal Header */}
          <div className="bg-black/40 px-10 py-6 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                <button 
                  onClick={() => setActiveTab("csv")}
                  className={cn(
                    "px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                    activeTab === "csv" ? "bg-primary text-white shadow-lg" : "text-gray-400 hover:text-white"
                  )}
                >
                  csv_spec.raw
                </button>
                <button 
                  onClick={() => setActiveTab("json")}
                  className={cn(
                    "px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                    activeTab === "json" ? "bg-primary text-white shadow-lg" : "text-gray-400 hover:text-white"
                  )}
                >
                  ai_prompt.json
                </button>
              </div>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 text-white text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all active:scale-95 border border-white/10 shadow-lg"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div key="check" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Copied
                  </motion.div>
                ) : (
                  <motion.div key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1">
                    <Copy className="w-3.5 h-3.5" /> Copy Protocol
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Terminal Body */}
          <div className="bg-[#011627] p-12 flex-1 relative group/code">
            <div className="absolute top-8 right-8 text-[9px] font-black text-white/20 uppercase tracking-[0.4em] group-hover/code:text-primary transition-colors">
              Read Only
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Highlight 
                  theme={themes.nightOwl} 
                  code={activeTab === "csv" ? exampleCsv : masterPromptString} 
                  language={activeTab === "csv" ? "csv" : "json"}
                >
                  {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <pre className={cn(className, "text-base font-mono leading-relaxed")} style={style}>
                      {tokens.map((line, i) => {
                        const { key, ...lineProps } = getLineProps({ line, key: i });
                        return (
                          <div key={key as any} {...lineProps} className="table-row">
                            <span className="table-cell pr-8 text-white/20 select-none text-right text-sm">{i + 1}</span>
                            <span className="table-cell">
                              {line.map((token, key) => {
                                const { key: tokenKey, ...tokenProps } = getTokenProps({ token, key });
                                return <span key={tokenKey as any} {...tokenProps} />;
                              })}
                            </span>
                          </div>
                        );
                      })}
                    </pre>
                  )}
                </Highlight>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="bg-black/40 px-10 py-4 flex items-center gap-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-emerald-500">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-widest">Protocol Verified</span>
            </div>
            <div className="text-white/20 text-[9px] font-black uppercase tracking-widest">|</div>
            <div className="text-white/40 text-[9px] font-black uppercase tracking-widest italic tracking-tight">Ensure header alignment before deployment.</div>
          </div>
        </motion.div>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 p-10 rounded-[40px] bg-red-500/10 border border-red-500/20 flex items-center gap-8 text-red-600 dark:text-red-400 max-w-3xl mx-auto shadow-xl backdrop-blur-xl"
        >
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
            <CircleX className="w-8 h-8" />
          </div>
          <p className="text-xl font-black uppercase tracking-wide italic">{error}</p>
        </motion.div>
      )}

      {/* Extreme Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "3s" }} />
      </div>
    </div>
  );
};