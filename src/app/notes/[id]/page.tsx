"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { recentNotes } from "@/lib/mockData";
import SummarySection from "@/components/ai/SummarySection";
import QuizSection from "@/components/ai/QuizSection";
import { 
  FileText, 
  BookOpen, 
  Brain, 
  ArrowLeft, 
  Download,
  Share2,
  MoreVertical
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function NoteDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const note = recentNotes.find(n => n.id === id) || recentNotes[0];
  
  const [activeTab, setActiveTab] = useState<"summary" | "quiz" | "raw">("summary");

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* 상단 액션 바 */}
      <div className="flex justify-between items-center">
        <Link href="/">
          <button className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Dashboard</span>
          </button>
        </Link>
        <div className="flex gap-2">
          <button className="p-2 glass rounded-lg text-white/60 hover:text-white transition-all">
            <Download className="w-5 h-5" />
          </button>
          <button className="p-2 glass rounded-lg text-white/60 hover:text-white transition-all">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-2 glass rounded-lg text-white/60 hover:text-white transition-all">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 노트 제목 및 정보 */}
      <header className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-primary-500/20 text-primary-500 text-xs font-bold uppercase tracking-widest">
            {note.subject}
          </span>
          <span className="text-white/20">•</span>
          <span className="text-white/40 text-xs">{note.date}</span>
        </div>
        <h1 className="text-4xl font-black text-white">{note.title}</h1>
      </header>

      {/* 탭 내비게이션 */}
      <div className="flex border-b border-white/5 gap-8">
        {[
          { id: "summary", label: "AI Summary", icon: BookOpen },
          { id: "quiz", label: "Practice Quiz", icon: Brain },
          { id: "raw", label: "Extracted Text", icon: FileText },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 py-4 px-2 relative transition-all",
              activeTab === tab.id ? "text-primary-500" : "text-white/40 hover:text-white/60"
            )}
          >
            <tab.icon className="w-4 h-4" />
            <span className="font-bold text-sm">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div 
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"
              />
            )}
          </button>
        ))}
      </div>

      {/* 탭 콘텐츠 영역 */}
      <main className="mt-8">
        <AnimatePresence mode="wait">
          {activeTab === "summary" && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <SummarySection note={note} />
            </motion.div>
          )}

          {activeTab === "quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <QuizSection />
            </motion.div>
          )}

          {activeTab === "raw" && (
            <motion.div
              key="raw"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="glass p-8 rounded-3xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white/60" />
                </div>
                <h3 className="text-xl font-bold text-white">Extracted Raw Text</h3>
              </div>
              <div className="bg-black/20 p-6 rounded-2xl border border-white/5 font-mono text-sm text-white/50 leading-relaxed whitespace-pre-wrap">
                {/* 실제 OCR 결과를 보여주는 영역 시뮬레이션 */}
                {`LECTURE NOTES: ${note.title}\n\n[Context Data]\nThe concepts presented here are fundamental to the course requirements for the current semester. It is crucial to understand the relationship between variable A and variable B as they define the underlying structure of the system being studied.\n\nKey observations include the rapid transition during the initial phase and the stabilization that occurs after the threshold is met. This pattern is consistent across multiple experiments conducted in this field.\n\n[References]\n- Academic Journal of Sciences (2023)\n- Textbook Chapter 4: System Dynamics\n\n[Important for Exams]\nMake sure to memorize the formula for calculating net efficiency as it appears in over 40% of past paper questions.`}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
