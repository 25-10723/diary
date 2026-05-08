"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  label: string;
  value: string;
  subValue: string;
  color: string;
  index: number;
}

export default function StatsCard({ label, value, subValue, color, index }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass p-6 rounded-2xl relative overflow-hidden group"
    >
      {/* 배경 그라데이션 데코레이션 */}
      <div className={cn(
        "absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-30",
        "bg-gradient-to-br",
        color
      )} />

      <p className="text-white/60 text-sm font-medium mb-1">{label}</p>
      <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
      <p className="text-xs text-white/40">{subValue}</p>
    </motion.div>
  );
}
