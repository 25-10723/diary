"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Bot, Sparkles, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { askGemini } from "@/lib/gemini";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: "1", 
      role: "assistant", 
      content: "안녕하세요! NoteMind AI 학습 도우미입니다. 업로드하신 필기 내용에 대해 무엇이든 물어보세요!" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 메시지가 추가될 때마다 최하단으로 스크롤 이동
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  /**
   * 메시지 전송 및 Gemini API 호출 핸들러
   */
  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      // 실제 Gemini API를 호출하여 답변을 가져옵니다.
      const aiResponse = await askGemini(input);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      // 에러 발생 시 사용자에게 안내 메시지를 표시합니다.
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "죄송합니다. AI 답변을 생성하는 중에 오류가 발생했습니다. .env.local 파일의 API 키 설정을 확인해 주세요."
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] glass rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
      {/* 채팅 헤더 섹션 */}
      <div className="p-5 border-b border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">NoteMind AI</h3>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-white/40 font-medium uppercase tracking-tighter">Gemini Online</span>
            </div>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full bg-primary-500/10 text-primary-500 text-[10px] font-bold">
          LIVE AI ANALYSIS
        </div>
      </div>

      {/* 대화 메시지 목록 영역 */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.map((msg) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id}
            className={cn(
              "flex items-start gap-4 max-w-[85%]",
              msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 shadow-lg",
              msg.role === "user" ? "bg-white/10 text-white/60" : "bg-primary-500 text-white"
            )}>
              {msg.role === "user" ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            </div>
            
            <div className={cn(
              "p-4 rounded-2xl text-sm leading-relaxed",
              msg.role === "user" 
                ? "bg-primary-600 text-white rounded-tr-none shadow-lg shadow-primary-900/20" 
                : "bg-white/5 text-white/80 border border-white/5 rounded-tl-none"
            )}>
              {msg.content}
            </div>
          </motion.div>
        ))}

        {/* AI 타이핑 애니메이션 */}
        {isTyping && (
          <div className="flex items-start gap-4 mr-auto">
            <div className="w-8 h-8 rounded-lg bg-primary-500 text-white flex items-center justify-center animate-pulse">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 rounded-tl-none">
              <Loader2 className="w-4 h-4 text-white/40 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 사용자 입력 섹션 */}
      <div className="p-6 bg-white/5 border-t border-white/5">
        <div className="relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !isTyping && handleSend()}
            placeholder="노트 내용에 대해 질문해 보세요..."
            className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl pl-6 pr-14 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="absolute right-2 top-2 w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white shadow-lg disabled:opacity-50 disabled:grayscale transition-all hover:scale-105"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-center mt-3 text-white/20 uppercase tracking-widest">
          AI-powered study assistance with Google Gemini 1.5 Flash
        </p>
      </div>
    </div>
  );
}
