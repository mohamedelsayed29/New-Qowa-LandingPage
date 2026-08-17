import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Cursor-lit square grid for the legacy section.
 *
 * The visible grid itself is CSS. This canvas only paints the active tile and
 * lets previous tiles fade away, which keeps the interaction crisp and cheap.
 */
const CELL = 64;
const LINE = 2;
const PEAK_ALPHA = 0.9;
const DECAY = 0.982;
const ALPHA_FLOOR = 0.004;

/**
 * The trail used to cycle five hues. Under the brutalist palette it is a
 * single accent, read from the `--brutal-lime-rgb` token so the canvas stays
 * in step with the stylesheet rather than carrying its own copy of the colour.
 * Falls back to the literal only if the token is somehow unavailable.
 */
function accentChannels() {
  const token = getComputedStyle(document.documentElement)
    .getPropertyValue("--brutal-lime-rgb")
    .trim();
  // The token is space-separated (`212 255 61`); canvas rgba() wants commas.
  return token ? token.split(/\s+/).join(", ") : "212, 255, 61";
}

type Cell = { rgb: string; alpha: number };

export function EventsGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host || prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cells: Cell[] = [];
    let cols = 0;
    let rows = 0;
    let frame = 0;
    let lastCol = -1;
    let lastRow = -1;
    const accent = accentChannels();

    const build = () => {
      const { width, height } = host.getBoundingClientRect();
      if (width === 0 || height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      cells = Array.from({ length: cols * rows }, () => ({
        rgb: accent,
        alpha: 0,
      }));
    };

    const draw = () => {
      frame = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const index = row * cols + col;
          const cell = cells[index];
          if (!cell) continue;

          cell.alpha *= DECAY;
          if (cell.alpha < ALPHA_FLOOR) continue;

          ctx.fillStyle = `rgba(${cell.rgb}, ${cell.alpha})`;
          ctx.fillRect(col * CELL + LINE, row * CELL + LINE, CELL - LINE, CELL - LINE);
        }
      }
    };

    const lightCell = (col: number, row: number) => {
      if (col < 0 || row < 0 || col >= cols || row >= rows) return;

      const index = row * cols + col;
      const cell = cells[index];
      if (!cell) return;

      cell.rgb = accent;
      cell.alpha = Math.max(cell.alpha, PEAK_ALPHA);
    };

    const lightPath = (fromCol: number, fromRow: number, toCol: number, toRow: number) => {
      const dx = toCol - fromCol;
      const dy = toRow - fromRow;
      const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);

      for (let step = 0; step <= steps; step++) {
        const t = step / steps;
        lightCell(Math.round(fromCol + dx * t), Math.round(fromRow + dy * t));
      }
    };

    const onMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;

      if (!inside) {
        lastCol = -1;
        lastRow = -1;
        return;
      }

      const col = Math.floor(x / CELL);
      const row = Math.floor(y / CELL);

      if (lastCol < 0 || lastRow < 0) {
        lightCell(col, row);
      } else {
        lightPath(lastCol, lastRow, col, row);
      }

      lastCol = col;
      lastRow = row;
    };

    build();
    frame = requestAnimationFrame(draw);

    const observer = new ResizeObserver(build);
    observer.observe(host);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("mousemove", onMove);
    };
  }, [prefersReduced]);

  return <canvas ref={canvasRef} className="sui-events-canvas" aria-hidden="true" />;
}
