"use client";
import React, { useState } from "react";
import { GridState } from "../data";

interface CodePanelProps {
  state: GridState;
  taskIndex: number;
}

export default function CodePanel({ state, taskIndex }: CodePanelProps) {
  const [codeMode, setCodeMode] = useState<"css" | "tailwind">("css");

  const isFeatureListTask = taskIndex === 13; // Task 14

  // --- KOD ÜRETİCİSİ ---
  const getCode = () => {
    if (codeMode === "css") {
      if (isFeatureListTask) {
        return `.container {
  display: grid;
  grid-template-columns: ${state.gridCols};
  gap: ${state.gap};
}

.card {
  display: grid;
  grid-template-columns: ${state.innerGridCols}; /* Nested Grid */
  gap: 10px;
}

.text-group {
  display: grid;
  grid-template-rows: ${state.innerTextRows};
}`;
      }

      return `.container {
  display: grid;
  grid-template-columns: ${state.gridCols};
  gap: ${state.gap};
}

.box-1 { 
  grid-column: ${state.box1Span};
  ${state.box1Row !== "auto" ? `grid-row: ${state.box1Row};` : ""} 
}

.box-2 {
  grid-column: ${state.box2Col};
  grid-row: ${state.box2Row};
}

.box-3 {
  grid-column: ${state.box3Col};
  grid-row: ${state.box3Row};
}`;
    } else {
      // --- TAILWIND MODE ---
      // Basit mapping (Tam çeviri karmaşık olabilir, eğitim amaçlı basitleştirilmiş)
      const getTwCols = (c: string) => {
        if (c === "1fr") return "grid-cols-1";
        if (c === "1fr 1fr") return "grid-cols-2";
        if (c === "1fr 1fr 1fr") return "grid-cols-3";
        if (c === "repeat(4, 1fr)") return "grid-cols-4";
        return `grid-cols-[${c.replace(/ /g, "_")}]`;
      };

      const twGap = state.gap === "0px" ? "gap-0" : `gap-[${state.gap}]`;

      if (isFeatureListTask) {
        return `<div class="grid ${getTwCols(state.gridCols)} ${twGap}">
  <div class="grid ${getTwCols(state.innerGridCols)} gap-2 ...">
     <div class="...">Icon</div>
     <div class="grid grid-rows-[${state.innerTextRows.replace(
       / /g,
       "_"
     )}] ...">
        <div>Title</div>
        <div>Desc</div>
     </div>
  </div>
  ...
</div>`;
      }

      return `<div class="grid ${getTwCols(state.gridCols)} ${twGap}">
  <div class="${
    state.box1Span === "1 / -1"
      ? "col-span-full"
      : state.box1Span === "span 2"
      ? "col-span-2"
      : ""
  } ${state.box1Row === "span 2" ? "row-span-2" : ""}">
    1
  </div>
  <div class="col-start-${state.box2Col} row-start-${state.box2Row}">
    2
  </div>
  ...
</div>`;
    }
  };

  return (
    <div className="lg:col-span-3 lg:sticky lg:top-4 h-fit order-3">
      <div className="bg-slate-900 rounded-xl overflow-hidden shadow-xl border border-slate-700">
        <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Canlı Kod
          </span>
          <div className="flex bg-slate-900 rounded p-0.5 border border-slate-700">
            <button
              onClick={() => setCodeMode("css")}
              className={`text-[10px] px-3 py-1 rounded transition-colors ${
                codeMode === "css"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              CSS
            </button>
            <button
              onClick={() => setCodeMode("tailwind")}
              className={`text-[10px] px-3 py-1 rounded transition-colors ${
                codeMode === "tailwind"
                  ? "bg-teal-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Tailwind
            </button>
          </div>
        </div>
        <div className="p-4 overflow-x-auto custom-scrollbar">
          <pre className="font-mono text-xs leading-relaxed text-blue-300">
            <code>{getCode()}</code>
          </pre>
        </div>
        <div className="bg-slate-800 p-2 text-[10px] text-slate-500 text-center border-t border-slate-700">
          {codeMode === "css"
            ? "style.css dosyasına ekle"
            : "class attribute'una ekle"}
        </div>
      </div>
    </div>
  );
}
