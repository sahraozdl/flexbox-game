"use client";
import React, { useState, useEffect } from "react";
import { GridState, Task } from "../data";
import Link from "next/link";
import ItemControls from "./ItemControls";
import { ContainerControls } from "./ContainerControls";
import { NestedGridControls } from "./NestedGridControls";

interface SidebarProps {
  state: GridState;
  updateState: (key: string, value: string | boolean) => void;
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
  // Determine initial active tab based on allowed controls
  const getInitialTab = (): 1 | 2 | 3 => {
    if (currentTaskData.allowedControls.includes("box1")) return 1;
    if (currentTaskData.allowedControls.includes("box2")) return 2;
    if (currentTaskData.allowedControls.includes("box3")) return 3;
    return 1;
  };

  const [activeItemTab, setActiveItemTab] = useState<1 | 2 | 3>(getInitialTab);

  // Update active tab when task changes
  useEffect(() => {
    const allowedBoxes: (1 | 2 | 3)[] = [];
    if (currentTaskData.allowedControls.includes("box1")) allowedBoxes.push(1);
    if (currentTaskData.allowedControls.includes("box2")) allowedBoxes.push(2);
    if (currentTaskData.allowedControls.includes("box3")) allowedBoxes.push(3);

    if (allowedBoxes.length > 0) {
      // Reset to first allowed box when task changes
      setActiveItemTab(allowedBoxes[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskIndex]); // Only run when task index changes

  const selectClass =
    "w-full p-2 bg-slate-800 border border-slate-600 text-slate-200 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed";
  const labelClass =
    "text-xs font-bold text-slate-400 block mb-1 uppercase tracking-wide";
  const descClass = "text-xs text-slate-500 mt-1 leading-tight";

  // Helper function to calculate number of columns from gridCols or gridTemplate
  const getColumnCount = (): number => {
    if (state.isShorthandMode && state.gridTemplate) {
      // Parse grid-template shorthand: "rows / columns"
      const parts = state.gridTemplate.split("/");
      if (parts.length === 2) {
        const colsPart = parts[1].trim();
        // Handle repeat() function
        const repeatMatch = colsPart.match(/repeat\((\d+)/);
        if (repeatMatch) {
          return parseInt(repeatMatch[1]);
        }
        // Handle space-separated values
        const cols = colsPart.split(/\s+/).filter((s) => s.length > 0);
        return cols.length;
      }
      return 0;
    }

    if (!state.gridCols || state.gridCols === "") return 0;

    // Handle repeat() function
    const repeatMatch = state.gridCols.match(/repeat\((\d+)/);
    if (repeatMatch) {
      return parseInt(repeatMatch[1]);
    }

    // Handle space-separated values (e.g., "1fr 1fr 1fr")
    const parts = state.gridCols.trim().split(/\s+/);
    return parts.length;
  };

  // Helper function to calculate number of rows from gridRows or gridTemplate
  const getRowCount = (): number => {
    if (state.isShorthandMode && state.gridTemplate) {
      // Parse grid-template shorthand: "rows / columns"
      const parts = state.gridTemplate.split("/");
      if (parts.length === 2) {
        const rowsPart = parts[0].trim();
        // Handle repeat() function
        const repeatMatch = rowsPart.match(/repeat\((\d+)/);
        if (repeatMatch) {
          return parseInt(repeatMatch[1]);
        }
        // Handle space-separated values
        const rows = rowsPart.split(/\s+/).filter((s) => s.length > 0);
        return rows.length;
      }
      return 0;
    }

    if (!state.gridRows || state.gridRows === "" || state.gridRows === "auto")
      return 0;

    // Handle repeat() function
    const repeatMatch = state.gridRows.match(/repeat\((\d+)/);
    if (repeatMatch) {
      return parseInt(repeatMatch[1]);
    }

    // Handle space-separated values
    const parts = state.gridRows.trim().split(/\s+/);
    return parts.length;
  };

  const colCount = getColumnCount();
  const rowCount = getRowCount();

  return (
    <div className="lg:col-span-3 bg-slate-900 p-4 rounded-xl border border-slate-700 h-fit lg:sticky lg:top-4 shadow-xl z-20 flex flex-col gap-5 overflow-y-auto max-h-[90vh]">
      {/* Üst Menü */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <Link
          href="/"
          className="text-slate-400 text-sm font-bold hover:text-blue-400 transition-colors uppercase tracking-wider flex items-center gap-1"
        >
          <span>←</span> Menü
        </Link>
        <button
          onClick={toggleGridLines}
          className={`text-xs px-3 py-1 rounded-full border transition-all font-bold tracking-wide ${
            showGridLines
              ? "bg-blue-900/40 border-blue-500/50 text-blue-300"
              : "bg-slate-800 border-slate-600 text-slate-500 hover:text-slate-300"
          }`}
        >
          {showGridLines ? "Rehber Açık" : "Rehber Kapalı"}
        </button>
      </div>

      {/* İlerleme */}
      <div>
        <div className="flex justify-between items-end mb-1">
          <h2 className="text-base font-bold text-slate-100">Kontrol Paneli</h2>
          <span className="text-xs font-mono text-blue-400 bg-blue-900/20 px-2 py-0.5 rounded">
            {taskIndex + 1} / {totalTasks}
          </span>
        </div>
        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-blue-600 to-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${((taskIndex + 1) / totalTasks) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* --- CONTAINER AYARLARI --- */}
      {currentTaskData.allowedControls.includes("container") && (
        <ContainerControls
          state={state}
          updateState={updateState}
          taskIndex={taskIndex}
          selectClass={selectClass}
          labelClass={labelClass}
          descClass={descClass}
        />
      )}

      {/* --- ITEM KONTROLLERİ (TABS) --- */}
      {(currentTaskData.allowedControls.includes("box1") ||
        currentTaskData.allowedControls.includes("box2") ||
        currentTaskData.allowedControls.includes("box3")) && (
        <div className="space-y-3 animate-slide-in border-t border-slate-800 pt-4">
          {/* Determine which boxes are allowed */}
          {(() => {
            const allowedBoxes: (1 | 2 | 3)[] = [];
            if (currentTaskData.allowedControls.includes("box1"))
              allowedBoxes.push(1);
            if (currentTaskData.allowedControls.includes("box2"))
              allowedBoxes.push(2);
            if (currentTaskData.allowedControls.includes("box3"))
              allowedBoxes.push(3);

            const boxColors = {
              1: { bg: "bg-pink-500", text: "text-pink-500", label: "Pembe" },
              2: {
                bg: "bg-orange-500",
                text: "text-orange-500",
                label: "Turuncu",
              },
              3: {
                bg: "bg-emerald-500",
                text: "text-emerald-500",
                label: "Yeşil",
              },
            };

            return (
              <>
                {/* Tabs */}
                <div className="flex gap-2 border-b border-slate-700">
                  {allowedBoxes.map((boxNum) => {
                    const color = boxColors[boxNum];
                    return (
                      <button
                        key={boxNum}
                        onClick={() => setActiveItemTab(boxNum)}
                        className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all border-b-2 ${
                          activeItemTab === boxNum
                            ? `${color.text} ${
                                color.bg === "bg-pink-500"
                                  ? "border-b-pink-500"
                                  : color.bg === "bg-orange-500"
                                    ? "border-b-orange-500"
                                    : "border-b-emerald-500"
                              }`
                            : "text-slate-500 hover:text-slate-300 border-b-transparent"
                        }`}
                      >
                        {boxNum}. Öğe ({color.label})
                      </button>
                    );
                  })}
                </div>

                {/* Active Tab Content */}
                {allowedBoxes.includes(activeItemTab) && (
                  <ItemControls
                    boxNumber={activeItemTab}
                    state={state}
                    updateState={updateState}
                    colCount={colCount}
                    rowCount={rowCount}
                    labelClass={labelClass}
                    selectClass={selectClass}
                    descClass={descClass}
                    taskIndex={taskIndex}
                  />
                )}
              </>
            );
          })()}
        </div>
      )}

      {/* --- NESTED GRID CONTROLS (İç İçe Grid) --- */}
      {currentTaskData.allowedControls.includes("innerLayout") && (
        <NestedGridControls
          state={state}
          updateState={updateState}
          taskIndex={taskIndex}
          selectClass={selectClass}
          labelClass={labelClass}
          descClass={descClass}
        />
      )}
    </div>
  );
}
