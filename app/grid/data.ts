export interface GridState {
  // Container
  gridCols: string;
  gridRows: string;
  gridTemplate: string; // Shorthand (rows / cols)
  isShorthandMode: boolean; // Mod kontrolü
  gap: string;

  // Items
  box1Span: string;
  box1Row: string;
  box1Col: string;
  box1Area: string; // Grid Area

  box2Col: string;
  box2Row: string;
  box2Area: string;

  box3Col: string;
  box3Row: string;
  box3Area: string;

  // Nested
  innerGridCols: string;
  innerTextRows: string;
}

// Helper function to normalize and compare grid column values
// This handles equivalent forms like "1fr 1fr 1fr" vs "repeat(3, 1fr)"
function normalizeGridCols(value: string): string {
  if (!value) return "";
  const trimmed = value.trim();

  // Handle repeat() function - convert to expanded form
  const repeatMatch = trimmed.match(/repeat\((\d+),\s*([^)]+)\)/);
  if (repeatMatch) {
    const count = parseInt(repeatMatch[1]);
    const unit = repeatMatch[2].trim();
    return Array(count).fill(unit).join(" ");
  }

  // Normalize whitespace
  return trimmed.split(/\s+/).join(" ");
}

// Helper to check if gridCols matches any of the given patterns
function matchesGridCols(actual: string, patterns: string[]): boolean {
  if (!actual) return false;
  const normalized = normalizeGridCols(actual);
  return patterns.some((pattern) => normalizeGridCols(pattern) === normalized);
}

// Helper to get gridCols value, handling shorthand mode
function getGridColsValue(state: GridState): string {
  if (state.isShorthandMode && state.gridTemplate) {
    const parts = state.gridTemplate.split("/");
    if (parts.length === 2) {
      return parts[1].trim();
    }
    return "";
  }
  return state.gridCols;
}

export interface Task {
  id: number;
  text: string;
  desc: string;
  check: (state: GridState) => boolean;
  hint: string;
  allowedControls: string[];
  boxLabels: string[];
}

export const tasks: Task[] = [
  // --- TEMEL DÜZENLER ---
  {
    id: 1,
    text: "1. Görev: Mobil Öncelikli (Mobile First)",
    desc: "Site şu an masaüstü modunda (3 sütun) açıldı. Mobil cihazlar için bunu tek sütuna düşür.",
    // Check Mantığı: Sadece ve sadece 1 sütun olmalı.
    check: (s: GridState) => {
      const gridColsValue = getGridColsValue(s);
      return matchesGridCols(gridColsValue, ["1fr"]);
    },
    hint: "template-columns ayarını '1fr' yap.",
    allowedControls: ["container"],
    boxLabels: ["Giriş", "Hakkımızda", "İletişim"],
  },
  {
    id: 2,
    text: "2. Görev: İkili Düzen (Split Layout)",
    desc: "Sayfayı tam ortadan ikiye böl. Sol tarafta ürün görseli, sağ tarafta detaylar olacak.",
    check: (s: GridState) => {
      const gridColsValue = getGridColsValue(s);
      return matchesGridCols(gridColsValue, ["1fr 1fr", "repeat(2, 1fr)"]);
    },
    hint: "template-columns ayarını '1fr 1fr' yap.",
    allowedControls: ["container"],
    boxLabels: ["Ürün Görseli", "Ürün Detayı", "Benzerleri"],
  },
  {
    id: 3,
    text: "3. Görev: Blog Düzeni (Sidebar + İçerik)",
    desc: "Sol taraf dar (1 birim), sağ taraf geniş (3 birim) olsun. Klasik blog yapısı.",
    check: (s: GridState) => {
      const gridColsValue = getGridColsValue(s);
      return matchesGridCols(gridColsValue, ["1fr 3fr"]);
    },
    hint: "1'e 3 oranını kullan (1fr 3fr).",
    allowedControls: ["container"],
    boxLabels: ["Menü", "Makale", "Yorumlar"],
  },
  {
    id: 4,
    text: "4. Görev: Sabit Sidebar",
    desc: "Sol menü her zaman 200px genişliğinde kalsın, kalan alan esnek olsun.",
    check: (s: GridState) => {
      const gridColsValue = getGridColsValue(s);
      return matchesGridCols(gridColsValue, ["200px 1fr"]);
    },
    hint: "'200px 1fr' seçeneğini bul.",
    allowedControls: ["container"],
    boxLabels: ["Sabit Menü", "Akışkan İçerik", "Footer"],
  },
  {
    id: 5,
    text: "5. Görev: Ürün Galerisi (3'lü Grid)",
    desc: "E-ticaret listeleme sayfası. Ürünleri yan yana 3 eşit kutuda göster.",
    check: (s: GridState) => {
      const gridColsValue = getGridColsValue(s);
      return matchesGridCols(gridColsValue, ["1fr 1fr 1fr", "repeat(3, 1fr)"]);
    },
    hint: "3 tane 1fr kullan.",
    allowedControls: ["container"],
    boxLabels: ["Laptop", "Telefon", "Tablet"],
  },

  // --- SPANNING (YAYILMA) ---
  {
    id: 6,
    text: "6. Görev: Header (Başlık) Yerleşimi",
    desc: "3 sütunlu yapıda, 'Site Başlığı' (Kutu 1) en üstte enine tam genişlikte uzanmalı.",
    check: (s: GridState) => {
      const gridColsValue = getGridColsValue(s);
      const isThreeCols = matchesGridCols(gridColsValue, [
        "1fr 1fr 1fr",
        "repeat(3, 1fr)",
      ]);
      if (!isThreeCols) return false;

      // Check if box1Area is set and valid
      if (s.box1Area && s.box1Area !== "auto" && s.box1Area !== "") {
        // grid-area format: row-start / col-start / row-end / col-end
        // Must be: row 1, col 1 to end (or col 4 for 3 columns)
        const areaMatch = s.box1Area.match(
          /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
        );
        if (areaMatch) {
          const rowStart = parseInt(areaMatch[1]);
          const colStart = parseInt(areaMatch[2]);
          const rowEnd = areaMatch[3] === "-1" ? -1 : parseInt(areaMatch[3]);
          const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
          // Must start at row 1, col 1, and span all 3 columns
          return (
            rowStart === 1 &&
            colStart === 1 &&
            (colEnd === -1 || colEnd === 4) &&
            (rowEnd === 2 || rowEnd === -1)
          );
        }
      }

      // Check if using grid-column and grid-row separately
      // Must span all 3 columns (1 / -1 or 1 / 4 or span 3) AND be on row 1
      const spansFullWidth =
        s.box1Col === "1 / -1" ||
        s.box1Col === "1 / 4" ||
        s.box1Col === "span 3" ||
        s.box1Span === "1 / -1";

      // Must be on first row (row 1, or auto/default which places on row 1)
      const isOnFirstRow =
        s.box1Row === "" || s.box1Row === "auto" || s.box1Row === "1";

      return spansFullWidth && isOnFirstRow;
    },
    hint: "1. Kutu ayarlarından 'Tüm satırı kapla (1 / -1)' seç veya grid-area ile '1 / 1 / 2 / -1' kullan. Ayrıca grid-row'un 1 veya auto olduğundan emin ol.",
    allowedControls: ["container", "box1"],
    boxLabels: ["Site Başlığı", "İçerik A", "İçerik B"],
  },
  {
    id: 7,
    text: "7. Görev: Haber Manşeti (Featured Item)",
    desc: "Haber sitesi yapıyoruz. Tüm öğeler tek satırda olmalı. İlk haber (Kutu 1) 2 sütun genişliğinde olsun, diğer öğeler yanında normal boyutta kalsın.",
    check: (s: GridState) => {
      // Check if using grid-area
      if (s.box1Area && s.box1Area !== "auto" && s.box1Area !== "") {
        const areaMatch = s.box1Area.match(
          /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
        );
        if (areaMatch) {
          const rowStart = parseInt(areaMatch[1]);
          const colStart = parseInt(areaMatch[2]);
          const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
          // Must be on row 1, start at col 1, span 2 columns (end at col 3)
          return rowStart === 1 && colStart === 1 && colEnd === 3;
        }
      }
      // Check if using grid-column and grid-row
      const spansTwoCols =
        s.box1Span === "span 2" ||
        s.box1Col === "span 2" ||
        s.box1Col === "1 / 3";
      const isOnFirstRow =
        s.box1Row === "" ||
        s.box1Row === "auto" ||
        s.box1Row === "1" ||
        s.box1Row === undefined;
      return spansTwoCols && isOnFirstRow;
    },
    hint: "1. Kutu için grid-column'da 'span 2' veya '1 / 3' seç. grid-row'un 1 veya auto olduğundan emin ol. Alternatif olarak grid-area ile '1 / 1 / 2 / 3' kullanabilirsin.",
    allowedControls: ["container", "box1"],
    boxLabels: ["Manşet Haber", "Son Dakika", "Spor"],
  },
  {
    id: 8,
    text: "8. Görev: Dikey Banner (Row Span)",
    desc: "Grid'i 3 sütun yap. Kutu 2 (Reklam) sağ tarafta (3. sütun) yerleştir ve 2 satır boyunca uzat.",
    check: (s: GridState) => {
      // First check that grid has 3 columns
      const gridColsValue = getGridColsValue(s);
      const hasThreeCols = matchesGridCols(gridColsValue, [
        "1fr 1fr 1fr",
        "repeat(3, 1fr)",
      ]);
      if (!hasThreeCols) return false;

      // Check if grid-template-rows is set (should have at least 2 rows)
      // If using shorthand mode, check gridTemplate
      let hasTwoRows = false;
      if (s.isShorthandMode && s.gridTemplate) {
        const parts = s.gridTemplate.split("/");
        if (parts.length === 2) {
          const rowsPart = parts[0].trim();
          // Check if it has 2 rows (e.g., "1fr 1fr", "repeat(2, 1fr)", etc.)
          const repeatMatch = rowsPart.match(/repeat\((\d+)/);
          if (repeatMatch) {
            hasTwoRows = parseInt(repeatMatch[1]) >= 2;
          } else {
            const rows = rowsPart.split(/\s+/).filter((s) => s.length > 0);
            hasTwoRows = rows.length >= 2;
          }
        }
      } else {
        // Check grid-template-rows
        if (s.gridRows) {
          const repeatMatch = s.gridRows.match(/repeat\((\d+)/);
          if (repeatMatch) {
            hasTwoRows = parseInt(repeatMatch[1]) >= 2;
          } else {
            const rows = s.gridRows.split(/\s+/).filter((s) => s.length > 0);
            hasTwoRows = rows.length >= 2;
          }
        } else {
          // If gridRows is not set, we'll allow it but it's better to have it set
          // For now, we'll still check if box2 spans correctly
          hasTwoRows = true; // Allow implicit rows
        }
      }

      // Check if using grid-area
      if (s.box2Area && s.box2Area !== "auto" && s.box2Area !== "") {
        const areaMatch = s.box2Area.match(
          /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
        );
        if (areaMatch) {
          const rowStart = parseInt(areaMatch[1]);
          const colStart = parseInt(areaMatch[2]);
          const rowEnd = areaMatch[3] === "-1" ? -1 : parseInt(areaMatch[3]);
          const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
          // Must be on right side (col 3 in 3-col grid), span 2 rows
          return (
            hasTwoRows &&
            rowStart === 1 &&
            colStart === 3 &&
            (rowEnd === 3 || rowEnd === -1) &&
            (colEnd === 4 || colEnd === -1)
          );
        }
      }
      // Check if using grid-column and grid-row separately
      // Must be on right side (column 3) and span 2 rows
      const isOnRightSide =
        s.box2Col === "3" ||
        s.box2Col === "" ||
        s.box2Col === "auto" ||
        s.box2Col === undefined;
      const spansTwoRows = s.box2Row === "span 2" || s.box2Row === "1 / 3";
      return hasTwoRows && isOnRightSide && spansTwoRows;
    },
    hint: "Önce grid-template-columns'u 3 sütun yap (1fr 1fr 1fr veya repeat(3, 1fr)). 2. Kutu için: grid-column'u 3 yap, grid-row'u 'span 2' yap veya grid-area ile '1 / 3 / 3 / 4' kullan.",
    allowedControls: ["container", "box1", "box2"],
    boxLabels: ["İçerik 1", "Dikey Reklam", "İçerik 2"],
  },

  // --- KONUMLANDIRMA & OVERLAY ---
  {
    id: 9,
    text: "9. Görev: Sıralama Değiştirme (Reordering)",
    desc: "Grid'i en az 3 sütun yap. HTML sırasını bozmadan, 'Önemli Duyuru'yu (Kutu 3) sol üst köşeye (ilk satırın ilk sütununa) konumlandır.",
    check: (s: GridState) => {
      // First check that grid has at least 3 columns
      const gridColsValue = getGridColsValue(s);
      const hasAtLeastThreeCols =
        matchesGridCols(gridColsValue, [
          "1fr 1fr 1fr",
          "repeat(3, 1fr)",
          "1fr 1fr 1fr 1fr",
          "repeat(4, 1fr)",
        ]) ||
        (gridColsValue &&
          gridColsValue.split(/\s+/).filter((s) => s.length > 0).length >= 3);
      if (!hasAtLeastThreeCols) return false;

      // Check if box3 is at position (1, 1)
      return (
        (s.box3Col === "1" && s.box3Row === "1") ||
        s.box3Area === "1 / 1 / 2 / 2"
      );
    },
    hint: "Önce grid-template-columns'u en az 3 sütun yap (1fr 1fr 1fr veya repeat(3, 1fr)). 3. Kutu için grid-column ve grid-row kullanarak sol üst köşeye yerleştir. Alternatif olarak grid-area ile '1 / 1 / 2 / 2' kullan.",
    allowedControls: ["container", "box3"],
    boxLabels: ["Normal Yazı", "Normal Yazı", "Önemli Duyuru"],
  },
  {
    id: 10,
    text: "10. Görev: Overlay (Resim Üstü Yazı)",
    desc: "Kutu 2'yi (Yazı), Kutu 1'in (Resim) tam üzerine bindir.",
    check: (s: GridState) => {
      // Helper to check if box is at position (1, 1)
      const isAtPosition11 = (
        boxCol: string,
        boxRow: string,
        boxArea: string
      ): boolean => {
        // Check if using grid-column and grid-row
        if (
          boxCol === "1" &&
          (boxRow === "1" || boxRow === "" || boxRow === "auto")
        ) {
          return true;
        }
        // Check if using grid-area - must start at row 1, column 1
        if (boxArea && boxArea !== "auto" && boxArea !== "") {
          const areaMatch = boxArea.match(
            /^(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart =
              areaMatch[1] === "-1" ? -1 : parseInt(areaMatch[1]);
            const colStart =
              areaMatch[2] === "-1" ? -1 : parseInt(areaMatch[2]);
            return rowStart === 1 && colStart === 1;
          }
        }
        return false;
      };

      const box1At11 = isAtPosition11(s.box1Col, s.box1Row, s.box1Area);
      const box2At11 = isAtPosition11(s.box2Col, s.box2Row, s.box2Area);
      return box1At11 && box2At11;
    },
    hint: "Kutu 1 ve Kutu 2'nin ikisini de satır 1, sütun 1'e yerleştir. grid-column ve grid-row kullanabilirsin veya grid-area ile başlangıç pozisyonunu (1, 1) belirtebilirsin.",
    allowedControls: ["container", "box1", "box2"],
    boxLabels: ["Arkaplan Resmi", "Üst Yazı", "Buton"],
  },

  // --- KOMPLE LAYOUTLAR ---
  {
    id: 11,
    text: "11. Görev: Sticky Footer",
    desc: "Footer (Kutu 3) en alt satıra (son satıra) yerleştir ve tam genişlikte uzat. Footer'ı grid-row veya grid-area ile açıkça son satıra konumlandırman gerekiyor.",
    check: (s: GridState): boolean => {
      // Helper to check if spans full width
      const spansFullWidth = (colValue: string, areaValue: string): boolean => {
        // Check grid-column for full width
        if (colValue && colValue !== "" && colValue !== "auto") {
          if (colValue === "1 / -1") return true;
          const rangeMatch = colValue.match(/^1\s*\/\s*(\d+|-1)$/);
          if (rangeMatch) {
            const end = rangeMatch[1] === "-1" ? -1 : parseInt(rangeMatch[1]);
            return end === -1 || end >= 2;
          }
        }

        // Check grid-area for full width
        if (areaValue && areaValue !== "auto" && areaValue !== "") {
          const areaMatch = areaValue.match(
            /^(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const colStart =
              areaMatch[2] === "-1" ? -1 : parseInt(areaMatch[2]);
            const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
            return colStart === 1 && (colEnd === -1 || colEnd >= 2);
          }
        }

        return false;
      };

      // Must span full width
      if (!spansFullWidth(s.box3Col, s.box3Area)) {
        return false;
      }

      // For görev 11, there are 6 total items (3 boxes + 3 extra items: 4, 5, 6)
      // Count rows if explicitly set
      let explicitRowCount = 0;
      if (s.gridRows && s.gridRows !== "" && s.gridRows !== "auto") {
        const repeatMatch = s.gridRows.match(/repeat\((\d+)/);
        if (repeatMatch) {
          explicitRowCount = parseInt(repeatMatch[1]);
        } else {
          const rows = s.gridRows.split(/\s+/).filter((r) => r.length > 0);
          explicitRowCount = rows.length;
        }
      }

      // Count columns to determine layout
      const gridColsValue = getGridColsValue(s);
      let colCount = 0;
      if (gridColsValue) {
        const repeatMatch = gridColsValue.match(/repeat\((\d+)/);
        if (repeatMatch) {
          colCount = parseInt(repeatMatch[1]);
        } else {
          const cols = gridColsValue.split(/\s+/).filter((c) => c.length > 0);
          colCount = cols.length;
        }
      }

      // Check if grid-template-rows is explicitly set (not auto/implicit)
      const hasExplicitRows = !!(
        s.gridRows &&
        s.gridRows !== "" &&
        s.gridRows !== "auto"
      );

      // First, check what row box3 is explicitly positioned at (if any)
      let box3ExplicitRow: number | null = null;

      // Check if using grid-area
      if (s.box3Area && s.box3Area !== "auto" && s.box3Area !== "") {
        const areaMatch = s.box3Area.match(
          /^(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
        );
        if (areaMatch) {
          const rowStart = areaMatch[1] === "-1" ? -1 : parseInt(areaMatch[1]);
          if (rowStart !== -1) {
            box3ExplicitRow = rowStart;
          }
        }
      }

      // Check if using grid-row
      if (s.box3Row && s.box3Row !== "" && s.box3Row !== "auto") {
        // Check for single number
        const rowMatch = s.box3Row.match(/^(\d+)$/);
        if (rowMatch) {
          box3ExplicitRow = parseInt(rowMatch[1]);
        } else {
          // Check for range like "3 / -1" or "3 / 4"
          const rangeMatch = s.box3Row.match(/^(\d+|-1)\s*\/\s*(\d+|-1)$/);
          if (rangeMatch) {
            const start = rangeMatch[1] === "-1" ? -1 : parseInt(rangeMatch[1]);
            if (start !== -1) {
              box3ExplicitRow = start;
            }
          }
        }
      }

      // Calculate last row: with 6 items total
      // If gridRows is explicitly set, check if we need implicit rows for remaining items
      let lastRow = 0;
      if (explicitRowCount > 0) {
        // With explicit rows, calculate how many rows are actually needed for 6 items
        // If explicit rows < items needed, grid will create implicit rows
        const rowsNeededForItems =
          colCount === 0 || colCount === 1
            ? 6 // 1 column = 6 rows (one item per row)
            : Math.ceil(6 / colCount); // 6 items divided by columns

        // Last row is the maximum of explicit rows and rows needed for items
        // If explicit rows < rows needed, implicit rows will be created
        lastRow = Math.max(explicitRowCount, rowsNeededForItems);
      } else {
        // Calculate rows needed for 6 items
        if (colCount === 0 || colCount === 1) {
          lastRow = 6; // 1 column = 6 rows (one item per row)
        } else {
          lastRow = Math.ceil(6 / colCount); // 6 items divided by columns
        }
      }

      // If box3 is explicitly positioned at a row higher than calculated lastRow,
      // that explicit positioning creates an implicit row, making it the actual last row
      if (box3ExplicitRow !== null && box3ExplicitRow > lastRow) {
        lastRow = box3ExplicitRow;
      }

      // Now validate that box3 is at the last row
      // Check if using grid-area
      if (s.box3Area && s.box3Area !== "auto" && s.box3Area !== "") {
        const areaMatch = s.box3Area.match(
          /^(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
        );
        if (areaMatch) {
          const rowStart = areaMatch[1] === "-1" ? -1 : parseInt(areaMatch[1]);
          // -1 only works with explicit grid lines, not implicit rows
          if (rowStart === -1 && !hasExplicitRows) {
            return false; // Reject -1 when rows are implicit
          }
          // Must start at last row (-1 only if explicit rows, or lastRow number)
          return rowStart === lastRow || (rowStart === -1 && hasExplicitRows);
        }
      }

      // Check if using grid-row
      if (s.box3Row && s.box3Row !== "" && s.box3Row !== "auto") {
        // Check for single number
        const rowMatch = s.box3Row.match(/^(\d+)$/);
        if (rowMatch) {
          const rowNum = parseInt(rowMatch[1]);
          return rowNum === lastRow;
        }
        // Check for range like "6 / -1" or "-1 / -1"
        const rangeMatch = s.box3Row.match(/^(\d+|-1)\s*\/\s*(\d+|-1)$/);
        if (rangeMatch) {
          const start = rangeMatch[1] === "-1" ? -1 : parseInt(rangeMatch[1]);
          // -1 only works with explicit grid lines
          if (start === -1 && !hasExplicitRows) {
            return false; // Reject -1 when rows are implicit
          }
          return start === lastRow || (start === -1 && hasExplicitRows);
        }
      }

      // If neither grid-row nor grid-area is set, it will auto-place based on item order
      // But we want explicit positioning at the last row, so reject auto placement
      return false;
    },
    hint: "3. Kutu için: grid-column'u '1 / -1' yaparak tam genişlik ver. Sonra grid-row'u son satır numarasına (ör. '6' 1 sütunlu layout için) veya '-1' yaparak son satıra yerleştir. Alternatif olarak grid-area ile '-1 / 1 / -1 / -1' kullan.",
    allowedControls: ["container", "box3"],
    boxLabels: ["Header", "Content", "Footer"],
  },
  {
    id: 12,
    text: "12. Görev: Holy Grail (Header & Sidebar)",
    desc: "Grid'i 4 sütun (her biri %25 genişlikte) ve 4 satır yap. Header (Kutu 1) ilk satırda tam genişlikte (tüm 4 sütunu kaplasın) olsun. Sidebar (Kutu 2) sol tarafta (1. sütun, %25 genişlik) 2. satırdan sonuna kadar uzansın. Main Content (Kutu 3) sağ tarafta (2. sütundan sonuna, kalan %75 genişlik) 2. satırdan sonuna kadar uzansın.",
    check: (s: GridState): boolean => {
      // Check grid has 4 columns
      const gridColsValue = getGridColsValue(s);
      const hasFourCols =
        matchesGridCols(gridColsValue, [
          "1fr 1fr 1fr 1fr",
          "repeat(4, 1fr)",
          "25% 25% 25% 25%",
          "repeat(4, 25%)",
        ]) ||
        (gridColsValue &&
          gridColsValue.split(/\s+/).filter((c) => c.length > 0).length === 4);
      if (!hasFourCols) return false;

      // Check grid has 4 rows
      let hasFourRows = false;
      if (s.isShorthandMode && s.gridTemplate) {
        const parts = s.gridTemplate.split("/");
        if (parts.length === 2) {
          const rowsPart = parts[0].trim();
          const repeatMatch = rowsPart.match(/repeat\((\d+)/);
          if (repeatMatch) {
            hasFourRows = parseInt(repeatMatch[1]) === 4;
          } else {
            const rows = rowsPart.split(/\s+/).filter((r) => r.length > 0);
            hasFourRows = rows.length === 4;
          }
        }
      } else {
        if (s.gridRows && s.gridRows !== "" && s.gridRows !== "auto") {
          const repeatMatch = s.gridRows.match(/repeat\((\d+)/);
          if (repeatMatch) {
            hasFourRows = parseInt(repeatMatch[1]) === 4;
          } else {
            const rows = s.gridRows.split(/\s+/).filter((r) => r.length > 0);
            hasFourRows = rows.length === 4;
          }
        }
      }
      if (!hasFourRows) return false;

      // Helper to check if box1 (Header) is at row 1, spans full width
      const checkBox1 = (): boolean => {
        if (s.box1Area && s.box1Area !== "auto" && s.box1Area !== "") {
          const areaMatch = s.box1Area.match(
            /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart = parseInt(areaMatch[1]);
            const colStart = parseInt(areaMatch[2]);
            const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
            return (
              rowStart === 1 &&
              colStart === 1 &&
              (colEnd === -1 || colEnd === 5)
            );
          }
        }
        const spansFullWidth =
          s.box1Span === "1 / -1" ||
          s.box1Col === "1 / -1" ||
          s.box1Col === "1 / 5";
        const isOnFirstRow =
          s.box1Row === "" || s.box1Row === "auto" || s.box1Row === "1";
        return spansFullWidth && isOnFirstRow;
      };

      // Helper to check if box2 (Sidebar) is at column 1, rows 2 to -1
      const checkBox2 = (): boolean => {
        if (s.box2Area && s.box2Area !== "auto" && s.box2Area !== "") {
          const areaMatch = s.box2Area.match(
            /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart = parseInt(areaMatch[1]);
            const colStart = parseInt(areaMatch[2]);
            const rowEnd = areaMatch[3] === "-1" ? -1 : parseInt(areaMatch[3]);
            const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
            return (
              rowStart === 2 &&
              colStart === 1 &&
              (rowEnd === -1 || rowEnd === 5) &&
              (colEnd === 2 || colEnd === -1)
            );
          }
        }
        const isOnFirstCol =
          s.box2Col === "1" || s.box2Col === "" || s.box2Col === "auto";
        const isFromRow2 =
          s.box2Row === "2 / -1" ||
          s.box2Row === "2 / 5" ||
          !!(
            s.box2Row &&
            s.box2Row !== "" &&
            s.box2Row !== "auto" &&
            s.box2Row.startsWith("2")
          );
        return isOnFirstCol && isFromRow2;
      };

      // Helper to check if box3 (Main Content) is at columns 2 to -1, rows 2 to -1
      const checkBox3 = (): boolean => {
        if (s.box3Area && s.box3Area !== "auto" && s.box3Area !== "") {
          const areaMatch = s.box3Area.match(
            /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart = parseInt(areaMatch[1]);
            const colStart = parseInt(areaMatch[2]);
            const rowEnd = areaMatch[3] === "-1" ? -1 : parseInt(areaMatch[3]);
            const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
            return (
              rowStart === 2 &&
              colStart === 2 &&
              (rowEnd === -1 || rowEnd === 5) &&
              (colEnd === -1 || colEnd === 5)
            );
          }
        }
        const spansFromCol2 = s.box3Col === "2 / -1" || s.box3Col === "2 / 5";
        const isFromRow2 =
          s.box3Row === "2 / -1" ||
          s.box3Row === "2 / 5" ||
          !!(
            s.box3Row &&
            s.box3Row !== "" &&
            s.box3Row !== "auto" &&
            s.box3Row.startsWith("2")
          );
        return spansFromCol2 && isFromRow2;
      };

      return checkBox1() && checkBox2() && checkBox3();
    },
    hint: "Grid'i 4 sütun ve 4 satır yap (repeat(4, 1fr) veya 1fr 1fr 1fr 1fr). Header (Kutu 1): ilk satır, tam genişlik (1 / 1 / 2 / -1). Sidebar (Kutu 2): 1. sütun, 2. satırdan sonuna (1 / 2 / -1 / 2). Main Content (Kutu 3): 2. sütundan sonuna, 2. satırdan sonuna (2 / 2 / -1 / -1).",
    allowedControls: ["container", "box1", "box2", "box3"],
    boxLabels: ["Header", "Sidebar", "Main Content"],
  },
  {
    id: 13,
    text: "13. Görev: Holy Grail (Final)",
    desc: "Grid'i 5 sütun yap. İkon (Kutu 1) 2. ve 3. satırlarda, 1. sütunda olsun. Başlık (Kutu 2) 2. satırda, 2. sütundan sonuna kadar uzansın. Açıklama (Kutu 3) 3. satırda, 2. sütundan sonuna kadar uzansın.",
    check: (s: GridState): boolean => {
      // Check grid has 5 columns
      const gridColsValue = getGridColsValue(s);
      const hasFiveCols =
        matchesGridCols(gridColsValue, [
          "1fr 1fr 1fr 1fr 1fr",
          "repeat(5, 1fr)",
          "20% 20% 20% 20% 20%",
          "repeat(5, 20%)",
        ]) ||
        (gridColsValue &&
          gridColsValue.split(/\s+/).filter((c) => c.length > 0).length === 5);
      if (!hasFiveCols) return false;

      // Helper to check if box1 (İkon) is at rows 2-3, column 1
      const checkBox1 = (): boolean => {
        if (s.box1Area && s.box1Area !== "auto" && s.box1Area !== "") {
          const areaMatch = s.box1Area.match(
            /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart = parseInt(areaMatch[1]);
            const colStart = parseInt(areaMatch[2]);
            const rowEnd = areaMatch[3] === "-1" ? -1 : parseInt(areaMatch[3]);
            return (
              rowStart === 2 &&
              colStart === 1 &&
              (rowEnd === 4 || rowEnd === -1)
            );
          }
        }
        const isOnCol1 =
          s.box1Col === "1" || s.box1Col === "" || s.box1Col === "auto";
        const spansRows2to3 =
          s.box1Row === "2 / 4" ||
          s.box1Row === "span 2" ||
          !!(
            s.box1Row &&
            s.box1Row !== "" &&
            s.box1Row !== "auto" &&
            s.box1Row.startsWith("2")
          );
        return isOnCol1 && spansRows2to3;
      };

      // Helper to check if box2 (Başlık) is at row 2, columns 2 to end
      const checkBox2 = (): boolean => {
        if (s.box2Area && s.box2Area !== "auto" && s.box2Area !== "") {
          const areaMatch = s.box2Area.match(
            /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart = parseInt(areaMatch[1]);
            const colStart = parseInt(areaMatch[2]);
            const rowEnd = areaMatch[3] === "-1" ? -1 : parseInt(areaMatch[3]);
            const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
            return (
              rowStart === 2 &&
              colStart === 2 &&
              (rowEnd === 3 || rowEnd === -1) &&
              (colEnd === -1 || colEnd === 6)
            );
          }
        }
        const isOnRow2 =
          s.box2Row === "2" || s.box2Row === "" || s.box2Row === "auto";
        const spansFromCol2 = s.box2Col === "2 / -1" || s.box2Col === "2 / 6";
        return isOnRow2 && spansFromCol2;
      };

      // Helper to check if box3 (Açıklama) is at row 3, columns 2 to end
      const checkBox3 = (): boolean => {
        if (s.box3Area && s.box3Area !== "auto" && s.box3Area !== "") {
          const areaMatch = s.box3Area.match(
            /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart = parseInt(areaMatch[1]);
            const colStart = parseInt(areaMatch[2]);
            const rowEnd = areaMatch[3] === "-1" ? -1 : parseInt(areaMatch[3]);
            const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
            return (
              rowStart === 3 &&
              colStart === 2 &&
              (rowEnd === 4 || rowEnd === -1) &&
              (colEnd === -1 || colEnd === 6)
            );
          }
        }
        const isOnRow3 =
          s.box3Row === "3" ||
          !!(
            s.box3Row &&
            s.box3Row !== "" &&
            s.box3Row !== "auto" &&
            s.box3Row.startsWith("3")
          );
        const spansFromCol2 = s.box3Col === "2 / -1" || s.box3Col === "2 / 6";
        return isOnRow3 && spansFromCol2;
      };

      return checkBox1() && checkBox2() && checkBox3();
    },
    hint: "Grid'i 5 sütun yap (repeat(5, 1fr) veya 1fr 1fr 1fr 1fr 1fr). İkon (Kutu 1): 2. ve 3. satırlar, 1. sütun (2 / 1 / 4 / 2). Başlık (Kutu 2): 2. satır, 2. sütundan sonuna (2 / 2 / 3 / -1). Açıklama (Kutu 3): 3. satır, 2. sütundan sonuna (3 / 2 / 4 / -1).",
    allowedControls: ["container", "box1", "box2", "box3"],
    boxLabels: ["İkon", "Başlık", "Açıklama"],
  },

  // --- NESTED GRID (İÇ İÇE) ---
  {
    id: 14,
    text: "14. Görev: Asimetrik Galeri (Asymmetric Gallery)",
    desc: "Grid'i 3 sütun yap. Büyük Öne Çıkan (Kutu 1) 2 sütun genişliğinde ve 2 satır yüksekliğinde olsun (sol üst köşede). Küçük Öğe 1 (Kutu 2) sağ üst köşede, Küçük Öğe 2 (Kutu 3) büyük öğenin altında sol tarafta olsun.",
    check: (s: GridState): boolean => {
      // Check grid has 3 columns
      const gridColsValue = getGridColsValue(s);
      const hasThreeCols = matchesGridCols(gridColsValue, [
        "1fr 1fr 1fr",
        "repeat(3, 1fr)",
      ]);
      if (!hasThreeCols) return false;

      // Helper to check if box1 spans 2 columns and 2 rows, starting at (1,1)
      const checkBox1 = (): boolean => {
        if (s.box1Area && s.box1Area !== "auto" && s.box1Area !== "") {
          const areaMatch = s.box1Area.match(
            /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart = parseInt(areaMatch[1]);
            const colStart = parseInt(areaMatch[2]);
            const rowEnd = areaMatch[3] === "-1" ? -1 : parseInt(areaMatch[3]);
            const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
            // Must be at (1,1), span 2 columns and 2 rows
            return (
              rowStart === 1 &&
              colStart === 1 &&
              (rowEnd === 3 || rowEnd === -1) &&
              (colEnd === 3 || colEnd === -1)
            );
          }
        }
        // Check if using grid-column and grid-row separately
        // Must start at column 1 (default or explicit)
        const startsAtCol1 =
          !s.box1Col ||
          s.box1Col === "" ||
          s.box1Col === "auto" ||
          s.box1Col === "1" ||
          !!(
            s.box1Col &&
            (s.box1Col.startsWith("1 /") || s.box1Col.startsWith("span"))
          );
        // Must span 2 columns
        const spansTwoCols =
          s.box1Span === "span 2" ||
          s.box1Col === "span 2" ||
          s.box1Col === "1 / 3" ||
          s.box1Col === "1 / -1" ||
          !!(s.box1Col && s.box1Col.includes("span 2"));
        // Must start at row 1 (default or explicit)
        const startsAtRow1 =
          !s.box1Row ||
          s.box1Row === "" ||
          s.box1Row === "auto" ||
          s.box1Row === "1" ||
          !!(
            s.box1Row &&
            (s.box1Row.startsWith("1 /") || s.box1Row.startsWith("span"))
          );
        // Must span 2 rows
        const spansTwoRows =
          s.box1Row === "span 2" ||
          s.box1Row === "1 / 3" ||
          !!(s.box1Row && s.box1Row.includes("span 2"));

        return !!(startsAtCol1 && spansTwoCols && startsAtRow1 && spansTwoRows);
      };

      // Helper to check if box2 is at row 1, column 3
      const checkBox2 = (): boolean => {
        if (s.box2Area && s.box2Area !== "auto" && s.box2Area !== "") {
          const areaMatch = s.box2Area.match(
            /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart = parseInt(areaMatch[1]);
            const colStart = parseInt(areaMatch[2]);
            return rowStart === 1 && colStart === 3;
          }
        }
        // Check if using grid-column and grid-row separately
        // Must be on row 1 (default or explicit)
        const isOnRow1 =
          !s.box2Row ||
          s.box2Row === "" ||
          s.box2Row === "auto" ||
          s.box2Row === "1";
        // Must be on column 3 (explicit, since default would place it after box1)
        // But if box1 spans correctly, box2 will auto-place at col 3, so we accept default too
        const isOnCol3 =
          s.box2Col === "3" ||
          !s.box2Col ||
          s.box2Col === "" ||
          s.box2Col === "auto";
        return isOnRow1 && isOnCol3;
      };

      // Helper to check if box3 is at row 2 or 3, column 1 (below box1)
      const checkBox3 = (): boolean => {
        if (s.box3Area && s.box3Area !== "auto" && s.box3Area !== "") {
          const areaMatch = s.box3Area.match(
            /^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
          );
          if (areaMatch) {
            const rowStart = parseInt(areaMatch[1]);
            const colStart = parseInt(areaMatch[2]);
            // Can be at row 2 or 3 (depending on if explicit rows are set)
            return (rowStart === 2 || rowStart === 3) && colStart === 1;
          }
        }
        // Check if using grid-column and grid-row separately
        // Must be on row 2 or 3 (below box1 which spans rows 1-2)
        const isOnRow2Or3 =
          s.box3Row === "2" ||
          s.box3Row === "3" ||
          !!(
            s.box3Row &&
            s.box3Row !== "" &&
            s.box3Row !== "auto" &&
            (s.box3Row.startsWith("2") || s.box3Row.startsWith("3"))
          );
        // Must be on column 1 (explicit or default - if box1 spans correctly, box3 will be at col 1)
        const isOnCol1 =
          s.box3Col === "1" ||
          !s.box3Col ||
          s.box3Col === "" ||
          s.box3Col === "auto";
        return isOnRow2Or3 && isOnCol1;
      };

      return checkBox1() && checkBox2() && checkBox3();
    },
    hint: "Grid'i 3 sütun yap (repeat(3, 1fr) veya 1fr 1fr 1fr). Büyük Öne Çıkan (Kutu 1): 2 sütun ve 2 satır kapla (grid-area: 1 / 1 / 3 / 3 veya grid-column: span 2, grid-row: span 2). Küçük Öğe 1 (Kutu 2): 1. satır, 3. sütun. Küçük Öğe 2 (Kutu 3): 2. satır, 1. sütun.",
    allowedControls: ["container", "box1", "box2", "box3"],
    boxLabels: ["Büyük Öne Çıkan", "Küçük Öğe 1", "Küçük Öğe 2"],
  },
  {
    id: 15,
    text: "15. Görev: Özellik Listesi (Advanced Nested)",
    desc: "İç içe Grid yapısı. 2 Ana sütun olsun. Her kartın içinde: İkon (Solda, 1/4), Metinler (Sağda). Metin grubunda başlık, metin grubunun yüksekliğinin 1/3'ü kadar yer kaplamalı.",
    check: (s: GridState): boolean => {
      const gridColsValue = getGridColsValue(s);
      const hasTwoCols = matchesGridCols(gridColsValue, [
        "1fr 1fr",
        "repeat(2, 1fr)",
      ]);
      if (!hasTwoCols) return false;

      // Check innerGridCols is 1fr 3fr (icon 1/4, text 3/4)
      if (s.innerGridCols !== "1fr 3fr") return false;

      // Check innerTextRows creates 1:2 ratio (title 1 part, description 2 parts)
      // This means title is 1/(1+2) = 1/3 of the text-group height
      const innerRows = s.innerTextRows || "";
      if (!innerRows || innerRows === "auto" || innerRows === "") return false;

      // Check for 1fr 2fr (1:2 ratio means title is 1/3 of total)
      if (innerRows === "1fr 2fr") return true;

      // Check for other patterns that create 1:2 ratio
      // Like "auto 2fr" where auto is roughly 1fr equivalent
      const parts = innerRows.split(/\s+/).filter((p) => p.length > 0);
      if (parts.length === 2) {
        const first = parts[0];
        const second = parts[1];

        // Check if it's 1fr 2fr
        if (first === "1fr" && second === "2fr") return true;
        // Check for auto 2fr (auto is content-based, roughly 1fr equivalent)
        if (first === "auto" && second === "2fr") return true;
        // Check for min-content 2fr (min-content is roughly 1fr equivalent)
        if (first === "min-content" && second === "2fr") return true;
      }

      return false;
    },
    hint: "Container: '1fr 1fr'. Kart İçi Sütun: '1fr 3fr'. Metin Satırları: '1fr 2fr' (başlık 1 birim, açıklama 2 birim = başlık toplamın 1/3'ü).",
    allowedControls: ["container", "innerLayout"],
    boxLabels: ["Kart 1", "Kart 2", "Kart 3"],
  },
  {
    id: 16,
    text: "16. Görev: Ürün Galerisi (Product Gallery)",
    desc: "E-ticaret ürün galerisi oluştur. Grid'i 3 sütun yap. Her ürün kartında: Ürün görseli (üstte, tam genişlik), Ürün adı (altında, tam genişlik), Fiyat (en altta, sağa hizalı).",
    check: (s: GridState): boolean => {
      // Check grid has 3 columns
      const gridColsValue = getGridColsValue(s);
      const hasThreeCols = matchesGridCols(gridColsValue, [
        "1fr 1fr 1fr",
        "repeat(3, 1fr)",
      ]);
      if (!hasThreeCols) return false;

      // Check innerGridCols - should be single column (image full width, text full width)
      // Actually, for a product card, we want: image on top (full width), name below (full width), price below name (full width)
      // So innerGridCols should be "1fr" (single column)
      if (s.innerGridCols !== "1fr") return false;

      // Check innerTextRows - should have 3 rows: image, name, price
      // Image should be larger, name and price smaller
      // Common pattern: image takes 2 parts, name 1 part, price 1 part = "2fr 1fr 1fr"
      // Or image auto, name auto, price auto = "auto auto auto"
      // Or image 2fr, name 1fr, price 1fr = "2fr 1fr 1fr"
      const innerRows = s.innerTextRows || "";
      if (!innerRows || innerRows === "auto" || innerRows === "") {
        // Auto is acceptable as it will size based on content
        return true;
      }

      // Check for 2fr 1fr 1fr (image 2 parts, name 1 part, price 1 part)
      if (innerRows === "2fr 1fr 1fr") return true;

      // Check for auto auto auto (all content-based)
      if (innerRows === "auto auto auto") return true;

      // Check for other valid patterns
      const parts = innerRows.split(/\s+/).filter((p) => p.length > 0);
      if (parts.length === 3) {
        // If first part is larger (2fr or auto) and others are smaller (1fr or auto)
        const first = parts[0];
        const second = parts[1];
        const third = parts[2];

        // Pattern: 2fr 1fr 1fr or auto auto auto or variations
        if (
          (first === "2fr" || first === "auto") &&
          (second === "1fr" || second === "auto") &&
          (third === "1fr" || third === "auto")
        ) {
          return true;
        }
      }

      return false;
    },
    hint: "Grid'i 3 sütun yap (repeat(3, 1fr) veya 1fr 1fr 1fr). Kart İçi Sütunlar: '1fr' (tek sütun - görsel ve metinler alt alta). Metin Satırları: '2fr 1fr 1fr' (görsel 2 birim, ad 1 birim, fiyat 1 birim) veya 'auto auto auto' (içeriğe göre).",
    allowedControls: ["container", "innerLayout"],
    boxLabels: ["Ürün 1", "Ürün 2", "Ürün 3"],
  },

  // --- İLERİ SEVİYE FONKSİYONLAR ---
  {
    id: 17,
    text: "17. Görev: MinMax (Responsive)",
    desc: "Sütunlar en az 200px olsun ama yer varsa büyüsünler (esnek yapı).",
    check: (s: GridState) => {
      const gridColsValue = getGridColsValue(s);
      return matchesGridCols(gridColsValue, [
        "repeat(auto-fill, minmax(200px, 1fr))",
        "repeat(auto-fit, minmax(200px, 1fr))",
      ]);
    },
    hint: "Seçeneklerden 'minmax(200px, 1fr)' bul.",
    allowedControls: ["container"],
    boxLabels: ["Kutu 1", "Kutu 2", "Kutu 3"],
  },
  {
    id: 18,
    text: "18. Görev: Gap (Boşluk) Yönetimi",
    desc: "Masonry tasarımı için kutular arasındaki boşlukları tamamen kaldır.",
    check: (s: GridState) => s.gap === "0px",
    hint: "Gap değerini 0px yap.",
    allowedControls: ["container"],
    boxLabels: ["Foto 1", "Foto 2", "Foto 3"],
  },
  {
    id: 19,
    text: "19. Görev: Dashboard (Karmaşık)",
    desc: "Grid'i 2 sütun yap: Sol sütun 200px (Sidebar için), sağ sütun esnek (İçerik için). Header (Kutu 1) tüm genişliği kaplamalı (her iki sütunu da kapsamalı).",
    check: (s: GridState): boolean => {
      const gridColsValue = getGridColsValue(s);
      const hasCorrectCols = matchesGridCols(gridColsValue, ["200px 1fr"]);
      if (!hasCorrectCols) return false;

      // Check if box1 spans full width
      // Option 1: Using grid-column
      if (s.box1Span === "1 / -1" || s.box1Col === "1 / -1") {
        return true;
      }

      // Option 2: Using grid-area (format: row-start / col-start / row-end / col-end)
      if (s.box1Area && s.box1Area !== "auto" && s.box1Area !== "") {
        const areaMatch = s.box1Area.match(
          /^(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
        );
        if (areaMatch) {
          const colStart = areaMatch[2] === "-1" ? -1 : parseInt(areaMatch[2]);
          const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);
          // Must start at column 1 and end at -1 (or column 3 for 2-column grid)
          // For 2 columns: colStart should be 1, colEnd should be -1 or 3
          if (colStart === 1 && (colEnd === -1 || colEnd === 3)) {
            return true;
          }
        }
      }

      return false;
    },
    hint: "Önce grid-template-columns'u '200px 1fr' yap (2 sütun: 200px sabit + 1fr esnek). Sonra Header (Kutu 1) için grid-column'u '1 / -1' veya grid-area'yu '1 / 1 / 2 / -1' yaparak tüm genişliği kaplat.",
    allowedControls: ["container", "box1"],
    boxLabels: ["Header", "Sidebar", "Dashboard"],
  },
  {
    id: 20,
    text: "20. Görev: Grid Master (Serbest)",
    desc: "4 Sütunlu bir yapı kur. Kutu 1 (Büyük) 2x2'lik bir kare olsun (Hem sağa hem aşağı 2 birim).",
    check: (s: GridState) => {
      const gridColsValue = getGridColsValue(s);
      const hasFourCols = matchesGridCols(gridColsValue, [
        "repeat(4, 1fr)",
        "1fr 1fr 1fr 1fr",
      ]);
      const spansTwoCols =
        s.box1Span === "span 2" ||
        s.box1Col === "span 2" ||
        s.box1Area === "1 / 1 / 3 / 3";
      const spansTwoRows =
        s.box1Row === "span 2" ||
        (s.box1Area ? s.box1Area.includes("1 / 1 / 3") : false);
      return hasFourCols && spansTwoCols && spansTwoRows;
    },
    hint: "4 Sütun seç. Kutu 1 için: Col span 2, Row span 2 (veya Grid Area ile 2x2).",
    allowedControls: ["container", "box1"],
    boxLabels: ["Büyük Kare", "Kutu 2", "Kutu 3"],
  },
];
