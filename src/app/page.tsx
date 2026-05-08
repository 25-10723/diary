"use client";

import React from "react";
import { motion } from "framer-motion";
import { stats, chartData, recentNotes } from "@/lib/mockData";
import StatsCard from "@/components/dashboard/StatsCard";
import StudyChart from "@/components/dashboard/StudyChart";
import RecentNoteCard from "@/components/dashboard/RecentNoteCard";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* 환영 헤더 영역 */}
      <header className="flex justify-between items-end">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary-500 animate-pulse" />
            <span className="text-sm font-bold text-primary-500 tracking-widest uppercase">Welcome Back</span>
          </div>
          <h2 className="text-4xl font-black text-white leading-tight">
            Hello, <span className="text-gradient">Student!</span><br />
            Ready to boost your study?
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link href="/upload">
            <button className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-medium flex items-center gap-3 transition-all group">
              <span>Quick Upload</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </motion.div>
      </header>

      {/* 통계 카드 그리드 */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={stat.label} {...stat} index={index} />
        ))}
      </section>

      {/* 메인 콘텐츠 영역 (차트 & 최근 리스트) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 주간 학습 추이 차트 (2칸 차지) */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-bold text-white">Learning Progress</h3>
          </div>
          <StudyChart data={chartData} />
        </section>

        {/* 최근 노트 목록 (1칸 차지) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-bold text-white">Recent Notes</h3>
            <Link href="/notes" className="text-xs text-primary-500 hover:underline">View all</Link>
          </div>
          <div className="space-y-4">
            {recentNotes.map((note, index) => (
              <RecentNoteCard key={note.id} note={note} index={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
