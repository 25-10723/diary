"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { recentNotes } from "@/lib/mockData";
import RecentNoteCard from "@/components/dashboard/RecentNoteCard";
import { Search, Filter, SlidersHorizontal, Plus } from "lucide-react";
import Link from "next/link";

export default function MyNotesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNotes = recentNotes.filter(note => 
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto py-10 space-y-10">
      {/* 헤더 영역 */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-white">My Notes</h1>
          <p className="text-white/40">Manage and review all your analyzed study materials.</p>
        </div>
        
        <Link href="/upload">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-6 py-3 bg-primary-500 rounded-2xl text-white font-bold shadow-lg shadow-primary-500/20"
          >
            <Plus className="w-5 h-5" />
            <span>Upload New</span>
          </motion.button>
        </Link>
      </header>

      {/* 검색 및 필터 바 */}
      <section className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-primary-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search by title or subject..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
          />
        </div>
        <div className="flex gap-4">
          <button className="h-14 px-6 glass rounded-2xl flex items-center gap-3 text-white/60 hover:text-white transition-all">
            <Filter className="w-5 h-5" />
            <span className="font-medium">Subject</span>
          </button>
          <button className="h-14 px-6 glass rounded-2xl flex items-center gap-3 text-white/60 hover:text-white transition-all">
            <SlidersHorizontal className="w-5 h-5" />
            <span className="font-medium">Sort</span>
          </button>
        </div>
      </section>

      {/* 노트 그리드 리스트 */}
      <section>
        {filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNotes.map((note, index) => (
              <RecentNoteCard key={note.id} note={note} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass rounded-3xl space-y-4">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-8 h-8 text-white/20" />
            </div>
            <div className="space-y-1">
              <p className="text-white font-bold">No notes found</p>
              <p className="text-white/40 text-sm">Try searching with a different keyword.</p>
            </div>
          </div>
        )}
      </section>

      {/* 과목별 통계 간단 보기 */}
      <section className="pt-10 border-t border-white/5">
        <h3 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-6 px-1">Study Distribution</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {["Math", "Chemistry", "History", "Physics", "English", "Biology"].map((subject, i) => (
            <div key={subject} className="glass p-4 rounded-2xl text-center hover:border-primary-500/30 transition-all cursor-default group">
              <p className="text-white font-bold group-hover:text-primary-500 transition-colors">{subject}</p>
              <p className="text-[10px] text-white/40 mt-1">{Math.floor(Math.random() * 10) + 1} Notes</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
