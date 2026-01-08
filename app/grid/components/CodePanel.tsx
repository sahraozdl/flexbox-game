"use client";
import React, { useState } from "react";
import { GridState } from "../data";

interface CodePanelProps {
  state: GridState;
  taskIndex: number;
}

export function CodePanel({ state, taskIndex }: CodePanelProps) {
  const [codeMode, setCodeMode] = useState<"css" | "tailwind">("css");

  const isNestedTask = taskIndex === 14 || taskIndex === 15; // Task 15-16
  const isProductGallery = taskIndex === 15; // Task 16

  // --- KOD ÜRETİCİSİ ---
  const getCode = () => {
    if (codeMode === "css") {
      // SHORTHAND MODU KONTROLÜ
      if (state.isShorthandMode) {
        const templateLine = state.gridTemplate
          ? `  grid-template: ${state.gridTemplate};`
          : "";
        return `.container {
  display: grid;${templateLine ? "\n" + templateLine : ""}
  gap: ${state.gap};
}`;
      }

      if (isNestedTask) {
        const colsLine = state.gridCols
          ? `  grid-template-columns: ${state.gridCols};`
          : "";
        const containerCode = `.container {
  display: grid;${colsLine ? "\n" + colsLine : ""}
  gap: ${state.gap};
}`;

        if (isProductGallery) {
          // Task 16: Product Gallery
          const colsLine = state.innerGridCols
            ? `  grid-template-columns: ${state.innerGridCols};`
            : "";
          const rowsLine = state.innerTextRows
            ? `  grid-template-rows: ${state.innerTextRows};`
            : "";
          return `${containerCode}

.product-card {
  display: grid;${colsLine ? "\n" + colsLine : ""}${
    rowsLine ? "\n" + rowsLine : ""
  }
  gap: 8px;
}

/* HTML Yapısı:
<div class="container">
  <div class="product-card">
    <div>📦</div>
    <div>Ürün Adı</div>
    <div>₺100,00</div>
  </div>
  <!-- ... diğer ürünler ... -->
</div>
*/`;
        } else {
          // Task 15: Feature List
          const innerCols = state.innerGridCols || "/* Seçiniz... */";
          const innerRows = state.innerTextRows || "/* Seçiniz... */";
          return `${containerCode}

.card {
  display: grid;
  grid-template-columns: ${innerCols};
  gap: 10px;
}

.text-group {
  display: grid;
  grid-template-rows: ${innerRows};
  gap: 4px;
}

/* HTML Yapısı:
<div class="container">
  <div class="card">
    <div>★</div>
    <div class="text-group">
      <div>Başlık</div>
      <div>Açıklama</div>
    </div>
  </div>
  <!-- ... diğer kartlar ... -->
</div>
*/`;
        }
      }

      // Build container styles
      const containerLines = ["  display: grid;"];
      if (state.gridCols) {
        containerLines.push(`  grid-template-columns: ${state.gridCols};`);
      }
      if (state.gridRows) {
        containerLines.push(`  grid-template-rows: ${state.gridRows};`);
      }
      containerLines.push(`  gap: ${state.gap};`);

      // Build box styles - matching GameArea logic
      const getBox1Styles = () => {
        const styles: string[] = [];
        if (state.box1Span) {
          styles.push(`  grid-column: ${state.box1Span};`);
        }
        if (state.box1Col && state.box1Col !== "auto") {
          styles.push(`  grid-column-start: ${state.box1Col};`);
        }
        if (state.box1Row && state.box1Row !== "auto") {
          styles.push(`  grid-row: ${state.box1Row};`);
        }
        if (state.box1Area && state.box1Area !== "auto") {
          styles.push(`  grid-area: ${state.box1Area};`);
        }
        return styles;
      };

      const getBox2Styles = () => {
        const styles: string[] = [];
        if (state.box2Col && state.box2Col !== "auto") {
          styles.push(`  grid-column-start: ${state.box2Col};`);
        }
        if (state.box2Row && state.box2Row !== "auto") {
          styles.push(`  grid-row-start: ${state.box2Row};`);
        }
        if (state.box2Area && state.box2Area !== "auto") {
          styles.push(`  grid-area: ${state.box2Area};`);
        }
        return styles;
      };

      const getBox3Styles = () => {
        const styles: string[] = [];
        if (state.box3Col === "1 / -1") {
          styles.push(`  grid-column: 1 / -1;`);
        } else if (
          state.box3Col &&
          state.box3Col !== "1 / -1" &&
          state.box3Col !== "auto"
        ) {
          styles.push(`  grid-column-start: ${state.box3Col};`);
        }
        if (state.box3Row && state.box3Row !== "auto") {
          styles.push(`  grid-row-start: ${state.box3Row};`);
        }
        if (state.box3Area && state.box3Area !== "auto") {
          styles.push(`  grid-area: ${state.box3Area};`);
        }
        return styles;
      };

      const box1Styles = getBox1Styles();
      const box2Styles = getBox2Styles();
      const box3Styles = getBox3Styles();

      let code = `.container {
${containerLines.join("\n")}
}

/* Not: Grid Item'lar varsayılan olarak stretch (tüm alanı kapla) davranır. 
   Yani override edilmediği veya grid item olarak girilen elementin 
   default özellikleriyle çakışmadığı sürece 
   genişlik/yükseklik %100 davranarak hücreyi (verilen alanı) doldururlar. */`;

      if (box1Styles.length > 0) {
        code += `\n\n.box-1 {${
          box1Styles.length > 0 ? "\n" + box1Styles.join("\n") : ""
        }
}`;
      }

      if (box2Styles.length > 0) {
        code += `\n\n.box-2 {${
          box2Styles.length > 0 ? "\n" + box2Styles.join("\n") : ""
        }
}`;
      }

      if (box3Styles.length > 0) {
        code += `\n\n.box-3 {${
          box3Styles.length > 0 ? "\n" + box3Styles.join("\n") : ""
        }
}`;
      }

      // Add HTML structure comment
      code += `\n\n/* HTML Yapısı:
<div class="container">
  <div class="box-1">1</div>
  <div class="box-2">2</div>
  <div class="box-3">3</div>
</div>
*/`;

      return code;
    } else {
      // --- TAILWIND MODE ---
      const getTwCols = (c: string) => {
        if (c === "1fr") return "grid-cols-1";
        if (c === "1fr 1fr") return "grid-cols-2";
        if (c === "1fr 1fr 1fr") return "grid-cols-3";
        if (c === "repeat(4, 1fr)") return "grid-cols-4";
        // Diğerleri için arbitrary value
        return `grid-cols-[${c.replace(/ /g, "_")}]`;
      };

      const getTwRows = (r: string) => {
        if (r === "auto" || !r) return "";
        if (r === "1fr") return "grid-rows-1";
        if (r === "1fr 1fr") return "grid-rows-2";
        if (r === "1fr 1fr 1fr") return "grid-rows-3";
        // Diğerleri için arbitrary value
        return `grid-rows-[${r.replace(/ /g, "_")}]`;
      };

      const twGap = state.gap === "0px" ? "gap-0" : `gap-[${state.gap}]`;

      if (state.isShorthandMode) {
        // Grid-template shorthand'i Tailwind'de arbitrary value olarak göster
        // Örnek: "100px 1fr / 200px 1fr" -> grid-template-[100px_1fr_/_200px_1fr]
        const twTemplate = `grid-template-[${state.gridTemplate.replace(
          /\s+/g,
          "_"
        )}]`;

        return `<div class="grid ${twTemplate} ${twGap}">
  ...
</div>`;
      }

      // Handle nested grid tasks (15-16)
      if (isNestedTask) {
        const twCols = state.gridCols ? getTwCols(state.gridCols) : "";
        const gridClasses = [twCols, twGap].filter(Boolean).join(" ");

        // Helper to convert innerGridCols to Tailwind
        const getInnerTwCols = (c: string) => {
          if (c === "1fr") return "grid-cols-1";
          if (c === "1fr 1fr") return "grid-cols-2";
          if (c === "1fr 3fr") return "grid-cols-[1fr_3fr]";
          if (c === "100px 1fr") return "grid-cols-[100px_1fr]";
          if (c === "auto 1fr") return "grid-cols-[auto_1fr]";
          // Diğerleri için arbitrary value
          return `grid-cols-[${c.replace(/\s+/g, "_")}]`;
        };

        // Helper to convert innerTextRows to Tailwind
        const getInnerTwRows = (r: string) => {
          if (!r || r === "auto") return "";
          if (r === "1fr") return "grid-rows-1";
          if (r === "1fr 1fr") return "grid-rows-2";
          if (r === "1fr 2fr") return "grid-rows-[1fr_2fr]";
          if (r === "auto 1fr") return "grid-rows-[auto_1fr]";
          if (r === "2fr 1fr 1fr") return "grid-rows-[2fr_1fr_1fr]";
          if (r === "auto auto auto") return "grid-rows-[auto_auto_auto]";
          // Diğerleri için arbitrary value
          return `grid-rows-[${r.replace(/\s+/g, "_")}]`;
        };

        if (isProductGallery) {
          // Task 16: Product Gallery
          const innerColsClass = state.innerGridCols
            ? getInnerTwCols(state.innerGridCols)
            : "";
          const innerRowsClass = state.innerTextRows
            ? getInnerTwRows(state.innerTextRows)
            : "";
          const innerGridClasses = [innerColsClass, innerRowsClass]
            .filter(Boolean)
            .join(" ");
          return `<div class="grid ${gridClasses}">
  <div class="grid ${innerGridClasses || ""} gap-2">
    <div>📦</div>
    <div>Ürün Adı</div>
    <div>₺100,00</div>
  </div>
  <div class="grid ${innerGridClasses || ""} gap-2">
    <div>📦</div>
    <div>Ürün Adı</div>
    <div>₺200,00</div>
  </div>
  <!-- ... diğer ürünler ... -->
</div>`;
        } else {
          // Task 15: Feature List
          const innerCols = state.innerGridCols
            ? getInnerTwCols(state.innerGridCols)
            : "grid-cols-1";
          const innerRows = state.innerTextRows
            ? getInnerTwRows(state.innerTextRows)
            : "";
          const innerRowsClass = innerRows ? ` ${innerRows}` : "";
          return `<div class="grid ${gridClasses}">
  <div class="grid ${innerCols} gap-2.5">
    <div>★</div>
    <div class="grid${innerRowsClass} gap-1">
      <div>Başlık</div>
      <div>Açıklama</div>
    </div>
  </div>
  <div class="grid ${innerCols} gap-2.5">
    <div>★</div>
    <div class="grid${innerRowsClass} gap-1">
      <div>Başlık</div>
      <div>Açıklama</div>
    </div>
  </div>
  <!-- ... diğer kartlar ... -->
</div>`;
        }
      }

      const twCols = state.gridCols ? getTwCols(state.gridCols) : "";
      const twRows = state.gridRows ? getTwRows(state.gridRows) : "";
      const gridClasses = [twCols, twRows, twGap].filter(Boolean).join(" ");

      // Build box classes
      const getBox1Classes = () => {
        if (state.box1Area && state.box1Area !== "auto") {
          return `col-[${state.box1Area.replace(/\s+/g, "_")}]`;
        }
        if (state.box1Span === "1 / -1") return "col-span-full";
        if (state.box1Span === "span 2" || state.box1Col === "span 2")
          return "col-span-2";
        if (state.box1Span === "span 3" || state.box1Col === "span 3")
          return "col-span-3";
        if (state.box1Col && state.box1Col !== "auto") {
          return `col-start-[${state.box1Col}]`;
        }
        return "";
      };

      const getBox2Classes = () => {
        if (state.box2Area && state.box2Area !== "auto") {
          return `col-[${state.box2Area.replace(/\s+/g, "_")}]`;
        }
        if (state.box2Col && state.box2Col !== "auto") {
          return `col-start-[${state.box2Col}]`;
        }
        return "";
      };

      const getBox3Classes = () => {
        if (state.box3Area && state.box3Area !== "auto") {
          return `col-[${state.box3Area.replace(/\s+/g, "_")}]`;
        }
        if (state.box3Col === "1 / -1") return "col-span-full";
        if (
          state.box3Col &&
          state.box3Col !== "auto" &&
          state.box3Col !== "1 / -1"
        ) {
          return `col-start-[${state.box3Col}]`;
        }
        return "";
      };

      const box1Classes = getBox1Classes();
      const box2Classes = getBox2Classes();
      const box3Classes = getBox3Classes();

      return `<div class="grid ${gridClasses}">
  <div class="${box1Classes || ""}">1</div>
  <div class="${box2Classes || ""}">2</div>
  <div class="${box3Classes || ""}">3</div>
</div>`;
    }
  };

  return (
    <div className="lg:col-span-3 lg:sticky lg:top-4 h-fit order-3">
      <div className="bg-slate-900 rounded-xl overflow-hidden shadow-xl border border-slate-700">
        <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700">
          <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
            Canlı Kod
          </span>
          <div className="flex bg-slate-900 rounded p-0.5 border border-slate-700">
            <button
              onClick={() => setCodeMode("css")}
              className={`text-xs px-3 py-1 rounded transition-colors ${
                codeMode === "css"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              CSS
            </button>
            <button
              onClick={() => setCodeMode("tailwind")}
              className={`text-xs px-3 py-1 rounded transition-colors ${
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
          <pre className="font-mono text-sm leading-relaxed text-blue-300">
            <code>{getCode()}</code>
          </pre>
        </div>
        <div className="bg-slate-800 p-2 text-xs text-slate-500 text-center border-t border-slate-700">
          {codeMode === "css"
            ? "style.css dosyasına ekle"
            : "class attribute'una ekle"}
        </div>
      </div>
    </div>
  );
}
