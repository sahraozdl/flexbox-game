"use client";
import React from "react";
import { FlexState, Task } from "../data";
import Link from "next/link";

interface SidebarProps {
  state: FlexState;
  updateState: (key: string, value: string) => void;
  currentTask: Task;
  taskIndex: number;
  totalTasks: number;
}

export default function Sidebar({
  state,
  updateState,
  currentTask,
  taskIndex,
  totalTasks,
}: SidebarProps) {
  const selectClass =
    "w-full p-2.5 bg-slate-800 border border-slate-600 text-slate-200 rounded text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all hover:border-slate-500";
  const labelClass =
    "text-xs font-bold text-slate-400 block mb-1.5 uppercase tracking-wide";
  const descClass = "text-xs text-slate-500 mt-1.5 leading-snug";
  const groupClass =
    "space-y-4 border-b border-slate-700 pb-5 animate-fade-in bg-slate-800/20 p-4 rounded-lg";

  return (
    <div className="lg:col-span-3 bg-slate-900 p-5 rounded-xl border border-slate-700 h-fit lg:sticky lg:top-4 shadow-xl z-20 flex flex-col gap-6 overflow-y-auto max-h-[90vh]">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <Link
          href="/"
          className="text-slate-400 text-sm font-bold hover:text-indigo-400 transition-colors uppercase tracking-wider flex items-center gap-2"
        >
          <span>←</span> Menü
        </Link>
        <span className="text-xs font-mono text-indigo-400 bg-indigo-900/20 px-3 py-1 rounded-full border border-indigo-500/20">
          Level {Math.ceil((taskIndex + 1) / 3)}
        </span>
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between items-end mb-2">
          <h2 className="text-lg font-bold text-slate-100">
            Flex Kontrol Paneli
          </h2>
          <span className="text-xs font-mono text-slate-400">
            {taskIndex + 1} / {totalTasks}
          </span>
        </div>
        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 ease-out"
            style={{ width: `${((taskIndex + 1) / totalTasks) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* --- CONTAINER: DIRECTION --- */}
      {currentTask.allowedControls.includes("container-direction") && (
        <div className={groupClass}>
          <h3 className="text-[11px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Yön
            (Direction)
          </h3>
          <div>
            <label className={labelClass}>flex-direction</label>
            <select
              className={selectClass}
              value={state.flexDirection}
              onChange={(e) => updateState("flexDirection", e.target.value)}
            >
              <option value="row">row (Varsayılan: Yan yana)</option>
              <option value="column">column (Alt alta)</option>
              <option value="row-reverse">row-reverse (Ters yan yana)</option>
              <option value="column-reverse">
                column-reverse (Ters alt alta)
              </option>
            </select>
            <p className={descClass}>
              Kutuların ana akış yönünü belirler. <br />
              <span className="text-yellow-500">* Dikkat:</span> Main Axis ve
              Cross Axis buna göre yer değiştirir!
            </p>
          </div>
        </div>
      )}

      {/* --- CONTAINER: MAIN AXIS --- */}
      {currentTask.allowedControls.includes("container-main") && (
        <div className={groupClass}>
          <h3 className="text-[11px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Ana
            Eksen Hizalama
          </h3>
          <div>
            <label className={labelClass}>justify-content</label>
            <select
              className={selectClass}
              value={state.justifyContent}
              onChange={(e) => updateState("justifyContent", e.target.value)}
            >
              <option value="flex-start">flex-start (Başa yasla)</option>
              <option value="center">center (Ortala)</option>
              <option value="flex-end">flex-end (Sona yasla)</option>
              <option value="space-between">
                space-between (Uçlara dağıt)
              </option>
              <option value="space-around">
                space-around (Çevresel boşluk)
              </option>
              <option value="space-evenly">space-evenly (Eşit boşluk)</option>
            </select>
            <p className={descClass}>
              Kutuları <strong>Main Axis</strong> (ok yönü) boyunca nasıl
              dağıtacağını seç.
            </p>
          </div>
        </div>
      )}

      {/* --- CONTAINER: CROSS AXIS --- */}
      {currentTask.allowedControls.includes("container-cross") && (
        <div className={groupClass}>
          <h3 className="text-[11px] font-black text-pink-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-pink-500 rounded-full"></span> Çapraz
            Eksen Hizalama
          </h3>
          <div>
            <label className={labelClass}>align-items</label>
            <select
              className={selectClass}
              value={state.alignItems}
              onChange={(e) => updateState("alignItems", e.target.value)}
            >
              <option value="stretch">stretch (Varsayılan: Uzat)</option>
              <option value="flex-start">flex-start (Üst sınır)</option>
              <option value="center">center (Ortala)</option>
              <option value="flex-end">flex-end (Alt sınır)</option>
              <option value="baseline">baseline (Metne göre)</option>
            </select>
            <p className={descClass}>
              Kutuları <strong>Cross Axis</strong> (kesik çizgili yön) boyunca
              hizalar.
            </p>
          </div>
        </div>
      )}

      {/* --- CONTAINER: WRAP --- */}
      {(currentTask.allowedControls.includes("container-wrap") ||
        currentTask.allowedControls.includes("container-content")) && (
        <div className={groupClass}>
          <h3 className="text-[11px] font-black text-amber-500 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-amber-500 rounded-full"></span> Çoklu
            Satır (Wrap)
          </h3>

          {currentTask.allowedControls.includes("container-wrap") && (
            <div className="mb-4">
              <label className={labelClass}>flex-wrap</label>
              <select
                className={selectClass}
                value={state.flexWrap}
                onChange={(e) => updateState("flexWrap", e.target.value)}
              >
                <option value="nowrap">nowrap (Sıkıştır)</option>
                <option value="wrap">wrap (Aşağı kaydır)</option>
                <option value="wrap-reverse">
                  wrap-reverse (Ters yöne kaydır)
                </option>
              </select>
            </div>
          )}

          {currentTask.allowedControls.includes("container-content") && (
            <div
              className={
                state.flexWrap === "nowrap"
                  ? "opacity-50 pointer-events-none"
                  : ""
              }
            >
              <label className={labelClass}>align-content</label>
              <select
                className={selectClass}
                value={state.alignContent}
                onChange={(e) => updateState("alignContent", e.target.value)}
              >
                <option value="stretch">stretch (Satırları yay)</option>
                <option value="flex-start">
                  flex-start (Satırları başa topla)
                </option>
                <option value="center">center (Satırları ortala)</option>
                <option value="space-between">
                  space-between (Satır aralarını aç)
                </option>
              </select>
              <p className={descClass}>
                <span className="text-amber-400 font-bold">Önemli:</span> Bu
                özellik sadece <code>wrap</code> açıkken ve birden fazla satır
                oluştuğunda çalışır.
              </p>
            </div>
          )}
        </div>
      )}

      {/* --- ITEM CONTROLS --- */}
      {currentTask.allowedControls.some((c) => c.startsWith("item-")) && (
        <div className="space-y-4 animate-slide-in border-t border-slate-700 pt-4">
          <h3 className="text-[11px] font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Flex
            Item Ayarları
          </h3>

          {currentTask.allowedControls.includes("item-1-self") && (
            <div>
              <label className={labelClass}>1. Kutu (Pembe): Align Self</label>
              <select
                className={selectClass}
                value={state.item1AlignSelf}
                onChange={(e) => updateState("item1AlignSelf", e.target.value)}
              >
                <option value="auto">auto (Container&apos;a uy)</option>
                <option value="flex-start">flex-start</option>
                <option value="center">center</option>
                <option value="flex-end">flex-end</option>
              </select>
              <p className={descClass}>Sadece bu kutunun hizalamasını bozar.</p>
            </div>
          )}

          {currentTask.allowedControls.includes("item-2-grow") && (
            <div>
              <label className={labelClass}>2. Kutu (Turuncu): Flex Grow</label>
              <select
                className={selectClass}
                value={state.item2Grow}
                onChange={(e) => updateState("item2Grow", e.target.value)}
              >
                <option value="0">0 (Büyüme)</option>
                <option value="1">1 (Tüm boşluğu kapla)</option>
                <option value="2">2 (Diğerlerinden 2 kat hızlı büyü)</option>
              </select>
            </div>
          )}

          {currentTask.allowedControls.includes("item-3-order") && (
            <div>
              <label className={labelClass}>3. Kutu (Yeşil): Order</label>
              <select
                className={selectClass}
                value={state.item3Order}
                onChange={(e) => updateState("item3Order", e.target.value)}
              >
                <option value="0">0 (Orijinal yer)</option>
                <option value="-1">-1 (En başa)</option>
                <option value="1">1 (En sona)</option>
              </select>
              <p className={descClass}>
                Görsel sıralamayı değiştirir (HTML değişmez).
              </p>
            </div>
          )}
        </div>
      )}

      {/* Global Gap */}
      <div className="pt-2 border-t border-slate-700/50">
        <label className={labelClass}>gap: {state.gap}</label>
        <input
          type="range"
          min="0"
          max="50"
          className="w-full accent-indigo-500 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer"
          value={parseInt(state.gap)}
          onChange={(e) => updateState("gap", `${e.target.value}px`)}
        />
        <p className={descClass}>Child elementlerin arasındaki boşluk.</p>
      </div>
    </div>
  );
}
