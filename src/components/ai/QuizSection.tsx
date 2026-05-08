"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, Check, Eye, EyeOff, Trophy, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Quiz {
  id: number;
  type: "multiple" | "short";
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

const mockQuizzes: Quiz[] = [
  {
    id: 1,
    type: "multiple",
    question: "Which of the following best describes the core principle of the theory discussed in the notes?",
    options: ["Linear progression and growth", "Systemic feedback loops", "Random occurrences without cause", "Fixed static structures"],
    answer: "Systemic feedback loops",
    explanation: "As mentioned in Section 2, the theory emphasizes how different components interact through feedback mechanisms.",
    difficulty: "Medium"
  },
  {
    id: 2,
    type: "short",
    question: "What is the primary factor that triggers the chemical reaction explained in the summary?",
    answer: "Thermal Activation Energy",
    explanation: "The notes specify that without reaching the threshold thermal energy, the catalyst remains inactive.",
    difficulty: "Hard"
  },
  {
    id: 3,
    type: "multiple",
    question: "When did the pivotal historical event mentioned in the text take place?",
    options: ["Late 18th Century", "Mid 19th Century", "Early 20th Century", "Post World War II"],
    answer: "Late 18th Century",
    explanation: "The industrial shift described began specifically during the transition to the late 1700s.",
    difficulty: "Easy"
  }
];

export default function QuizSection() {
  const [visibleAnswers, setVisibleAnswers] = useState<number[]>([]);

  const toggleAnswer = (id: number) => {
    if (visibleAnswers.includes(id)) {
      setVisibleAnswers(prev => prev.filter(item => item !== id));
    } else {
      setVisibleAnswers(prev => [...prev, id]);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between px-2 mb-4">
        <div className="flex items-center gap-3">
          <Trophy className="w-6 h-6 text-orange-500" />
          <h3 className="text-xl font-bold text-white">AI Predicted Quizzes</h3>
        </div>
        <div className="text-xs text-white/40">Total 3 Questions</div>
      </div>

      <div className="space-y-6">
        {mockQuizzes.map((quiz, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={quiz.id}
            className="glass p-8 rounded-3xl border border-white/5 relative overflow-hidden"
          >
            {/* 난이도 태그 */}
            <div className="absolute top-6 right-8">
              <span className={cn(
                "text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-tighter",
                quiz.difficulty === "Easy" && "bg-emerald-500/10 text-emerald-500",
                quiz.difficulty === "Medium" && "bg-orange-500/10 text-orange-500",
                quiz.difficulty === "Hard" && "bg-red-500/10 text-red-500"
              )}>
                {quiz.difficulty}
              </span>
            </div>

            <div className="space-y-6">
              {/* 질문 제목 */}
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0 text-primary-500 font-bold text-sm">
                  Q{index + 1}
                </div>
                <h4 className="text-lg font-medium text-white pr-12 leading-snug">
                  {quiz.question}
                </h4>
              </div>

              {/* 객관식 옵션 */}
              {quiz.type === "multiple" && quiz.options && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-12">
                  {quiz.options.map((option, i) => (
                    <div 
                      key={i}
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white/60 text-sm hover:border-primary-500/30 transition-all cursor-pointer flex items-center gap-3"
                    >
                      <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center text-[10px]">
                        {String.fromCharCode(65 + i)}
                      </div>
                      {option}
                    </div>
                  ))}
                </div>
              )}

              {/* 주관식 입력 필드 (Mock) */}
              {quiz.type === "short" && (
                <div className="pl-12">
                  <div className="w-full h-14 bg-white/5 border border-white/10 rounded-xl flex items-center px-4 text-white/30 italic text-sm">
                    Type your answer here...
                  </div>
                </div>
              )}

              {/* 정답 확인 영역 */}
              <div className="pl-12 pt-2">
                <button 
                  onClick={() => toggleAnswer(quiz.id)}
                  className="flex items-center gap-2 text-xs font-bold text-primary-500 hover:text-primary-400 transition-colors uppercase tracking-widest"
                >
                  {visibleAnswers.includes(quiz.id) ? (
                    <><EyeOff className="w-4 h-4" /> Hide Answer</>
                  ) : (
                    <><Eye className="w-4 h-4" /> Show Answer</>
                  )}
                </button>

                <AnimatePresence>
                  {visibleAnswers.includes(quiz.id) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-3">
                        <div className="flex items-center gap-2 text-emerald-500">
                          <Check className="w-4 h-4" />
                          <span className="text-sm font-bold">Answer: {quiz.answer}</span>
                        </div>
                        <div className="flex gap-2 text-white/50 text-xs leading-relaxed">
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          <p>{quiz.explanation}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
