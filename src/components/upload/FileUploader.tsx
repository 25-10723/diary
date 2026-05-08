"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, File, X, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploaderProps {
  onUploadComplete: (files: File[]) => void;
}

export default function FileUploader({ onUploadComplete }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 드래그 핸들러
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  // 파일 선택 핸들러
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (newFiles: File[]) => {
    // PDF 및 이미지 파일만 필터링
    const validFiles = newFiles.filter(file => 
      file.type === "application/pdf" || file.type.startsWith("image/")
    );
    setFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  // 업로드 시뮬레이션
  const handleUpload = () => {
    if (files.length === 0) return;
    
    setUploading(true);
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setUploading(false);
          onUploadComplete(files);
          setProgress(0);
        }, 500);
      }
      setProgress(currentProgress);
    }, 300);
  };

  return (
    <div className="w-full space-y-6">
      {/* 업로드 영역 */}
      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          "relative border-2 border-dashed rounded-3xl p-12 transition-all cursor-pointer flex flex-col items-center justify-center gap-4 group overflow-hidden",
          isDragging 
            ? "border-primary-500 bg-primary-500/5" 
            : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
        )}
      >
        {/* 배경 광원 효과 */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileSelect}
          multiple 
          accept=".pdf,image/*" 
          className="hidden" 
        />
        
        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
          <Upload className="w-8 h-8 text-white/60 group-hover:text-primary-500 transition-colors" />
        </div>
        
        <div className="text-center space-y-1 z-10">
          <p className="text-xl font-bold text-white">Click or drag files here</p>
          <p className="text-sm text-white/40">Support for PDF, PNG, JPG (Max 10MB each)</p>
        </div>
      </motion.div>

      {/* 선택된 파일 목록 */}
      <AnimatePresence>
        {files.length > 0 && !uploading && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            <h4 className="text-sm font-bold text-white/60 px-1 uppercase tracking-wider">Selected Files ({files.length})</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {files.map((file, index) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key={`${file.name}-${index}`}
                  className="glass p-3 rounded-xl flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                      <File className="w-5 h-5 text-primary-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{file.name}</p>
                      <p className="text-[10px] text-white/30 uppercase">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                    className="p-2 hover:bg-white/10 rounded-lg text-white/30 hover:text-red-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleUpload}
              className="w-full mt-6 py-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl text-white font-bold shadow-xl shadow-primary-500/20"
            >
              Start Analysis
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 업로드 및 분석 중 로딩 UI */}
      <AnimatePresence>
        {uploading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-8 rounded-3xl text-center space-y-6"
          >
            <div className="relative w-20 h-20 mx-auto">
              <Loader2 className="w-20 h-20 text-primary-500 animate-spin opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-primary-500">{Math.round(progress)}%</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Analyzing your notes...</h3>
              <p className="text-sm text-white/40">AI is extracting text and generating summaries.</p>
            </div>

            {/* 프로그레스 바 */}
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
