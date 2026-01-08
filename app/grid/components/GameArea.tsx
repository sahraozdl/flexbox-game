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
  totalTasks,
}: GameAreaProps) {
  const gridContainerRef = useRef<HTMLDivElement>(null);

  // Hook'u shorthand veya normal değişiklikleri dinleyecek şekilde ayarlıyoruz
  const { cols, rows, colGap, rowGap, hasExplicitCols, hasExplicitRows } =
    useGridOverlay(gridContainerRef as RefObject<HTMLElement>, [
      state.gridCols,
      state.gridRows,
      state.gap,
      state.gridTemplate,
      state.isShorthandMode.toString(),
      // Include box positioning to trigger re-measurement when items move
      state.box1Col,
      state.box1Row,
      state.box1Area,
      state.box2Col,
      state.box2Row,
      state.box2Area,
      state.box3Col,
      state.box3Row,
      state.box3Area,
      state.box1Span,
    ]);

  const isNestedTask = taskIndex === 14 || taskIndex === 15;
  const labels = currentTaskData.boxLabels || ["1", "2", "3"];

  const hatchedPattern = `repeating-linear-gradient(45deg, rgba(147, 51, 234, 0.1), rgba(147, 51, 234, 0.1) 10px, rgba(147, 51, 234, 0.2) 10px, rgba(147, 51, 234, 0.2) 20px)`;

  // STİL HESAPLAMA
  const containerStyle = state.isShorthandMode
    ? {
        display: "grid",
        ...(state.gridTemplate && { gridTemplate: state.gridTemplate }),
        gap: state.gap,
      }
    : {
        display: "grid",
        ...(state.gridCols && { gridTemplateColumns: state.gridCols }),
        ...(state.gridRows && { gridTemplateRows: state.gridRows }),
        gap: state.gap,
      };

  return (
    <div className="lg:col-span-6 flex flex-col gap-6 order-1 lg:order-2">
      {/* --- GÖREV KARTI --- */}
      <div
        className={`p-6 rounded-xl border-l-4 shadow-lg transition-all duration-300 ${
          isTaskComplete
            ? "bg-emerald-900/20 border-emerald-500"
            : "bg-slate-800 border-indigo-500"
        }`}
      >
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              {currentTaskData.text}
              {isTaskComplete && (
                <span className="text-xs uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">
                  TAMAMLANDI
                </span>
              )}
            </h3>
            <p className="text-slate-300 mt-2 text-base">
              {currentTaskData.desc}
            </p>
          </div>
          {isTaskComplete && (
            <button
              onClick={handleNextTask}
              className="shrink-0 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-base font-bold rounded-lg shadow-lg animate-bounce"
            >
              {taskIndex < totalTasks - 1 ? "Sonraki →" : "Bitir 🎉"}
            </button>
          )}
        </div>
      </div>

      {/* Info Message */}
      {infoMessage && (
        <div className="bg-amber-900/40 border border-amber-600/50 text-amber-200 p-3 rounded-lg text-base flex items-start gap-3 shadow-sm">
          <span>🎓</span>
          <p>{infoMessage}</p>
        </div>
      )}

      {/* --- OYUN ALANI --- */}
      <div className="relative pt-8 group">
        <div className="absolute top-2 left-10 bg-indigo-600 text-white text-xs font-mono px-3 py-1 rounded-t-md z-20 shadow-sm flex items-center gap-2">
          <span>.container</span>
          <span className="opacity-70">{`{ display: grid; }`}</span>
        </div>

        {/* WRAPPER */}
        <div className="bg-slate-950 rounded-xl p-12 overflow-visible relative border border-slate-800 shadow-2xl">
          {/* ANA CONTAINER */}
          <div
            ref={gridContainerRef}
            className="border-2 border-dashed border-slate-700/50 rounded-lg relative min-h-[500px] bg-slate-900 transition-colors duration-500"
            style={containerStyle}
          >
            {showGridLines && (
              <div className="absolute inset-0 pointer-events-none z-50">
                {/* Sütunlar */}
                {cols.map((col, i) => (
                  <React.Fragment key={`col-overlay-${i}`}>
                    <div
                      className={`absolute top-0 bottom-0 border-l border-dashed ${
                        hasExplicitCols
                          ? "border-purple-500/50"
                          : "border-cyan-500/50"
                      }`}
                      style={{ left: col.start }}
                    >
                      <div className="absolute -top-10 left-0 -translate-x-1/2 flex flex-col items-center">
                        <span
                          className={`${
                            hasExplicitCols ? "bg-purple-600" : "bg-cyan-600"
                          } text-white text-xs font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50`}
                        >
                          {i + 1}
                        </span>
                        <div
                          className={`w-px h-4 ${
                            hasExplicitCols
                              ? "bg-purple-500/50"
                              : "bg-cyan-500/50"
                          }`}
                        ></div>
                      </div>
                      <div className="absolute -bottom-10 left-0 -translate-x-1/2 flex flex-col-reverse items-center">
                        <span
                          className={`${
                            hasExplicitCols ? "bg-purple-600" : "bg-cyan-600"
                          } text-white text-xs font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50`}
                        >
                          {-(cols.length - i + 1)}
                        </span>
                        <div
                          className={`w-px h-4 ${
                            hasExplicitCols
                              ? "bg-purple-500/50"
                              : "bg-cyan-500/50"
                          }`}
                        ></div>
                      </div>
                    </div>
                    {i < cols.length - 1 && colGap > 0 && (
                      <div
                        className="absolute top-0 bottom-0 border-x border-purple-500/20"
                        style={{
                          left: col.end,
                          width: colGap,
                          backgroundImage: hatchedPattern,
                        }}
                      >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xs text-purple-400 opacity-60 font-mono rotate-90">
                          {colGap}px
                        </div>
                      </div>
                    )}
                    {i === cols.length - 1 && (
                      <div
                        className={`absolute top-0 bottom-0 border-l border-dashed ${
                          hasExplicitCols
                            ? "border-purple-500/50"
                            : "border-cyan-500/50"
                        }`}
                        style={{ left: col.end }}
                      >
                        <div className="absolute -top-10 left-0 -translate-x-1/2 flex flex-col items-center">
                          <span
                            className={`${
                              hasExplicitCols ? "bg-purple-600" : "bg-cyan-600"
                            } text-white text-xs font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50`}
                          >
                            {i + 2}
                          </span>
                          <div
                            className={`w-px h-4 ${
                              hasExplicitCols
                                ? "bg-purple-500/50"
                                : "bg-cyan-500/50"
                            }`}
                          ></div>
                        </div>
                        <div className="absolute -bottom-10 left-0 -translate-x-1/2 flex flex-col-reverse items-center">
                          <span
                            className={`${
                              hasExplicitCols ? "bg-purple-600" : "bg-cyan-600"
                            } text-white text-xs font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50`}
                          >
                            -1
                          </span>
                          <div
                            className={`w-px h-4 ${
                              hasExplicitCols
                                ? "bg-purple-500/50"
                                : "bg-cyan-500/50"
                            }`}
                          ></div>
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                ))}

                {/* Satırlar */}
                {rows.map((row, i) => {
                  const negativeNum = -(rows.length - i + 1);
                  return (
                    <React.Fragment key={`row-overlay-${i}`}>
                      <div
                        className={`absolute left-0 right-0 border-t border-dashed ${
                          hasExplicitRows
                            ? "border-purple-500/50"
                            : "border-cyan-500/50"
                        }`}
                        style={{ top: row.start }}
                      >
                        <div className="absolute -left-10 top-0 -translate-y-1/2 flex items-center justify-end w-8">
                          <span
                            className={`${
                              hasExplicitRows ? "bg-purple-600" : "bg-cyan-600"
                            } text-white text-xs font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50`}
                          >
                            {i + 1}
                          </span>
                          <div
                            className={`h-px w-2 ${
                              hasExplicitRows
                                ? "bg-purple-500/50"
                                : "bg-cyan-500/50"
                            }`}
                          ></div>
                        </div>
                        <div className="absolute -right-10 top-0 -translate-y-1/2 flex items-center justify-start w-8">
                          <div
                            className={`h-px w-2 ${
                              hasExplicitRows
                                ? "bg-purple-500/50"
                                : "bg-cyan-500/50"
                            }`}
                          ></div>
                          <span
                            className={`${
                              hasExplicitRows ? "bg-purple-600" : "bg-cyan-600"
                            } text-white text-xs font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50`}
                          >
                            {negativeNum}
                          </span>
                        </div>
                      </div>
                      {i < rows.length - 1 && rowGap > 0 && (
                        <div
                          className="absolute left-0 right-0 border-y border-purple-500/20"
                          style={{
                            top: row.end,
                            height: rowGap,
                            backgroundImage: hatchedPattern,
                          }}
                        />
                      )}
                      {i === rows.length - 1 && (
                        <div
                          className="absolute left-0 right-0 border-t border-dashed border-purple-500/50"
                          style={{ top: row.end }}
                        >
                          <div className="absolute -left-10 top-0 -translate-y-1/2 flex items-center justify-end w-8">
                            <span className="bg-purple-600 text-white text-xs font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
                              {i + 2}
                            </span>
                            <div className="h-px w-2 bg-purple-500/50"></div>
                          </div>
                          <div className="absolute -right-10 top-0 -translate-y-1/2 flex items-center justify-start w-8">
                            <div className="h-px w-2 bg-purple-500/50"></div>
                            <span className="bg-purple-600 text-white text-xs font-mono px-2 py-0.5 rounded-full shadow-lg border border-white/20 z-50">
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

            {/* KUTU İÇERİKLERİ */}
            {isNestedTask ? (
              [1, 2, 3, 4].map((num) => {
                // Task 16 (taskIndex 15) is Product Gallery - different layout
                const isProductGallery = taskIndex === 15;

                if (isProductGallery) {
                  return (
                    <div
                      key={num}
                      className="border-2 border-blue-500/50 rounded-lg p-3 bg-blue-950/30 shadow-md group relative overflow-visible"
                      style={{
                        display: "grid",
                        ...(state.innerGridCols
                          ? { gridTemplateColumns: state.innerGridCols }
                          : {}),
                        ...(state.innerTextRows
                          ? { gridTemplateRows: state.innerTextRows }
                          : {}),
                        gap: "8px",
                      }}
                    >
                      {showGridLines && (
                        <div className="absolute -top-5 right-0 bg-blue-600 text-blue-100 text-xs px-2 py-0.5 rounded-t font-mono z-50">
                          nested grid
                        </div>
                      )}
                      {/* Ürün Görseli - Distinct Color */}
                      <div className="bg-indigo-600 text-white rounded flex items-center justify-center text-4xl h-32 border-2 border-indigo-400 shadow-lg">
                        📦
                      </div>
                      {/* Ürün Adı - Distinct Color */}
                      <div className="bg-violet-600 text-white rounded flex items-center px-3 text-sm font-bold shadow-md border border-violet-400 min-h-[30px]">
                        {labels[0]} {num}
                      </div>
                      {/* Fiyat - Distinct Color */}
                      <div className="bg-rose-600 text-white rounded flex items-center justify-end px-3 text-sm font-semibold shadow-md border border-rose-400 min-h-[25px]">
                        ₺{num * 100},00
                      </div>
                    </div>
                  );
                }

                // Task 15 (taskIndex 14) - Feature List layout
                return (
                  <div
                    key={num}
                    className="border-2 border-purple-500/50 rounded-lg p-3 bg-purple-950/30 shadow-md group relative overflow-visible"
                    style={{
                      display: "grid",
                      ...(state.innerGridCols &&
                        state.innerGridCols !== "" && {
                          gridTemplateColumns: state.innerGridCols,
                        }),
                      gap: "10px",
                    }}
                  >
                    {showGridLines && (
                      <div className="absolute -top-5 right-0 bg-purple-600 text-purple-100 text-xs px-2 py-0.5 rounded-t font-mono z-50">
                        nested grid
                      </div>
                    )}
                    {/* İkon - Distinct Color */}
                    <div className="bg-cyan-600 text-white rounded flex items-center justify-center text-3xl h-full border-2 border-cyan-400 shadow-lg min-h-[80px]">
                      ★
                    </div>
                    {/* Metin Grubu - Nested Grid */}
                    <div
                      className="bg-purple-900/20 rounded p-2 border border-purple-500/30"
                      style={{
                        display: "grid",
                        ...(state.innerTextRows &&
                          state.innerTextRows !== "" && {
                            gridTemplateRows: state.innerTextRows,
                          }),
                        gap: "4px",
                        minHeight: "100px",
                      }}
                    >
                      {/* Başlık - Distinct Color */}
                      <div className="bg-amber-600 text-white rounded flex items-center px-3 text-base font-bold shadow-md border border-amber-400">
                        {labels[0]} {num}
                      </div>
                      {/* Açıklama - Distinct Color */}
                      <div className="bg-emerald-600/80 text-white rounded p-2 text-xs shadow-md border border-emerald-400">
                        Detaylı açıklama.
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <>
                <div
                  className={`flex flex-col items-center justify-center font-bold text-2xl rounded shadow-lg border-2 border-white/10 relative min-h-[100px] text-center p-2 z-20 transition-all duration-500 ${
                    taskIndex === 11
                      ? "bg-sky-600 aspect-square rounded-full self-center justify-self-center w-3/4 h-3/4"
                      : "bg-pink-600 text-white"
                  }`}
                  style={{
                    ...(state.box1Span && { gridColumn: state.box1Span }),
                    ...(state.box1Col &&
                      state.box1Col !== "auto" && {
                        gridColumnStart: state.box1Col,
                      }),
                    ...(state.box1Row &&
                      state.box1Row !== "auto" && { gridRow: state.box1Row }),
                    ...(state.box1Area &&
                      state.box1Area !== "auto" && {
                        gridArea: state.box1Area,
                      }),
                  }}
                >
                  {taskIndex === 11 ? (
                    <span className="text-5xl">👤</span>
                  ) : (
                    "1"
                  )}
                  <span className="text-xs font-normal opacity-70 mt-1 block">
                    {labels[0]}
                  </span>
                </div>
                <div
                  className={`flex flex-col items-center justify-center font-bold text-2xl rounded shadow-lg border-2 border-white/10 min-h-[100px] text-center p-2 z-20 transition-all duration-500 ${
                    taskIndex === 11
                      ? "bg-slate-700 text-slate-200 items-start pl-6"
                      : "bg-orange-600 text-white"
                  }`}
                  style={{
                    ...(state.box2Col &&
                      state.box2Col !== "auto" && {
                        gridColumnStart: state.box2Col,
                      }),
                    ...(state.box2Row &&
                      state.box2Row !== "auto" && {
                        gridRowStart: state.box2Row,
                      }),
                    ...(state.box2Area &&
                      state.box2Area !== "auto" && {
                        gridArea: state.box2Area,
                      }),
                  }}
                >
                  {taskIndex === 11 ? "İsim Soyisim" : "2"}
                  <span className="text-xs font-normal opacity-70 mt-1 block">
                    {labels[1]}
                  </span>
                </div>
                <div
                  className={`flex flex-col items-center justify-center font-bold text-2xl rounded shadow-lg border-2 border-white/10 min-h-[100px] text-center p-2 z-20 transition-all duration-500 ${
                    taskIndex === 11
                      ? "bg-slate-800 text-slate-400 items-start pl-6 text-base"
                      : "bg-emerald-600 text-white"
                  }`}
                  style={{
                    ...(state.box3Col === "1 / -1" && { gridColumn: "1 / -1" }),
                    ...(state.box3Col &&
                      state.box3Col !== "1 / -1" &&
                      state.box3Col !== "auto" && {
                        gridColumnStart: state.box3Col,
                      }),
                    ...(state.box3Row &&
                      state.box3Row !== "auto" && {
                        gridRowStart: state.box3Row,
                      }),
                    ...(state.box3Area &&
                      state.box3Area !== "auto" && {
                        gridArea: state.box3Area,
                      }),
                  }}
                >
                  {taskIndex === 11 ? "Yazılım Mühendisi" : "3"}
                  <span className="text-xs font-normal opacity-70 mt-1 block">
                    {labels[2]}
                  </span>
                </div>
                {[4, 5, 6].map((num) => (
                  <div
                    key={num}
                    className="bg-slate-800 text-slate-600 flex items-center justify-center font-bold text-3xl rounded border border-slate-700 min-h-[100px] z-10"
                  >
                    {num}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
