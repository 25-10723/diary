"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Settings, 
  PlusCircle,
  BrainCircuit
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 사이드바 메뉴 아이템 정의
 */
const menuItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "My Notes", href: "/notes", icon: FileText },
  { name: "AI Chat", href: "/chat", icon: MessageSquare },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-dark border-r border-white/5 z-50 flex flex-col p-4">
      {/* 로고 영역 */}
      <div className="flex items-center gap-3 px-2 mb-10 mt-2">
        <div className="p-2 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl shadow-lg shadow-primary-500/20">
          <BrainCircuit className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-gradient">NoteMind</h1>
      </div>

      {/* 새 노트 업로드 버튼 */}
      <Link href="/upload">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mb-8 flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl text-white font-medium shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 transition-all"
        >
          <PlusCircle className="w-5 h-5" />
          <span>New Note</span>
        </motion.button>
      </Link>

      {/* 내비게이션 메뉴 */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                className={cn(
                  "flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-200 group relative",
                  isActive 
                    ? "bg-white/10 text-white font-medium" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-primary-500" : "text-white/40 group-hover:text-white/80"
                )} />
                <span>{item.name}</span>
                
                {isActive && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="absolute left-0 w-1 h-6 bg-primary-500 rounded-full"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* 하단 유저 프로필 (Mock) */}
      <div className="mt-auto p-4 border-t border-white/5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-bold text-primary-500">
          S
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">Student User</p>
          <p className="text-xs text-white/40 truncate">Premium Plan</p>
        </div>
      </div>
    </aside>
  );
}
