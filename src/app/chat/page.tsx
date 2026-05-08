"use client";

import React from "react";
import { motion } from "framer-motion";
import ChatInterface from "@/components/ai/ChatInterface";
import { MessageSquare, Sparkles, History } from "lucide-react";

export default function ChatPage() {
  return (
    <div className="max-w-5xl mx-auto py-10 space-y-8">
      {/* 헤더 영역 */}
      <header className="flex justify-between items-end">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2 mb-2 text-primary-500">
            <MessageSquare className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Study Assistant</span>
          </div>
          <h1 className="text-4xl font-black text-white">AI Chat</h1>
          <p className="text-white/40 max-w-xl">
            Ask questions about your uploaded notes. Our AI will help you understand complex concepts and predict what might appear in your next exam.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="hidden md:flex gap-3"
        >
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-white/60 text-sm hover:text-white transition-all">
            <History className="w-4 h-4" />
            <span>Chat History</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-500/10 border border-primary-500/20 text-primary-500 text-sm hover:bg-primary-500/20 transition-all">
            <Sparkles className="w-4 h-4" />
            <span>New Topic</span>
          </button>
        </motion.div>
      </header>

      {/* 채팅 인터페이스 영역 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <ChatInterface />
      </motion.div>

      {/* 하단 퀵 링크 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          "Summarize the key points again",
          "What questions are likely to be on the exam?",
          "Explain the relationship between main concepts"
        ].map((tip, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="p-4 glass rounded-2xl border border-white/5 hover:border-primary-500/30 cursor-pointer transition-all text-xs text-white/40 hover:text-white/80"
          >
            "{tip}"
          </motion.div>
        ))}
      </div>
    </div>
  );
}
