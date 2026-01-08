import { useEffect, useState, RefObject } from "react";

interface TrackPosition {
  start: number;
  end: number;
}

interface GridDimensions {
  cols: TrackPosition[];
  rows: TrackPosition[];
  colGap: number;
  rowGap: number;
  hasExplicitCols: boolean;
  hasExplicitRows: boolean;
}

export function useGridOverlay(
  gridRef: RefObject<HTMLElement>,
  dependencies: string[] = []
) {
  const [dimensions, setDimensions] = useState<GridDimensions>({
    cols: [],
    rows: [],
    colGap: 0,
    rowGap: 0,
    hasExplicitCols: false,
    hasExplicitRows: false,
  });

  useEffect(() => {
    const element = gridRef.current;
    if (!element) return;

    const measureGrid = () => {
      const style = window.getComputedStyle(element);

      // GÜVENLİ PARSE FONKSİYONU
      // Regex yerine String manipülasyonu kullanıyoruz.
      const parseTrackSizes = (template: string) => {
        if (!template || template === "none") return [];

        // 1. Köşeli parantez içindeki satır isimlerini sil (örn: [line-name])
        const cleanString = template.replace(/\[.*?\]/g, "");

        // 2. Boşluklardan böl ve sadece dolu olanları al
        const sizes = cleanString
          .trim()
          .split(/\s+/)
          .filter((s) => s.length > 0) // Boş stringleri at
          .map((s) => parseFloat(s)); // Sayıya çevir

        // 3. NaN olanları (hatalı parse) filtrele
        return sizes.filter((s) => !isNaN(s));
      };

      const getTracks = (sizes: number[], gap: number) => {
        const tracks: TrackPosition[] = [];
        let currentPos = 0;

        sizes.forEach((size) => {
          tracks.push({
            start: currentPos,
            end: currentPos + size,
          });
          currentPos += size + gap;
        });

        return tracks;
      };

      const gapCol = parseFloat(style.columnGap) || 0;
      const gapRow = parseFloat(style.rowGap) || 0;

      const colSizes = parseTrackSizes(style.gridTemplateColumns);
      const rowSizes = parseTrackSizes(style.gridTemplateRows);

      const hasExplicitCols =
        style.gridTemplateColumns && style.gridTemplateColumns !== "none";
      const hasExplicitRows =
        style.gridTemplateRows &&
        style.gridTemplateRows !== "none" &&
        style.gridTemplateRows !== "auto";

      // If rows are implicit, try to detect them from actual grid items
      let finalRows = getTracks(rowSizes, gapRow);
      if (!hasExplicitRows) {
        // Measure actual grid items to detect implicit rows
        const children = Array.from(element.children) as HTMLElement[];
        if (children.length > 0) {
          // Get container position for relative calculations
          const containerRect = element.getBoundingClientRect();

          // Collect all row boundaries (tops and bottoms of all items)
          const rowBoundaries = new Map<number, "start" | "end">();

          children.forEach((child) => {
            const rect = child.getBoundingClientRect();
            // Calculate relative positions within container (accounting for border/padding)
            const containerStyle = window.getComputedStyle(element);
            const borderTop = parseFloat(containerStyle.borderTopWidth) || 0;
            const paddingTop = parseFloat(containerStyle.paddingTop) || 0;

            const relativeTop =
              rect.top - containerRect.top - borderTop - paddingTop;
            const relativeBottom =
              rect.bottom - containerRect.top - borderTop - paddingTop;

            // Round to avoid floating point precision issues, but keep more precision
            const roundedTop = Math.round(relativeTop * 10) / 10;
            const roundedBottom = Math.round(relativeBottom * 10) / 10;

            // Track both start and end positions
            if (
              !rowBoundaries.has(roundedTop) ||
              rowBoundaries.get(roundedTop) === "end"
            ) {
              rowBoundaries.set(roundedTop, "start");
            }
            if (
              !rowBoundaries.has(roundedBottom) ||
              rowBoundaries.get(roundedBottom) === "start"
            ) {
              rowBoundaries.set(roundedBottom, "end");
            }
          });

          // Sort all boundaries
          const sortedBoundaries = Array.from(rowBoundaries.keys()).sort(
            (a, b) => a - b
          );

          if (sortedBoundaries.length > 1) {
            const implicitRows: TrackPosition[] = [];

            // Create rows from boundaries
            for (let i = 0; i < sortedBoundaries.length - 1; i++) {
              const start = sortedBoundaries[i];
              const end = sortedBoundaries[i + 1];

              // Create a row if there's a meaningful height (at least 10px to account for gaps)
              if (end - start >= 10) {
                implicitRows.push({
                  start: start,
                  end: end,
                });
              }
            }

            // If we have rows, use them; otherwise fall back to calculated
            if (implicitRows.length > 0) {
              finalRows = implicitRows;
            }
          }
        }
      }

      setDimensions({
        cols: getTracks(colSizes, gapCol),
        rows: finalRows,
        colGap: gapCol,
        rowGap: gapRow,
        hasExplicitCols: !!hasExplicitCols,
        hasExplicitRows: !!hasExplicitRows,
      });
    };

    // Use setTimeout to ensure DOM is fully rendered and layout is complete
    const timeoutId = setTimeout(() => {
      measureGrid();
    }, 10);

    const observer = new ResizeObserver(() => {
      // Debounce measurements to avoid excessive calculations
      setTimeout(measureGrid, 10);
    });
    observer.observe(element);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gridRef, ...dependencies]);

  return dimensions;
}
