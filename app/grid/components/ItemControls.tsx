"use client";
import React from "react";
import { GridState } from "../data";

interface ItemControlsProps {
  boxNumber: 1 | 2 | 3;
  state: GridState;
  updateState: (key: string, value: string | boolean) => void;
  colCount: number;
  rowCount: number;
  labelClass: string;
  selectClass: string;
  descClass: string;
  taskIndex?: number;
}

export default function ItemControls({
  boxNumber,
  state,
  updateState,
  colCount,
  rowCount,
  labelClass,
  selectClass,
  descClass,
  taskIndex,
}: ItemControlsProps) {
  const boxPrefix = `box${boxNumber}`;
  const boxArea = state[`${boxPrefix}Area` as keyof GridState] as string;
  const boxCol = state[`${boxPrefix}Col` as keyof GridState] as string;
  const boxRow = state[`${boxPrefix}Row` as keyof GridState] as string;
  const boxSpan = boxNumber === 1 ? (state.box1Span as string) : "";

  const boxColors = {
    1: { bg: "bg-pink-500", text: "text-pink-500", label: "Pembe" },
    2: { bg: "bg-orange-500", text: "text-orange-500", label: "Turuncu" },
    3: { bg: "bg-emerald-500", text: "text-emerald-500", label: "Yeşil" },
  };

  const color = boxColors[boxNumber];

  // Helper to get column options (box-specific)
  const getColumnOptions = () => {
    if (colCount === 0) return null;

    // Task-specific options for görev 13 (taskIndex 12)
    if (taskIndex === 12) {
      if (boxNumber === 1) {
        // İkon: column 1
        return (
          <>
            <option value="1">1</option>
          </>
        );
      } else if (boxNumber === 2 || boxNumber === 3) {
        // Başlık and Açıklama: columns 2 to end
        return (
          <>
            <option value="2 / -1">2 / -1 (2. Sütundan Sonuna)</option>
            {colCount >= 5 && (
              <option value="2 / 6">2 / 6 (2-5. Sütunlar)</option>
            )}
          </>
        );
      }
    }

    if (boxNumber === 1) {
      // Box 1 has full options
      return (
        <>
          <optgroup label="Line Numbers (Çizgi No)">
            {Array.from({ length: colCount + 1 }, (_, i) => i + 1).map(
              (num) => (
                <option key={num} value={String(num)}>
                  {num} {num === 1 ? "(Başlangıç)" : ""}
                </option>
              )
            )}
            <option value="-1">-1 (Sondan Bir Önce)</option>
          </optgroup>
          <optgroup label="Span (Kaplama)">
            {Array.from({ length: Math.min(colCount, 4) }, (_, i) => i + 2).map(
              (span) => (
                <option key={span} value={`span ${span}`}>
                  span {span} ({span} Birim)
                </option>
              )
            )}
          </optgroup>
          <optgroup label="Start / End">
            {colCount >= 2 && (
              <>
                <option value="1 / 3">1 / 3</option>
                {colCount >= 3 && <option value="1 / 4">1 / 4</option>}
                {colCount >= 4 && <option value="2 / 4">2 / 4</option>}
              </>
            )}
            <option value="1 / -1">1 / -1 (Tüm Satır)</option>
          </optgroup>
        </>
      );
    } else if (boxNumber === 2) {
      // Box 2 has simpler options
      return (
        <>
          {Array.from({ length: colCount + 1 }, (_, i) => i + 1).map((num) => (
            <option key={num} value={String(num)}>
              {num}
            </option>
          ))}
          <option value="-1">-1</option>
          {colCount >= 2 && <option value="span 2">span 2</option>}
          {colCount >= 3 && <option value="span 3">span 3</option>}
          {colCount >= 4 && <option value="2 / 4">2 / 4</option>}
          <option value="2 / -1">2 / -1 (Sona Yasla)</option>
        </>
      );
    } else {
      // Box 3 options
      return (
        <>
          {Array.from({ length: colCount + 1 }, (_, i) => i + 1).map((num) => (
            <option key={num} value={String(num)}>
              {num}
            </option>
          ))}
          {colCount >= 2 && <option value="span 2">span 2</option>}
          {colCount >= 3 && <option value="span 3">span 3</option>}
          <option value="1 / -1">1 / -1 (Tam Genişlik)</option>
          {colCount >= 2 && <option value="2 / -1">2 / -1</option>}
          {colCount >= 3 && <option value="1 / 3">1 / 3</option>}
          {colCount >= 4 && <option value="1 / 4">1 / 4</option>}
        </>
      );
    }
  };

  // Helper to get row options (box-specific)
  const getRowOptions = () => {
    // Task-specific options for görev 13 (taskIndex 12)
    if (taskIndex === 12) {
      if (boxNumber === 1) {
        // İkon: rows 2-3
        return (
          <>
            <option value="2 / 4">2 / 4 (2-3. Satırlar)</option>
            <option value="span 2">span 2 (2 Satır)</option>
          </>
        );
      } else if (boxNumber === 2) {
        // Başlık: row 2
        return (
          <>
            <option value="2">2</option>
          </>
        );
      } else if (boxNumber === 3) {
        // Açıklama: row 3
        return (
          <>
            <option value="3">3</option>
          </>
        );
      }
    }

    if (rowCount === 0) {
      // Fallback options when rowCount is 0
      if (boxNumber === 1) {
        return (
          <>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="span 2">span 2</option>
            <option value="1 / 3">1 / 3</option>
            <option value="1 / -1">1 / -1 (Tüm Yükseklik)</option>
          </>
        );
      } else if (boxNumber === 2) {
        return (
          <>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="span 2">span 2</option>
            <option value="1 / 3">1 / 3</option>
          </>
        );
      } else {
        return (
          <>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="span 2">span 2</option>
          </>
        );
      }
    }

    if (boxNumber === 1) {
      return (
        <>
          {Array.from({ length: rowCount + 1 }, (_, i) => i + 1).map((num) => (
            <option key={num} value={String(num)}>
              {num}
            </option>
          ))}
          <option value="span 2">span 2</option>
          {rowCount >= 2 && <option value="1 / 3">1 / 3</option>}
          <option value="1 / -1">1 / -1 (Tüm Yükseklik)</option>
        </>
      );
    } else if (boxNumber === 2) {
      return (
        <>
          {Array.from({ length: rowCount + 1 }, (_, i) => i + 1).map((num) => (
            <option key={num} value={String(num)}>
              {num}
            </option>
          ))}
          <option value="span 2">span 2</option>
          {rowCount >= 2 && <option value="1 / 3">1 / 3</option>}
        </>
      );
    } else {
      // Box 3 - Footer specific row options
      // For görev 11 (taskIndex 10), there are 6 items, so calculate actual last row
      let actualLastRow = rowCount;
      if (taskIndex === 10 && rowCount === 0) {
        // görev 11 has 6 items, with 1 column = 6 rows
        const gridColsValue =
          state.isShorthandMode && state.gridTemplate
            ? state.gridTemplate.split("/")[1]?.trim() || state.gridCols
            : state.gridCols;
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
        actualLastRow =
          colCount === 0 || colCount === 1 ? 6 : Math.ceil(6 / colCount);
      } else if (rowCount === 0) {
        actualLastRow = 3; // Default for 3 items
      }

      const hasExplicitRows =
        state.gridRows && state.gridRows !== "" && state.gridRows !== "auto";

      return (
        <>
          {Array.from(
            { length: Math.max(actualLastRow, rowCount || 3) + 1 },
            (_, i) => i + 1
          ).map((num) => {
            const isLastRow = num === actualLastRow;
            return (
              <option key={num} value={String(num)}>
                {num} {isLastRow ? "(Son Satır)" : ""}
              </option>
            );
          })}
          {/* Only show -1 option if explicit rows are set (because -1 only works with explicit grid lines) */}
          {hasExplicitRows && (
            <option value="-1">
              -1 (Son Satır - Sadece Açık Satırlar İçin)
            </option>
          )}
          <option value="span 2">span 2</option>
          {actualLastRow >= 2 && (
            <option value={`${actualLastRow} / -1`}>
              {actualLastRow} / -1 (Son Satırdan Sonuna)
            </option>
          )}
          {hasExplicitRows && (
            <option value="-1 / -1">
              -1 / -1 (Son Satırdan Sonuna - Sadece Açık Satırlar İçin)
            </option>
          )}
        </>
      );
    }
  };

  // Validation warnings for grid-column
  const getColumnWarnings = () => {
    if (!boxCol || boxCol === "" || boxCol === "auto" || colCount === 0) {
      return null;
    }

    const warnings: string[] = [];

    const spanMatch = boxCol.match(/span (\d+)/);
    if (spanMatch) {
      const spanValue = parseInt(spanMatch[1]);
      if (spanValue > colCount) {
        warnings.push(
          `span ${spanValue} seçtiniz ancak grid'inizde sadece ${colCount} sütun var.`
        );
      }
    }

    const lineMatch = boxCol.match(/^(\d+)$/);
    if (lineMatch) {
      const lineNum = parseInt(lineMatch[1]);
      if (lineNum > colCount + 1) {
        warnings.push(
          `Sütun ${lineNum} seçtiniz ancak grid'inizde maksimum ${
            colCount + 1
          } sütun çizgisi var.`
        );
      }
    }

    const rangeMatch = boxCol.match(/^(\d+)\s*\/\s*(\d+|-1)$/);
    if (rangeMatch) {
      const start = parseInt(rangeMatch[1]);
      const end = rangeMatch[2] === "-1" ? -1 : parseInt(rangeMatch[2]);
      if (start > colCount + 1) {
        warnings.push(
          `Başlangıç sütunu (${start}) grid'inizin sütun sayısından fazla.`
        );
      }
      if (end !== -1 && end > colCount + 1) {
        warnings.push(
          `Bitiş sütunu (${end}) grid'inizin sütun sayısından fazla.`
        );
      }
    }

    if (warnings.length > 0) {
      return (
        <div className="mt-2 text-xs text-amber-400 bg-amber-900/20 p-2 rounded border border-amber-900/50">
          <span className="font-bold">Uyarı:</span> {warnings.join(" ")}
          Öğe görsel olarak çalışıyor gibi görünebilir ancak bu yerleşim
          sorunlarına ve diğer öğelerin yanlış konumlanmasına yol açabilir.
        </div>
      );
    }
    return null;
  };

  // Validation warnings for grid-row
  const getRowWarnings = () => {
    if (!boxRow || boxRow === "" || boxRow === "auto" || rowCount === 0) {
      return null;
    }

    const warnings: string[] = [];

    const spanMatch = boxRow.match(/span (\d+)/);
    if (spanMatch) {
      const spanValue = parseInt(spanMatch[1]);
      if (rowCount > 0 && spanValue > rowCount) {
        warnings.push(
          `span ${spanValue} seçtiniz ancak grid'inizde sadece ${rowCount} satır var.`
        );
      }
    }

    const lineMatch = boxRow.match(/^(\d+)$/);
    if (lineMatch) {
      const lineNum = parseInt(lineMatch[1]);
      if (rowCount > 0 && lineNum > rowCount + 1) {
        warnings.push(
          `Satır ${lineNum} seçtiniz ancak grid'inizde maksimum ${
            rowCount + 1
          } satır çizgisi var.`
        );
      }
    }

    const rangeMatch = boxRow.match(/^(\d+)\s*\/\s*(\d+|-1)$/);
    if (rangeMatch) {
      const start = parseInt(rangeMatch[1]);
      const end = rangeMatch[2] === "-1" ? -1 : parseInt(rangeMatch[2]);
      if (rowCount > 0 && start > rowCount + 1) {
        warnings.push(
          `Başlangıç satırı (${start}) grid'inizin satır sayısından fazla.`
        );
      }
      if (end !== -1 && rowCount > 0 && end > rowCount + 1) {
        warnings.push(
          `Bitiş satırı (${end}) grid'inizin satır sayısından fazla.`
        );
      }
    }

    if (warnings.length > 0) {
      return (
        <div className="mt-2 text-xs text-amber-400 bg-amber-900/20 p-2 rounded border border-amber-900/50">
          <span className="font-bold">Uyarı:</span> {warnings.join(" ")}
          Öğe görsel olarak çalışıyor gibi görünebilir ancak bu yerleşim
          sorunlarına ve diğer öğelerin yanlış konumlanmasına yol açabilir.
        </div>
      );
    }
    return null;
  };

  // Validation for grid-area
  const getAreaWarnings = () => {
    if (!boxArea || boxArea === "" || boxArea === "auto") {
      return null;
    }

    const areaMatch = boxArea.match(
      /^(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)\s*\/\s*(\d+|-1)$/
    );
    if (areaMatch && (colCount > 0 || rowCount > 0)) {
      const rowStart = areaMatch[1] === "-1" ? -1 : parseInt(areaMatch[1]);
      const colStart = areaMatch[2] === "-1" ? -1 : parseInt(areaMatch[2]);
      const rowEnd = areaMatch[3] === "-1" ? -1 : parseInt(areaMatch[3]);
      const colEnd = areaMatch[4] === "-1" ? -1 : parseInt(areaMatch[4]);

      const warnings: string[] = [];
      if (colCount > 0) {
        if (colStart > colCount + 1) {
          warnings.push(
            `Başlangıç sütunu (${colStart}) grid'inizin sütun sayısından (${colCount}) fazla.`
          );
        }
        if (colEnd !== -1 && colEnd > colCount + 1) {
          warnings.push(
            `Bitiş sütunu (${colEnd}) grid'inizin sütun sayısından (${
              colCount + 1
            }) fazla.`
          );
        }
      }
      if (rowCount > 0) {
        if (rowStart > rowCount + 1) {
          warnings.push(
            `Başlangıç satırı (${rowStart}) grid'inizin satır sayısından (${rowCount}) fazla.`
          );
        }
        if (rowEnd !== -1 && rowEnd > rowCount + 1) {
          warnings.push(
            `Bitiş satırı (${rowEnd}) grid'inizin satır sayısından (${
              rowCount + 1
            }) fazla.`
          );
        }
      }

      if (warnings.length > 0) {
        return (
          <div className="mt-2 text-xs text-amber-400 bg-amber-900/20 p-2 rounded border border-amber-900/50">
            <span className="font-bold">Uyarı:</span> Seçtiğiniz değerler grid
            düzeninizle uyumlu değil. {warnings.join(" ")} Öğe görsel olarak
            çalışıyor gibi görünebilir ancak bu yerleşim sorunlarına yol
            açabilir.
          </div>
        );
      }
    }
    return null;
  };

  // Get grid-area options based on box number and task
  const getAreaOptions = () => {
    if (colCount === 0) return null;

    // Task-specific options for görev 14 (taskIndex 13) - Asymmetric Gallery
    if (taskIndex === 13) {
      if (boxNumber === 1) {
        // Büyük Öne Çıkan: 2 columns, 2 rows, starting at (1,1)
        return (
          <>
            <option value="1 / 1 / 3 / 3">
              1 / 1 / 3 / 3 (2x2 Kare - Sol Üst Köşe)
            </option>
            <option value="1 / 1 / -1 / 3">
              1 / 1 / -1 / 3 (1. Satırdan Sonuna, 1-2. Sütunlar)
            </option>
          </>
        );
      } else if (boxNumber === 2) {
        // Küçük Öğe 1: row 1, column 3
        return (
          <>
            <option value="1 / 3 / 2 / 4">
              1 / 3 / 2 / 4 (1. Satır, 3. Sütun)
            </option>
          </>
        );
      } else if (boxNumber === 3) {
        // Küçük Öğe 2: row 2, column 1
        return (
          <>
            <option value="2 / 1 / 3 / 2">
              2 / 1 / 3 / 2 (2. Satır, 1. Sütun)
            </option>
          </>
        );
      }
    }

    // Task-specific options for görev 8 (taskIndex 7) - Box 2 needs to be at column 3, rows 1-3
    if (taskIndex === 7 && boxNumber === 2) {
      return (
        <>
          <option value="1 / 3 / 3 / 4">
            1 / 3 / 3 / 4 (1-2. Satırlar, 3. Sütun)
          </option>
          <option value="1 / 3 / -1 / 4">
            1 / 3 / -1 / 4 (1. Satırdan Sonuna, 3. Sütun)
          </option>
        </>
      );
    }

    // Task-specific options for görev 13 (taskIndex 12)
    if (taskIndex === 12) {
      if (boxNumber === 1) {
        // İkon: rows 2-3, column 1
        return (
          <>
            <option value="2 / 1 / 4 / 2">
              2 / 1 / 4 / 2 (2-3. Satırlar, 1. Sütun)
            </option>
            <option value="2 / 1 / -1 / 2">
              2 / 1 / -1 / 2 (2. Satırdan Sonuna, 1. Sütun)
            </option>
          </>
        );
      } else if (boxNumber === 2) {
        // Başlık: row 2, columns 2 to end
        return (
          <>
            <option value="2 / 2 / 3 / -1">
              2 / 2 / 3 / -1 (2. Satır, 2. Sütundan Sonuna)
            </option>
            {colCount >= 5 && (
              <option value="2 / 2 / 3 / 6">
                2 / 2 / 3 / 6 (2. Satır, 2-5. Sütunlar)
              </option>
            )}
          </>
        );
      } else if (boxNumber === 3) {
        // Açıklama: row 3, columns 2 to end
        return (
          <>
            <option value="3 / 2 / 4 / -1">
              3 / 2 / 4 / -1 (3. Satır, 2. Sütundan Sonuna)
            </option>
            {colCount >= 5 && (
              <option value="3 / 2 / 4 / 6">
                3 / 2 / 4 / 6 (3. Satır, 2-5. Sütunlar)
              </option>
            )}
          </>
        );
      }
    }

    // Task-specific options for görev 12 (taskIndex 11)
    if (taskIndex === 11) {
      if (boxNumber === 1) {
        // Header: row 1, full width (4 columns)
        return (
          <>
            <option value="1 / 1 / 2 / -1">
              1 / 1 / 2 / -1 (İlk Satır, Tam Genişlik)
            </option>
            {colCount >= 4 && (
              <option value="1 / 1 / 2 / 5">
                1 / 1 / 2 / 5 (İlk Satır, 4 Sütun)
              </option>
            )}
          </>
        );
      } else if (boxNumber === 2) {
        // Sidebar: column 1, rows 2 to end
        return (
          <>
            <option value="2 / 1 / -1 / 2">
              2 / 1 / -1 / 2 (2. Satırdan Sonuna, 1. Sütun)
            </option>
            {rowCount >= 4 && (
              <option value="2 / 1 / 5 / 2">
                2 / 1 / 5 / 2 (2-4. Satırlar, 1. Sütun)
              </option>
            )}
          </>
        );
      } else {
        // Main Content: columns 2 to end, rows 2 to end
        return (
          <>
            <option value="2 / 2 / -1 / -1">
              2 / 2 / -1 / -1 (2. Satırdan Sonuna, 2. Sütundan Sonuna)
            </option>
            {rowCount >= 4 && colCount >= 4 && (
              <option value="2 / 2 / 5 / 5">
                2 / 2 / 5 / 5 (2-4. Satırlar, 2-4. Sütunlar)
              </option>
            )}
          </>
        );
      }
    }

    // Default options for other tasks
    if (boxNumber === 1) {
      return (
        <>
          <option value="1 / 1 / 2 / 2">1 / 1 / 2 / 2 (Default)</option>
          {colCount >= 2 && rowCount >= 2 && (
            <option value="1 / 1 / 3 / 3">1 / 1 / 3 / 3 (2x2 Kare)</option>
          )}
          <option value="1 / 1 / 2 / -1">1 / 1 / 2 / -1 (Tam Satır)</option>
          {colCount >= 3 && (
            <option value="1 / 1 / 2 / 4">1 / 1 / 2 / 4 (3 Sütun)</option>
          )}
          {colCount >= 4 && (
            <option value="1 / 1 / 2 / 5">1 / 1 / 2 / 5 (4 Sütun)</option>
          )}
        </>
      );
    } else if (boxNumber === 2) {
      return (
        <>
          <option value="1 / 1 / 2 / 2">1 / 1 / 2 / 2 (Sol Üst)</option>
          {rowCount >= 2 && (
            <option value="2 / 1 / 3 / 2">2 / 1 / 3 / 2 (Sol Alt)</option>
          )}
          {rowCount >= 4 && (
            <option value="2 / 1 / -1 / 2">
              2 / 1 / -1 / 2 (2. Satırdan Sonuna, 1. Sütun)
            </option>
          )}
        </>
      );
    } else {
      // Box 3 options - Footer specific options
      // For görev 11 (taskIndex 10), calculate actual last row based on 6 items
      let actualLastRow = rowCount;
      if (taskIndex === 10 && rowCount === 0) {
        const gridColsValue =
          state.isShorthandMode && state.gridTemplate
            ? state.gridTemplate.split("/")[1]?.trim() || state.gridCols
            : state.gridCols;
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
        actualLastRow =
          colCount === 0 || colCount === 1 ? 6 : Math.ceil(6 / colCount);
      } else if (rowCount === 0) {
        actualLastRow = 3;
      }

      const hasExplicitRows =
        state.gridRows && state.gridRows !== "" && state.gridRows !== "auto";

      return (
        <>
          {colCount > 0 && (
            <>
              <option value="1 / 1 / 2 / 2">
                1 / 1 / 2 / 2 (Sol Üst Köşe)
              </option>
              {/* Footer options - start at last row */}
              {/* Only show -1 option if explicit rows are set */}
              {hasExplicitRows && (
                <option value="-1 / 1 / -1 / -1">
                  -1 / 1 / -1 / -1 (Son Satır, Tam Genişlik - Sadece Açık
                  Satırlar İçin)
                </option>
              )}
              {actualLastRow >= 6 && (
                <option value="6 / 1 / -1 / -1">
                  6 / 1 / -1 / -1 (6. Satır, Tam Genişlik)
                </option>
              )}
              {actualLastRow >= 3 && actualLastRow < 6 && (
                <option value={`${actualLastRow} / 1 / -1 / -1`}>
                  {actualLastRow} / 1 / -1 / -1 ({actualLastRow}. Satır, Tam
                  Genişlik)
                </option>
              )}
              {colCount >= 3 && (
                <option value={`${actualLastRow} / 2 / -1 / -1`}>
                  {actualLastRow} / 2 / -1 / -1 (Son Satır, 2. Sütundan Sonuna)
                </option>
              )}
              {/* Add görev 12 option for box3 if not already handled by task-specific section */}
              {taskIndex !== 11 && colCount >= 4 && rowCount >= 4 && (
                <option value="2 / 2 / -1 / -1">
                  2 / 2 / -1 / -1 (2. Satırdan Sonuna, 2. Sütundan Sonuna)
                </option>
              )}
            </>
          )}
        </>
      );
    }
  };

  return (
    <div className="space-y-3 animate-slide-in">
      <div className="grid grid-cols-2 gap-3">
        {/* Grid Area */}
        <div className="col-span-2">
          <label className={labelClass}>
            grid-area {boxNumber === 1 ? "(Shorthand)" : ""}
          </label>
          <div className="text-xs text-blue-300 mb-2 font-mono bg-blue-950/30 p-1.5 rounded border border-blue-800/30">
            Format: <span className="text-white">row-start</span> /{" "}
            <span className="text-white">col-start</span> /{" "}
            <span className="text-white">row-end</span> /{" "}
            <span className="text-white">col-end</span>
          </div>
          <select
            className={selectClass}
            value={boxArea}
            onChange={(e) => {
              updateState(`${boxPrefix}Area`, e.target.value);
              if (e.target.value !== "auto" && e.target.value !== "") {
                if (boxCol !== "" && boxCol !== "auto") {
                  updateState(`${boxPrefix}Col`, "auto");
                }
                if (boxRow !== "" && boxRow !== "auto") {
                  updateState(`${boxPrefix}Row`, "auto");
                }
              }
            }}
          >
            <option value="" disabled>
              Seçiniz...
            </option>
            <option value="auto">auto</option>
            {getAreaOptions()}
          </select>
          {boxArea !== "" && boxArea !== "auto" && (
            <>
              <p className="text-xs text-blue-400 mt-1 bg-blue-900/20 p-2 rounded border border-blue-900/50">
                <span className="font-bold">Bilgi:</span> grid-area, grid-column
                ve grid-row&apos;un kısayoludur. grid-area kullandığınızda
                grid-column ve grid-row&apos;u ayrıca belirtmenize gerek yoktur.
              </p>
              {getAreaWarnings()}
            </>
          )}
        </div>

        {/* Grid Column */}
        <div className="col-span-2">
          <label className={labelClass}>grid-column</label>
          <select
            className={selectClass}
            value={boxCol}
            onChange={(e) => {
              updateState(`${boxPrefix}Col`, e.target.value);
              if (e.target.value !== "auto" && e.target.value !== "") {
                if (boxArea !== "" && boxArea !== "auto") {
                  updateState(`${boxPrefix}Area`, "auto");
                }
              }
            }}
          >
            <option value="" disabled>
              Seçiniz...
            </option>
            <option value="auto">auto (Varsayılan)</option>
            {getColumnOptions()}
          </select>
          <p className={descClass}>
            <span className="text-blue-400 font-bold">grid-column:</span> Grid
            öğesinin hangi sütunlarda yer alacağını belirler.{" "}
            <span className="font-mono text-slate-400">auto</span> varsayılan
            değerdir ve otomatik yerleşim sağlar.{" "}
            <span className="font-mono text-slate-400">2</span> gibi bir sayı
            seçtiğinizde, öğe{" "}
            <span className="font-semibold text-amber-400">
              2. grid çizgisinden
            </span>{" "}
            başlar (yani 2. sütunun başlangıcı).{" "}
            <span className="font-mono text-slate-400">span 2</span> 2 sütun
            kaplar, <span className="font-mono text-slate-400">1 / -1</span> tüm
            satırı kaplar.
          </p>
          {getColumnWarnings()}
        </div>

        {/* Grid Row */}
        <div className="col-span-2">
          <label className={labelClass}>grid-row</label>
          <select
            className={selectClass}
            value={boxRow}
            onChange={(e) => {
              updateState(`${boxPrefix}Row`, e.target.value);
              if (e.target.value !== "auto" && e.target.value !== "") {
                if (boxArea !== "" && boxArea !== "auto") {
                  updateState(`${boxPrefix}Area`, "auto");
                }
              }
            }}
          >
            <option value="" disabled>
              Seçiniz...
            </option>
            <option value="auto">auto (Varsayılan)</option>
            {getRowOptions()}
          </select>
          <p className={descClass}>
            <span className="text-blue-400 font-bold">grid-row:</span> Grid
            öğesinin hangi satırlarda yer alacağını belirler.{" "}
            <span className="font-mono text-slate-400">auto</span> varsayılan
            değerdir ve otomatik yerleşim sağlar.{" "}
            <span className="font-mono text-slate-400">2</span> gibi bir sayı
            seçtiğinizde, öğe{" "}
            <span className="font-semibold text-amber-400">
              2. grid çizgisinden
            </span>{" "}
            başlar (yani 2. satırın başlangıcı).{" "}
            <span className="font-mono text-slate-400">span 2</span> 2 satır
            kaplar, <span className="font-mono text-slate-400">1 / -1</span> tüm
            yüksekliği kaplar.
          </p>
          {getRowWarnings()}
        </div>
      </div>
    </div>
  );
}
