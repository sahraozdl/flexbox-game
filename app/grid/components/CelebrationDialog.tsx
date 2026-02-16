"use client";
import React from "react";
import Link from "next/link";

interface CelebrationDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CelebrationDialog({ isOpen, onClose }: CelebrationDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-gradient-to-br from-emerald-900 via-slate-900 to-indigo-900 rounded-2xl shadow-2xl border-2 border-emerald-500/50 p-8 max-w-md w-full mx-4 animate-scale-in">
        {/* Celebration Header */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-4 animate-bounce">🎉</div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 mb-2">
            Tebrikler!
          </h2>
          <p className="text-lg text-slate-300">
            CSS Grid eğitimini başarıyla tamamladın!
          </p>
          <div className="text-4xl mt-3">🏆</div>
        </div>

        {/* Menu Options */}
        <div className="space-y-3 mb-6">
          <Link
            href="/"
            className="block w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-lg shadow-lg transition-all transform hover:scale-105 text-center"
          >
            Ana Menüye Dön
          </Link>
          <Link
            href="/flex"
            className="block w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-lg shadow-lg transition-all transform hover:scale-105 text-center"
          >
            Flexbox Görevlerini Dene
          </Link>
          <button
            onClick={() => {
              if (typeof window !== "undefined") {
                localStorage.setItem("grid-game-current-task", "0");
                window.location.reload();
              }
            }}
            className="w-full px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
          >
            Grid Görevlerini Tekrar Et
          </button>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full px-4 py-2 text-slate-400 hover:text-slate-200 text-sm font-semibold transition-colors"
        >
          Kapat
        </button>
      </div>
    </div>
  );
}

