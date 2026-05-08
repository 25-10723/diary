"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Settings, 
  Moon, 
  Sun, 
  Bell, 
  User, 
  Shield, 
  Zap,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [aiStyle, setAiStyle] = useState("concise");
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-10">
      {/* 헤더 영역 */}
      <header className="space-y-2">
        <div className="flex items-center gap-3 text-primary-500">
          <Settings className="w-6 h-6" />
          <span className="text-xs font-bold uppercase tracking-[0.2em]">Preferences</span>
        </div>
        <h1 className="text-4xl font-black text-white">Settings</h1>
        <p className="text-white/40">Manage your account settings and customize your AI study experience.</p>
      </header>

      {/* 설정 그룹 1: Appearance & UI */}
      <section className="space-y-6">
        <h3 className="text-sm font-bold text-white/40 uppercase tracking-widest px-1">Appearance</h3>
        <div className="glass p-6 rounded-3xl space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                <Moon className="w-6 h-6 text-white/60" />
              </div>
              <div>
                <p className="text-white font-bold">Dark Mode</p>
                <p className="text-xs text-white/40">Reduce eye strain during late night study sessions.</p>
              </div>
            </div>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={cn(
                "w-14 h-8 rounded-full p-1 transition-all duration-300",
                darkMode ? "bg-primary-500" : "bg-white/10"
              )}
            >
              <div className={cn(
                "w-6 h-6 rounded-full bg-white shadow-lg transition-transform duration-300",
                darkMode ? "translate-x-6" : "translate-x-0"
              )} />
            </button>
          </div>
        </div>
      </section>

      {/* 설정 그룹 2: AI Settings */}
      <section className="space-y-6">
        <h3 className="text-sm font-bold text-white/40 uppercase tracking-widest px-1">AI Response Style</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: "concise", label: "Concise", desc: "Bullet points and core keywords only.", icon: Zap },
            { id: "balanced", label: "Balanced", desc: "Good mix of summary and details.", icon: Sparkles },
            { id: "detailed", label: "Detailed", desc: "In-depth explanations of every concept.", icon: Shield },
          ].map((style) => (
            <motion.div
              key={style.id}
              whileHover={{ y: -4 }}
              onClick={() => setAiStyle(style.id)}
              className={cn(
                "glass p-6 rounded-3xl cursor-pointer border-2 transition-all",
                aiStyle === style.id ? "border-primary-500 bg-primary-500/5" : "border-transparent hover:border-white/10"
              )}
            >
              <style.icon className={cn(
                "w-8 h-8 mb-4",
                aiStyle === style.id ? "text-primary-500" : "text-white/20"
              )} />
              <h4 className="text-white font-bold mb-2">{style.label}</h4>
              <p className="text-xs text-white/40 leading-relaxed">{style.desc}</p>
              {aiStyle === style.id && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="mt-4 flex items-center gap-2 text-primary-500 text-[10px] font-bold"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  SELECTED
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* 설정 그룹 3: Account & System */}
      <section className="space-y-6">
        <h3 className="text-sm font-bold text-white/40 uppercase tracking-widest px-1">System</h3>
        <div className="glass p-8 rounded-3xl divide-y divide-white/5">
          <div className="flex items-center justify-between pb-6">
            <div className="flex items-center gap-4">
              <Bell className="w-5 h-5 text-white/40" />
              <span className="text-white font-medium">Push Notifications</span>
            </div>
            <button 
              onClick={() => setNotifications(!notifications)}
              className={cn(
                "w-12 h-6 rounded-full p-1 transition-all duration-300",
                notifications ? "bg-primary-500" : "bg-white/10"
              )}
            >
              <div className={cn(
                "w-4 h-4 rounded-full bg-white transition-transform duration-300",
                notifications ? "translate-x-6" : "translate-x-0"
              )} />
            </button>
          </div>
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center gap-4">
              <User className="w-5 h-5 text-white/40" />
              <span className="text-white font-medium">User Account</span>
            </div>
            <span className="text-xs text-white/40">student@notemind.ai</span>
          </div>
          <div className="pt-6">
            <button className="text-sm font-bold text-red-400 hover:text-red-300 transition-colors">
              Sign Out from Device
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
