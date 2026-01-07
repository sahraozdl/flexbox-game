"use client";
import React, { RefObject, useRef } from "react";
import { GridState, Task } from "../data";
import { useGridOverlay } from "@/src/hooks/useGridOverlay"; 

interface GameAreaProps {
  state: GridState;
  currentTaskData: Task;
  taskIndex: number;
  handleNextTask: () => void;
  isTaskComplete: boolean;
  showGridLines: boolean;
  infoMessage: string | null;
  totalTasks: number;
}

export default function GameArea({
  state,
  currentTaskData,
  taskIndex,
  handleNextTask,
  isTaskComplete,
  showGridLines,
  infoMessage,
  totalTasks
}: GameAreaProps) {
  
  const gridContainerRef = useRef<HTMLDivElement>(null);
  // Yeni hook yapısını kullanıyoruz
  const { cols, rows, colGap, rowGap } = useGridOverlay(gridContainerRef as RefObject<HTMLElement>, [state.gridCols, state.gridRows, state.gap]);

  const isNestedTask = taskIndex === 14 || taskIndex === 15; 
  const labels = currentTaskData.boxLabels || ["1", "2", "3"];

  // DevTools Deseni (Taralı Alan)
  const hatchedPattern = `repeating-linear-gradient(45deg, rgba(147, 51, 234, 0.1), rgba(147, 51, 234, 0.1) 10px, rgba(147, 51, 234, 0.2) 10px, rgba(147, 51, 234, 0.2) 20px)`;

  return (
    <div className="lg:col-span-6 flex flex-col gap-6 order-1 lg:order-2">
      
      {/* --- GÖREV KARTI --- */}
      <div className={`p-6 rounded-xl border-l-4 shadow-lg transition-all duration-300 ${
        isTaskComplete ? "bg-emerald-900/20 border-emerald-500" : "bg-slate-800 border-indigo-500"
      }`}>
        {/* ... (Görev kartı içeriği aynı kalacak) ... */}
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              {currentTaskData.text}
              {isTaskComplete && <span className="text-[10px] uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">TAMAMLANDI</span>}
            </h3>
            <p className="text-slate-300 mt-2 text-sm">{currentTaskData.desc}</p>
          </div>
          {isTaskComplete && (
            <button onClick={handleNextTask} className="shrink-0 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-lg shadow-lg animate-bounce">
              {taskIndex < totalTasks - 1 ? "Sonraki →" : "Bitir 🎉"}
            </button>
          )}
        </div>
      </div>

      {/* Info Message */}
      {infoMessage && (
        <div className="bg-amber-900/40 border border-amber-600/50 text-amber-200 p-3 rounded-lg text-sm flex items-start gap-3 shadow-sm">
          <span>🎓</span><p>{infoMessage}</p>
        </div>
      )}

      {/* --- OYUN ALANI --- */}
      <div className="relative pt-8 group">
        
        <div className="absolute top-2 left-10 bg-indigo-600 text-white text-[10px] font-mono px-3 py-1 rounded-t-md z-20 shadow-sm flex items-center gap-2">
          <span>.container</span>
          <span className="opacity-70">{`{ display: grid; }`}</span>
        </div>

        {/* WRAPPER: Sayıların düzgün durması için dış padding */}
        <div className="bg-slate-950 rounded-xl p-12 overflow-visible relative border border-slate-800 shadow-2xl">
          
          {/* ANA CONTAINER */}
          <div 
            ref={gridContainerRef}
            className="border-2 border-dashed border-slate-700/50 rounded-lg relative min-h-[500px] bg-slate-900 transition-colors duration-500"
            style={{ 
               display: "grid",
               gridTemplateColumns: state.gridCols,
               gridTemplateRows: state.gridRows,
               gap: state.gap
            }}
          >
            
            {/* ============================================================ */}
            {/* GELİŞMİŞ GRID OVERLAY (DEVTOOLS TARZI)                       */}
            {/* ============================================================ */}
            {showGridLines && (
              <div className="absolute inset-0 pointer-events-none z-50">
                
                {/* --- SÜTUNLAR (Vertical) --- */}
                {cols.map((col, i) => (
                  <React.Fragment key={`col-overlay-${i}`}>
                    
                    {/* 1. SOL ÇİZGİ VE NUMARA */}
                    <div className="absolute top-0 bottom-0 border-l border-dashed border-purple-500/50" style={{ left: col.start }}>
                       {/* Numara Hapı (Pill) - Üstte */}
                       <div className="absolute -top-10 left-0 -translate-x-1/2 flex flex-col items-center">
                          <span className="bg-purple-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
                            {i + 1}
                          </span>
                          <div className="w-px h-4 bg-purple-500/50"></div> {/* Numaradan çizgiye uzanan ip */}
                       </div>
                       
                       {/* Numara Hapı (Pill) - Altta (Negatif) */}
                       <div className="absolute -bottom-10 left-0 -translate-x-1/2 flex flex-col-reverse items-center">
                          <span className="bg-purple-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
                             {-(cols.length - i + 1)} {/* +1 ekledim çünkü toplam çizgi sayısı track'ten 1 fazladır */}
                          </span>
                          <div className="w-px h-4 bg-purple-500/50"></div>
                       </div>
                    </div>

                    {/* 2. GAP (BOŞLUK) TARAMASI */}
                    {/* Eğer bu son sütun değilse ve bir gap varsa, arayı tara */}
                    {i < cols.length - 1 && colGap > 0 && (
                      <div 
                        className="absolute top-0 bottom-0 border-x border-purple-500/20"
                        style={{
                          left: col.end, // Sütun bitişi
                          width: colGap, // Gap genişliği
                          backgroundImage: hatchedPattern // Taralı alan
                        }}
                      >
                         {/* Gap Boyut Etiket (Opsiyonel: Gap üzerine px yazar) */}
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[9px] text-purple-400 opacity-60 font-mono rotate-90">
                           {colGap}px
                         </div>
                      </div>
                    )}

                    {/* 3. SON SÜTUN BİTİŞ ÇİZGİSİ */}
                    {i === cols.length - 1 && (
                      <div className="absolute top-0 bottom-0 border-l border-dashed border-purple-500/50" style={{ left: col.end }}>
                        {/* Son Numara - Üst */}
                        <div className="absolute -top-10 left-0 -translate-x-1/2 flex flex-col items-center">
                          <span className="bg-purple-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
                            {i + 2}
                          </span>
                          <div className="w-px h-4 bg-purple-500/50"></div>
                        </div>
                        {/* Son Numara - Alt */}
                         <div className="absolute -bottom-10 left-0 -translate-x-1/2 flex flex-col-reverse items-center">
                          <span className="bg-purple-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
                            -1
                          </span>
                          <div className="w-px h-4 bg-purple-500/50"></div>
                       </div>
                      </div>
                    )}

                  </React.Fragment>
                ))}


                {/* --- SATIRLAR (Horizontal) --- */}
                {rows.map((row, i) => {
                  // Grid Çizgi Sayısı Hesaplama
                  // i=0 (İlk Satır) -> Çizgi 1
                  // Toplam Satır Sayısı = rows.length
                  // Negatif Başlangıç Değeri = -(rows.length + 1)
                  
                  // Örnek: 2 Satır varsa -> Negatifler: -3, -2, -1
                  // i=0 için: -(2 - 0 + 1) = -3 (Doğru)
                  // i=1 için: -(2 - 1 + 1) = -2 (Doğru)
                  const negativeNum = -(rows.length - i + 1);

                  return (
                    <React.Fragment key={`row-overlay-${i}`}>
                      
                      {/* 1. ÜST ÇİZGİ VE NUMARALAR */}
                      <div className="absolute left-0 right-0 border-t border-dashed border-purple-500/50" style={{ top: row.start }}>
                        
                        {/* SOL Numara (Pozitif: 1, 2, 3...) */}
                        <div className="absolute -left-10 top-0 -translate-y-1/2 flex items-center justify-end w-8">
                            <span className="bg-purple-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
                              {i + 1}
                            </span>
                            <div className="h-px w-2 bg-purple-500/50"></div>
                        </div>

                        {/* SAĞ Numara (Negatif) */}
                        <div className="absolute -right-10 top-0 -translate-y-1/2 flex items-center justify-start w-8">
                            <div className="h-px w-2 bg-purple-500/50"></div>
                            <span className="bg-purple-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
                              {negativeNum}
                            </span>
                        </div>
                      </div>

                      {/* 2. GAP (BOŞLUK) TARAMASI */}
                      {i < rows.length - 1 && rowGap > 0 && (
                        <div 
                          className="absolute left-0 right-0 border-y border-purple-500/20"
                          style={{
                            top: row.end,
                            height: rowGap,
                            backgroundImage: hatchedPattern
                          }}
                        />
                      )}

                      {/* 3. SON SATIR BİTİŞ ÇİZGİSİ */}
                      {i === rows.length - 1 && (
                        <div className="absolute left-0 right-0 border-t border-dashed border-purple-500/50" style={{ top: row.end }}>
                          
                          {/* SOL Numara (Son Pozitif) */}
                          <div className="absolute -left-10 top-0 -translate-y-1/2 flex items-center justify-end w-8">
                            <span className="bg-purple-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
                              {i + 2}
                            </span>
                            <div className="h-px w-2 bg-purple-500/50"></div>
                          </div>

                          {/* SAĞ Numara (Her zaman -1) */}
                          <div className="absolute -right-10 top-0 -translate-y-1/2 flex items-center justify-start w-8">
                            <div className="h-px w-2 bg-purple-500/50"></div>
                            <span className="bg-purple-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
                              -1
                            </span>
                          </div>
                        </div>
                      )}

                    </React.Fragment>
                  );
                })}

              </div>
            )}

            {/* ... KUTU İÇERİKLERİ BURADA (AYNI) ... */}
            {/* TASK 15-16 Nested Grid vs. */}
             {isNestedTask ? (
                 [1, 2, 3, 4].map((num) => (
                     <div key={num} className="border border-slate-600 rounded-lg p-3 bg-slate-800 shadow-md group relative overflow-hidden"
                          style={{ display: 'grid', gridTemplateColumns: state.innerGridCols, gap: '10px' }}>
                         {showGridLines && <div className="absolute top-0 right-0 bg-amber-500/20 text-amber-300 text-[9px] px-1">nested grid</div>}
                         <div className="bg-blue-900/30 text-blue-400 rounded flex items-center justify-center text-2xl h-full border border-blue-500/20">★</div>
                         <div style={{ display: 'grid', gridTemplateRows: state.innerTextRows, gap: '4px', height: '100px' }}>
                             <div className="bg-slate-700 rounded flex items-center px-3 text-sm font-bold text-slate-200">{labels[0]} {num}</div>
                             <div className="bg-slate-700/50 rounded p-2 text-[10px] text-slate-400">Detaylı açıklama.</div>
                         </div>
                    </div>
                 ))
              ) : (
                 <>
                     {/* KUTU 1 */}
                     <div className={`flex flex-col items-center justify-center font-bold text-xl rounded shadow-lg border-2 border-white/10 relative min-h-[100px] text-center p-2 z-20 transition-all duration-500 ${(taskIndex === 12) ? 'bg-sky-600 aspect-square rounded-full self-center justify-self-center w-3/4 h-3/4' : 'bg-pink-600 text-white'}`} style={{ gridColumn: state.box1Span, gridColumnStart: state.box1Col !== 'auto' ? state.box1Col : 'auto', gridRow: state.box1Row !== 'auto' ? state.box1Row : 'auto' }}>
                         {taskIndex === 12 ? <span className="text-4xl">👤</span> : '1'}
                         <span className="text-[10px] font-normal opacity-70 mt-1 block">{labels[0]}</span>
                     </div>
                     {/* KUTU 2 */}
                     <div className={`flex flex-col items-center justify-center font-bold text-xl rounded shadow-lg border-2 border-white/10 min-h-[100px] text-center p-2 z-20 transition-all duration-500 ${(taskIndex === 12) ? 'bg-slate-700 text-slate-200 items-start pl-6' : 'bg-orange-600 text-white'}`} style={{ gridColumnStart: state.box2Col === 'auto' ? 'auto' : state.box2Col, gridRowStart: state.box2Row === 'auto' ? 'auto' : state.box2Row }}>
                          {taskIndex === 12 ? 'İsim Soyisim' : '2'}
                         <span className="text-[10px] font-normal opacity-70 mt-1 block">{labels[1]}</span>
                     </div>
                     {/* KUTU 3 */}
                     <div className={`flex flex-col items-center justify-center font-bold text-xl rounded shadow-lg border-2 border-white/10 min-h-[100px] text-center p-2 z-20 transition-all duration-500 ${(taskIndex === 12) ? 'bg-slate-800 text-slate-400 items-start pl-6 text-sm' : 'bg-emerald-600 text-white'}`} style={{ gridColumn: state.box3Col === '1 / -1' ? '1 / -1' : 'auto', gridColumnStart: state.box3Col !== '1 / -1' && state.box3Col !== 'auto' ? state.box3Col : 'auto', gridRowStart: state.box3Row === 'auto' ? 'auto' : state.box3Row }}>
                          {taskIndex === 12 ? 'Yazılım Mühendisi' : '3'}
                         <span className="text-[10px] font-normal opacity-70 mt-1 block">{labels[2]}</span>
                     </div>
                     {/* Doldurma Kutuları */}
                     {[4, 5, 6].map((num) => (
                         <div key={num} className="bg-slate-800 text-slate-600 flex items-center justify-center font-bold text-2xl rounded border border-slate-700 min-h-[100px] z-10">{num}</div>
                     ))}
                 </>
              )}
            
          </div>
        </div>
      </div>
    </div>
  );
}