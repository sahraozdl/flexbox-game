import { useEffect, useState, RefObject } from "react";

interface FlexOverlayData {
  direction: string;
  wrap: string;
  mainAxisStart: { x: number; y: number };
  mainAxisEnd: { x: number; y: number };
  crossAxisStart: { x: number; y: number };
  crossAxisEnd: { x: number; y: number };
  containerWidth: number;
  containerHeight: number;
}

export function useFlexOverlay(
  containerRef: RefObject<HTMLElement>,
  dependencies: string[] = []
) {
  const [overlayData, setOverlayData] = useState<FlexOverlayData | null>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const measure = () => {
      const style = window.getComputedStyle(element);
      const rect = element.getBoundingClientRect();

      const dir = style.flexDirection;
      const width = rect.width;
      const height = rect.height;

      // Eksen Hesaplama (Basitleştirilmiş görselleştirme için)
      // Row: Main Axis = Horizontal (Left -> Right)
      // Column: Main Axis = Vertical (Top -> Bottom)

      let mainStart = { x: 20, y: 20 };
      let mainEnd = { x: width - 40, y: 20 };
      let crossStart = { x: 20, y: 20 };
      let crossEnd = { x: 20, y: height - 40 };

      // Direction'a göre okların yerini ayarla
      if (dir.includes("row")) {
        // Main: Horizontal
        mainStart = { x: 40, y: height / 2 };
        mainEnd = { x: width - 40, y: height / 2 };
        // Cross: Vertical
        crossStart = { x: width / 2, y: 40 };
        crossEnd = { x: width / 2, y: height - 40 };

        if (dir === "row-reverse") {
          const temp = mainStart;
          mainStart = mainEnd;
          mainEnd = temp;
        }
      } else {
        // Main: Vertical
        mainStart = { x: width / 2, y: 40 };
        mainEnd = { x: width / 2, y: height - 40 };
        // Cross: Horizontal
        crossStart = { x: 40, y: height / 2 };
        crossEnd = { x: width - 40, y: height / 2 };

        if (dir === "column-reverse") {
          const temp = mainStart;
          mainStart = mainEnd;
          mainEnd = temp;
        }
      }

      setOverlayData({
        direction: dir,
        wrap: style.flexWrap,
        mainAxisStart: mainStart,
        mainAxisEnd: mainEnd,
        crossAxisStart: crossStart,
        crossAxisEnd: crossEnd,
        containerWidth: width,
        containerHeight: height,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, ...dependencies]);

  return overlayData;
}
