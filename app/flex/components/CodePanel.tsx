"use client";
import React, { useState } from "react";
import { FlexState } from "../data";

interface CodePanelProps {
  state: FlexState;
}

export default function CodePanel({ state }: CodePanelProps) {
  const [codeMode, setCodeMode] = useState<"css" | "tailwind">("css");

  // --- CSS MODE GENERATOR ---
  const getCssCode = () => {
    let code = `.container {
  display: flex;
  flex-direction: ${state.flexDirection};
  gap: ${state.gap};
`;
    // Varsayılan değerleri kod kalabalığı yapmasın diye gizleyebiliriz
    if (state.justifyContent !== "flex-start")
      code += `  justify-content: ${state.justifyContent};\n`;
    if (state.alignItems !== "stretch")
      code += `  align-items: ${state.alignItems};\n`;
    if (state.flexWrap !== "nowrap")
      code += `  flex-wrap: ${state.flexWrap};\n`;
    if (state.alignContent !== "stretch" && state.flexWrap !== "nowrap")
      code += `  align-content: ${state.alignContent};\n`;

    code += `}\n`;

    // Item Specifics
    if (state.item1AlignSelf !== "auto") {
      code += `\n.item-1 { align-self: ${state.item1AlignSelf}; }`;
    }
    if (state.item2Grow !== "0") {
      code += `\n.item-2 { flex-grow: ${state.item2Grow}; }`;
    }
    if (state.item3Order !== "0") {
      code += `\n.item-3 { order: ${state.item3Order}; }`;
    }

    return code;
  };

  // --- TAILWIND MODE GENERATOR ---
  const getTailwindCode = () => {
    let classes = "flex gap-[10px]";

    // Direction
    if (state.flexDirection === "column") classes += " flex-col";
    else if (state.flexDirection === "row-reverse")
      classes += " flex-row-reverse";
    else if (state.flexDirection === "column-reverse")
      classes += " flex-col-reverse";

    // Justify
    if (state.justifyContent === "center") classes += " justify-center";
    else if (state.justifyContent === "flex-end") classes += " justify-end";
    else if (state.justifyContent === "space-between")
      classes += " justify-between";
    else if (state.justifyContent === "space-around")
      classes += " justify-around";
    else if (state.justifyContent === "space-evenly")
      classes += " justify-evenly";

    // Align Items
    if (state.alignItems === "center") classes += " items-center";
    else if (state.alignItems === "flex-start") classes += " items-start";
    else if (state.alignItems === "flex-end") classes += " items-end";
    else if (state.alignItems === "baseline") classes += " items-baseline";

    // Wrap
    if (state.flexWrap === "wrap") classes += " flex-wrap";
    else if (state.flexWrap === "wrap-reverse") classes += " flex-wrap-reverse";

    // Align Content
    if (state.flexWrap !== "nowrap") {
      if (state.alignContent === "center") classes += " content-center";
      else if (state.alignContent === "flex-start") classes += " content-start";
      else if (state.alignContent === "space-between")
        classes += " content-between";
    }

    // Gap update
    classes = classes.replace("gap-[10px]", `gap-[${state.gap}]`);

    let html = `<div class="${classes}">\n`;

    // Item 1
    let item1Class = "bg-pink-600";
    if (state.item1AlignSelf !== "auto") {
      if (state.item1AlignSelf === "flex-end") item1Class += " self-end";
      if (state.item1AlignSelf === "center") item1Class += " self-center";
      if (state.item1AlignSelf === "flex-start") item1Class += " self-start";
    }
    html += `  <div class="${item1Class}">1</div>\n`;

    // Item 2
    let item2Class = "bg-orange-600";
    if (state.item2Grow !== "0") item2Class += ` grow`; // grow-1 is default grow in TW
    html += `  <div class="${item2Class}">2</div>\n`;

    // Item 3
    let item3Class = "bg-emerald-600";
    if (state.item3Order !== "0") item3Class += ` order-[${state.item3Order}]`;
    html += `  <div class="${item3Class}">3</div>\n`;

    html += `</div>`;
    return html;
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
              className={`text-[10px] px-3 py-1 rounded transition-colors ${codeMode === "css" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"}`}
            >
              CSS
            </button>
            <button
              onClick={() => setCodeMode("tailwind")}
              className={`text-[10px] px-3 py-1 rounded transition-colors ${codeMode === "tailwind" ? "bg-teal-600 text-white" : "text-slate-400 hover:text-slate-200"}`}
            >
              Tailwind
            </button>
          </div>
        </div>
        <div className="p-4 overflow-x-auto custom-scrollbar">
          <pre className="font-mono text-xs leading-relaxed text-blue-300">
            <code>{codeMode === "css" ? getCssCode() : getTailwindCode()}</code>
          </pre>
        </div>
        <div className="bg-slate-800 p-3 text-xs text-slate-400 border-t border-slate-700 leading-normal">
          <span className="text-emerald-400 font-bold">İpucu:</span> Flex
          item&apos;lar varsayılan olarak içeriği kadar yer kaplar (width:
          max-content). Ancak <code>align-items: stretch</code> (varsayılan) ise
          dikeyde uzarlar.
        </div>
      </div>
    </div>
  );
}
