"use client";
import React, { RefObject, useRef } from "react";
import { FlexState, Task } from "../data";
import { useFlexOverlay } from "@/src/hooks/useFlexOverlay";

interface GameAreaProps {
  state: FlexState;
  currentTask: Task;
  isTaskComplete: boolean;
  handleNextTask: () => void;
}

export default function GameArea({
  state,
  currentTask,
  isTaskComplete,
  handleNextTask,
}: GameAreaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlay = useFlexOverlay(containerRef as RefObject<HTMLElement>, [
    state.flexDirection,
    state.justifyContent,
    state.alignItems,
    state.gap,
    state.flexWrap,
  ]);

  // Eksen Okları Çizimi (SVG)
  const renderArrows = () => {
    if (!overlay) return null;
    const {
      mainAxisStart,
      mainAxisEnd,
      crossAxisStart,
      crossAxisEnd,
      direction,
    } = overlay;

    const isRow = direction.includes("row");
    const mainColor = "#818cf8"; // Indigo (Main Axis)
    const crossColor = "#f472b6"; // Pink (Cross Axis)

    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40">
        <defs>
          <marker
            id="arrowhead-main"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill={mainColor} />
          </marker>
          <marker
            id="arrowhead-cross"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill={crossColor} />
          </marker>
        </defs>

        {/* Main Axis Line */}
        <line
          x1={mainAxisStart.x}
          y1={mainAxisStart.y}
          x2={mainAxisEnd.x}
          y2={mainAxisEnd.y}
          stroke={mainColor}
          strokeWidth="2"
          markerEnd="url(#arrowhead-main)"
          strokeDasharray="5,5"
        />
        {/* Main Axis Label */}
        <text
          x={(mainAxisStart.x + mainAxisEnd.x) / 2}
          y={(mainAxisStart.y + mainAxisEnd.y) / 2 - 10}
          fill={mainColor}
          fontSize="12"
          fontWeight="bold"
          textAnchor="middle"
        >
          Main Axis
        </text>

        {/* Cross Axis Line */}
        <line
          x1={crossAxisStart.x}
          y1={crossAxisStart.y}
          x2={crossAxisEnd.x}
          y2={crossAxisEnd.y}
          stroke={crossColor}
          strokeWidth="2"
          markerEnd="url(#arrowhead-cross)"
          strokeDasharray="2,2"
        />
        {/* Cross Axis Label */}
        <text
          x={(crossAxisStart.x + crossAxisEnd.x) / 2 + 10}
          y={(crossAxisStart.y + crossAxisEnd.y) / 2}
          fill={crossColor}
          fontSize="12"
          fontWeight="bold"
          writingMode={isRow ? "vertical-rl" : "horizontal-tb"}
        >
          Cross Axis
        </text>
      </svg>
    );
  };

  return (
    <div className="lg:col-span-6 flex flex-col gap-6 order-1 lg:order-2">
      {/* Görev Kartı */}
      <div
        className={`p-6 rounded-xl border-l-4 shadow-lg transition-all duration-300 ${isTaskComplete ? "bg-emerald-900/20 border-emerald-500" : "bg-slate-800 border-indigo-500"}`}
      >
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              {currentTask.text}
              {isTaskComplete && (
                <span className="text-xs uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">
                  TAMAMLANDI
                </span>
              )}
            </h3>
            <p className="text-slate-300 mt-2 text-base leading-relaxed">
              {currentTask.desc}
            </p>
          </div>
          {isTaskComplete && (
            <button
              onClick={handleNextTask}
              className="shrink-0 px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow-lg animate-bounce"
            >
              Sonraki →
            </button>
          )}
        </div>
        {!isTaskComplete && (
          <div className="mt-4 p-4 bg-indigo-900/30 border border-indigo-500/30 rounded-lg text-sm text-indigo-200 flex items-center gap-3">
            <span className="text-xl">💡</span>
            <span>{currentTask.hint}</span>
          </div>
        )}
      </div>

      {/* Oyun Alanı */}
      <div className="relative pt-8 group">
        <div className="absolute top-2 left-0 bg-indigo-600 text-white text-xs font-mono px-3 py-1 rounded-t-md z-10 shadow-sm">
          .container {`{ display: flex; }`}
        </div>

        <div className="bg-slate-950 rounded-xl p-8 overflow-visible relative border border-slate-800 shadow-2xl min-h-[500px] flex flex-col">
          <div
            ref={containerRef}
            className="flex-1 border-2 border-dashed border-slate-700/50 rounded-lg relative transition-all duration-500 min-h-[400px]"
            style={{
              display: "flex",
              flexDirection:
                state.flexDirection as React.CSSProperties["flexDirection"],
              justifyContent: state.justifyContent,
              alignItems: state.alignItems,
              flexWrap: state.flexWrap as React.CSSProperties["flexWrap"],
              alignContent: state.alignContent,
              gap: state.gap,
            }}
          >
            {/* SVG Rehber Çizgiler */}
            {renderArrows()}

            {/* Flex Itemları */}
            {Array.from({ length: currentTask.itemCount }).map((_, i) => {
              // Özel item stilleri (Grow, Order, Self)
              const isItem1 = i === 0;
              const isItem2 = i === 1;
              const isItem3 = i === 2;

              const itemStyle: React.CSSProperties = {};
              if (isItem1 && state.item1AlignSelf !== "auto")
                itemStyle.alignSelf = state.item1AlignSelf;
              if (isItem2 && state.item2Grow !== "0")
                itemStyle.flexGrow = parseInt(state.item2Grow);
              if (isItem3 && state.item3Order !== "0")
                itemStyle.order = parseInt(state.item3Order);

              const colors = [
                "bg-pink-600",
                "bg-orange-600",
                "bg-emerald-600",
                "bg-blue-600",
                "bg-purple-600",
                "bg-red-600",
                "bg-cyan-600",
                "bg-yellow-600",
              ];
              const colorClass = colors[i % colors.length];

              return (
                <div
                  key={i}
                  className={`${colorClass} text-white flex items-center justify-center font-bold text-2xl rounded-lg border-2 border-white/20 shadow-lg relative transition-all duration-500 z-10 min-w-[80px] min-h-[80px]`}
                  style={itemStyle}
                >
                  {currentTask.itemLabels && currentTask.itemLabels[i]
                    ? currentTask.itemLabels[i]
                    : i + 1}

                  {/* Item Property Etiketi (Eğer değiştiyse göster) */}
                  {isItem1 && state.item1AlignSelf !== "auto" && (
                    <span className="absolute -bottom-6 text-[10px] bg-slate-800 px-1 rounded whitespace-nowrap">
                      self: {state.item1AlignSelf}
                    </span>
                  )}
                  {isItem2 && state.item2Grow !== "0" && (
                    <span className="absolute -bottom-6 text-[10px] bg-slate-800 px-1 rounded whitespace-nowrap">
                      grow: {state.item2Grow}
                    </span>
                  )}
                  {isItem3 && state.item3Order !== "0" && (
                    <span className="absolute -bottom-6 text-[10px] bg-slate-800 px-1 rounded whitespace-nowrap">
                      order: {state.item3Order}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-center text-slate-500 text-xs mt-3">
          * Kesik çizgiler{" "}
          <span className="text-indigo-400 font-bold">Main Axis</span> (Ana
          Eksen) ve <span className="text-pink-400 font-bold">Cross Axis</span>{" "}
          (Çapraz Eksen) yönlerini gösterir. Flex Direction değişince bunlar da
          döner.
        </p>
      </div>
    </div>
  );
}
