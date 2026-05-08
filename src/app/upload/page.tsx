"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import FileUploader from "@/components/upload/FileUploader";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowLeft, Lightbulb } from "lucide-react";
import Link from "next/link";

export default function UploadPage() {
  const router = useRouter();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleUploadComplete = (files: File[]) => {
    // 실제로는 여기서 서버로 파일을 전송합니다.
    // 여기서는 시뮬레이션을 위해 업로드 완료 후 성공 메시지를 보여주고 결과 페이지로 이동합니다.
    setIsSuccess(true);
    setTimeout(() => {
      // 첫 번째 mock 데이터 아이디인 1번으로 이동 시뮬레이션
      router.push("/notes/1");
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-10">
      {/* 상단 네비게이션 및 헤더 */}
      <header className="space-y-6">
        <Link href="/">
          <button className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Dashboard</span>
          </button>
        </Link>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary-500">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">New Analysis</span>
          </div>
          <h1 className="text-4xl font-black text-white">Upload Your Notes</h1>
          <p className="text-white/40 max-w-xl">
            Upload your lecture notes, PDFs, or handwritten images. Our AI will analyze them to create core summaries and practice quizzes.
          </p>
        </div>
      </header>

      {/* 메인 업로드 영역 */}
      <section>
        {!isSuccess ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <FileUploader onUploadComplete={handleUploadComplete} />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-16 rounded-3xl text-center space-y-6 flex flex-col items-center justify-center"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-2">
              <Sparkles className="w-10 h-10 text-emerald-500 animate-pulse" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white">Analysis Complete!</h2>
              <p className="text-white/40">Redirecting you to your study materials...</p>
            </div>
          </motion.div>
        )}
      </section>

      {/* 팁 영역 */}
      {!isSuccess && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="glass p-6 rounded-2xl flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm mb-1">OCR Tip</h4>
              <p className="text-xs text-white/40 leading-relaxed">
                Clearer handwriting leads to better text extraction and summaries. Try to avoid shadows when taking photos.
              </p>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm mb-1">AI Logic</h4>
              <p className="text-xs text-white/40 leading-relaxed">
                Large PDFs might take a few seconds more as our AI processes every page to find core concepts and exam points.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
