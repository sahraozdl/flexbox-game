"use client";
import React from "react";
import { GridState, Task } from "../data";
import Link from "next/link";

interface SidebarProps {
  state: GridState;
  updateState: (key: string, value: string) => void;
  currentTaskData: Task;
  taskIndex: number;
  totalTasks: number;
  showGridLines: boolean;
  toggleGridLines: () => void;
}

export default function Sidebar({
  state,
  updateState,
  currentTaskData,
  taskIndex,
  totalTasks,
  showGridLines,
  toggleGridLines,
}: SidebarProps) {
  
  const selectClass = "w-full p-2 bg-slate-800 border border-slate-600 text-slate-200 rounded text-md focus:ring-2 focus:ring-blue-500 outline-none";
  const labelClass = "text-md font-bold text-slate-400 block mb-1";
  const descClass = "text-[14px] text-slate-400 mt-1";

  return (
    <div className="lg:col-span-3 bg-slate-900 p-5 rounded-xl border border-slate-700 h-fit lg:sticky lg:top-4 shadow-xl z-20 flex flex-col gap-6">
      
      {/* Üst Menü */}
      <div className="flex justify-between items-center">
        <Link href="/" className="text-slate-400 text-md font-bold hover:text-blue-400 transition-colors uppercase tracking-wider">
          ← Menü
        </Link>
        <button
          onClick={toggleGridLines}
          className={`text-[14px] px-2 py-1 rounded border transition-colors font-bold ${
            showGridLines ? "bg-blue-900/30 border-blue-500 text-blue-400" : "bg-slate-800 border-slate-600 text-slate-500"
          }`}
        >
          {showGridLines ? "Rehberi Gizle" : "Rehberi Aç"}
        </button>
      </div>

      {/* İlerleme */}
      <div>
        <h2 className="text-xl font-bold text-slate-100">Grid Ayarları</h2>
        <div className="flex items-center gap-2 mt-2">
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div
              className="h-full bg-blue-500 transition-all duration-500"
              style={{ width: `${((taskIndex + 1) / totalTasks) * 100}%` }}
            ></div>
          </div>
          <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
            {taskIndex + 1} / {totalTasks}
          </span>
        </div>
      </div>

      {/* --- CONTAINER AYARLARI --- */}
      {currentTaskData.allowedControls.includes("container") && (
        <div className="space-y-4 border-b border-slate-700 pb-4 animate-fade-in">
          <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Container (Kapsayıcı)</h3>
          
          <div>
            <label className={labelClass}>grid-template-columns</label>
            <select
              className={selectClass}
              value={state.gridCols}
              onChange={(e) => updateState("gridCols", e.target.value)}
            >
              <option value="1fr">1fr (Tek Sütun)</option>
              <option value="1fr 1fr">1fr 1fr (2 Eşit Sütun)</option>
              <option value="200px 1fr">200px 1fr (Sabit Sidebar)</option>
              <option value="1fr 3fr">1fr 3fr (1&apos;e 3 Oran)</option>
              <option value="1fr 1fr 1fr">1fr 1fr 1fr (3 Eşit Sütun)</option>
              <option value="repeat(4, 1fr)">repeat(4, 1fr) (4 Sütun)</option>
              <option value="repeat(auto-fill, minmax(200px, 1fr))">minmax(200px, 1fr) (Responsive)</option>
            </select>
            <p className={descClass}>Sütunların sayısını ve genişliğini belirler.</p>
          </div>

          <div>
            <label className={labelClass}>gap: {state.gap}</label>
            <input
              type="range"
              min="0"
              max="50"
              className="w-full accent-blue-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              value={parseInt(state.gap)}
              onChange={(e) => updateState("gap", `${e.target.value}px`)}
            />
            <p className={descClass}>Kutular arasındaki boşluğu ayarlar.</p>
          </div>
        </div>
      )}

      {/* --- NESTED GRID AYARLARI (Task 15-16) --- */}
      {currentTaskData.allowedControls.includes("innerLayout") && (
        <div className="space-y-4 border-b border-slate-700 pb-4 animate-slide-in">
          <div className="bg-amber-900/20 p-3 rounded border border-amber-500/30">
            <h3 className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-2">Kart İçi Düzen</h3>
            
            <div className="flex flex-col gap-3">
              <div>
                <label className={labelClass}>Kart Sütunları (Inner Columns)</label>
                <select 
                    className={selectClass}
                    value={state.innerGridCols}
                    onChange={(e) => updateState("innerGridCols", e.target.value)}
                >
                    <option value="1fr">1fr (Alt Alta)</option>
                    <option value="1fr 3fr">1fr 3fr (Sol İkon, Sağ Metin)</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Metin Satırları (Inner Rows)</label>
                <select 
                    className={selectClass}
                    value={state.innerTextRows}
                    onChange={(e) => updateState("innerTextRows", e.target.value)}
                >
                    <option value="1fr">auto (Otomatik)</option>
                    <option value="1fr 2fr">1fr 2fr (Başlık az, Açıklama çok)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- BOX 1 --- */}
      {currentTaskData.allowedControls.includes("box1") && (
        <div className="space-y-2 border-b border-slate-700 pb-4 animate-slide-in">
           <h3 className="text-[10px] font-black text-pink-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-pink-500"></span> 1. Öğe
           </h3>
           <div className="grid grid-cols-2 gap-2">
            <div>
                <label className={labelClass}>Column</label>
                <select className={selectClass} value={state.box1Col} onChange={(e) => updateState("box1Col", e.target.value)}>
                    <option value="auto">auto</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                </select>
            </div>
            <div>
                <label className={labelClass}>Row</label>
                <select className={selectClass} value={state.box1Row} onChange={(e) => updateState("box1Row", e.target.value)}>
                    <option value="auto">auto</option>
                    <option value="1">1</option>
                    <option value="span 2">span 2</option>
                </select>
            </div>
            <div className="col-span-2">
                <label className={labelClass}>Column Span (Yayılma)</label>
                <select className={selectClass} value={state.box1Span} onChange={(e) => updateState("box1Span", e.target.value)}>
                    <option value="auto">auto</option>
                    <option value="span 2">span 2 (2 birim)</option>
                    <option value="1 / -1">1 / -1 (Tam Satır)</option>
                </select>
            </div>
           </div>
        </div>
      )}

      {/* --- BOX 2 --- */}
      {currentTaskData.allowedControls.includes("box2") && (
        <div className="space-y-2 border-b border-slate-700 pb-4 animate-slide-in">
           <h3 className="text-[10px] font-black text-orange-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span> 2. Öğe
           </h3>
           <div className="grid grid-cols-2 gap-2">
             <div>
                <label className={labelClass}>Column Start</label>
                <select className={selectClass} value={state.box2Col} onChange={(e) => updateState("box2Col", e.target.value)}>
                    <option value="auto">auto</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                </select>
             </div>
             <div>
                <label className={labelClass}>Row Start</label>
                <select className={selectClass} value={state.box2Row} onChange={(e) => updateState("box2Row", e.target.value)}>
                    <option value="auto">auto</option>
                    <option value="1">1</option>
                    <option value="span 2">span 2</option>
                </select>
             </div>
           </div>
        </div>
      )}

      {/* --- BOX 3 --- */}
      {currentTaskData.allowedControls.includes("box3") && (
        <div className="space-y-2 animate-slide-in">
           <h3 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> 3. Öğe
           </h3>
           <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass}>Col Start</label>
              <select className={selectClass} value={state.box3Col} onChange={(e) => updateState("box3Col", e.target.value)}>
                <option value="auto">auto</option>
                <option value="1">1</option>
                <option value="span 2">span 2 (Hata payı)</option>
                <option value="1 / -1">1 / -1</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Row Start</label>
              <select className={selectClass} value={state.box3Row} onChange={(e) => updateState("box3Row", e.target.value)}>
                <option value="auto">auto</option>
                <option value="1">1</option>
              </select>
            </div>
           </div>
        </div>
      )}
    </div>
  );
}