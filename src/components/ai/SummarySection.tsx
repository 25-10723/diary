"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Target, Hash, CheckCircle2 } from "lucide-react";

interface SummarySectionProps {
  note: {
    title: string;
    summary: string;
    keywords: string[];
    concepts?: string[];
    examPoints?: string[];
  };
}

export default function SummarySection({ note }: SummarySectionProps) {
  // Mock 데이터 보강 (없을 경우 기본값 사용)
  const concepts = note.concepts || [
    "Fundamental principles of the subject matter",
    "Correlation between different variables in the context",
    "Historical background and its modern implications",
    "Practical application in real-world scenarios"
  ];

  const examPoints = note.examPoints || [
    "Definition and characteristics of key terms",
    "Comparing contrasting theories mentioned in the text",
    "Step-by-step problem solving methodology",
    "Potential trick questions and common pitfalls to avoid"
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* 1. 핵심 요약 (General Summary) */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-8 rounded-3xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <BookOpen className="w-32 h-32 text-primary-500" />
        </div>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary-500" />
          </div>
          <h3 className="text-xl font-bold text-white">General Summary</h3>
        </div>
        
        <p className="text-white/60 leading-relaxed text-lg">
          {note.summary}
        </p>
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 2. 핵심 개념 (Core Concepts) */}
        <motion.section
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-8 rounded-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Hash className="w-5 h-5 text-blue-500" />
            </div>
            <h3 className="text-xl font-bold text-white">Core Concepts</h3>
          </div>
          
          <ul className="space-y-4">
            {concepts.map((concept, i) => (
              <li key={i} className="flex gap-3 group">
                <CheckCircle2 className="w-5 h-5 text-blue-500/40 group-hover:text-blue-500 transition-colors flex-shrink-0 mt-0.5" />
                <span className="text-white/60 group-hover:text-white/80 transition-colors">{concept}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        {/* 3. 시험 포인트 (Exam Points) */}
        <motion.section
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-8 rounded-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-accent-500" />
            </div>
            <h3 className="text-xl font-bold text-white">Exam Points</h3>
          </div>
          
          <ul className="space-y-4">
            {examPoints.map((point, i) => (
              <li key={i} className="flex gap-3 group">
                <div className="w-5 h-5 rounded-full border-2 border-accent-500/20 group-hover:border-accent-500/50 flex items-center justify-center text-[10px] font-bold text-accent-500 flex-shrink-0 mt-0.5 transition-colors">
                  {i + 1}
                </div>
                <span className="text-white/60 group-hover:text-white/80 transition-colors">{point}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>

      {/* 4. 중요 키워드 태그 클라우드 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass p-8 rounded-3xl"
      >
        <h3 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-6 px-1">Important Keywords</h3>
        <div className="flex flex-wrap gap-3">
          {note.keywords.map((keyword, i) => (
            <motion.div
              key={keyword}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-white/70 hover:text-white hover:border-primary-500/30 hover:bg-primary-500/5 cursor-default transition-all"
            >
              # {keyword}
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
