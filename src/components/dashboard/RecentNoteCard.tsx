"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Tag, ChevronRight } from "lucide-react";
import Link from "next/link";

interface RecentNoteCardProps {
  note: {
    id: string;
    title: string;
    subject: string;
    date: string;
    summary: string;
    keywords: string[];
  };
  index: number;
}

export default function RecentNoteCard({ note, index }: RecentNoteCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
      className="group"
    >
      <Link href={`/notes/${note.id}`}>
        <div className="glass p-5 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-all duration-300 relative overflow-hidden">
          {/* 카드 상단 정보 */}
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="inline-block px-2 py-1 rounded-md bg-primary-500/10 text-primary-500 text-[10px] font-bold uppercase tracking-wider mb-2">
                {note.subject}
              </span>
              <h4 className="text-white font-bold group-hover:text-primary-400 transition-colors">
                {note.title}
              </h4>
            </div>
            <div className="flex items-center text-white/30 text-xs gap-1">
              <Calendar className="w-3 h-3" />
              {note.date}
            </div>
          </div>

          {/* 요약 미리보기 */}
          <p className="text-white/50 text-sm line-clamp-2 mb-4 leading-relaxed">
            {note.summary}
          </p>

          {/* 키워드 태그 */}
          <div className="flex flex-wrap gap-2 mb-1">
            {note.keywords.map((keyword) => (
              <div 
                key={keyword}
                className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/5 text-white/40 text-[10px]"
              >
                <Tag className="w-2 h-2" />
                {keyword}
              </div>
            ))}
          </div>

          {/* 이동 화살표 아이콘 */}
          <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
            <ChevronRight className="w-5 h-5 text-primary-500" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
