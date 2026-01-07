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
}

export function useGridOverlay(gridRef: RefObject<HTMLElement>, dependencies: string[] = []) {
  const [dimensions, setDimensions] = useState<GridDimensions>({
    cols: [],
    rows: [],
    colGap: 0,
    rowGap: 0,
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
            end: currentPos + size
          });
          currentPos += size + gap;
        });

        return tracks;
      };

      const gapCol = parseFloat(style.columnGap) || 0;
      const gapRow = parseFloat(style.rowGap) || 0;
      
      const colSizes = parseTrackSizes(style.gridTemplateColumns);
      const rowSizes = parseTrackSizes(style.gridTemplateRows);

      setDimensions({
        cols: getTracks(colSizes, gapCol),
        rows: getTracks(rowSizes, gapRow),
        colGap: gapCol,
        rowGap: gapRow
      });
    };

    measureGrid();
    const observer = new ResizeObserver(measureGrid);
    observer.observe(element);

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gridRef, ...dependencies]);

  return dimensions;
}