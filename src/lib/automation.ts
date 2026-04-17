import { Point, InteractiveElement } from "../types";

/**
 * Distills interactive elements from the current viewport (Simulated).
 * Mapping them to a 100x100 grid.
 */
export function getDistilledDOM(elements: HTMLElement[]): InteractiveElement[] {
  const viewWidth = window.innerWidth;
  const viewHeight = window.innerHeight;

  return elements.map((el, index) => {
    const rect = el.getBoundingClientRect();
    const x = Math.round(((rect.left + rect.width / 2) / viewWidth) * 100);
    const y = Math.round(((rect.top + rect.height / 2) / viewHeight) * 100);

    return {
      id: index,
      tag: el.tagName,
      text: el.textContent?.trim().substring(0, 30) || '',
      placeholder: (el as HTMLInputElement).placeholder || '',
      gridPos: { x, y },
      isVisible: rect.width > 0 && rect.height > 0
    };
  }).filter(item => item.isVisible);
}

/**
 * Generates a human-like Bezier path between two points.
 */
export function generateBezierPath(start: Point, end: Point): Point[] {
  const controlPoint = {
    x: start.x + (end.x - start.x) * Math.random(),
    y: start.y - (end.y - start.y) * Math.random()
  };

  const points: Point[] = [];
  // Number of steps can simulate speed/jitter
  const steps = 20 + Math.floor(Math.random() * 20);
  
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = Math.pow(1 - t, 2) * start.x + 2 * (1 - t) * t * controlPoint.x + Math.pow(t, 2) * end.x;
    const y = Math.pow(1 - t, 2) * start.y + 2 * (1 - t) * t * controlPoint.y + Math.pow(t, 2) * end.y;
    points.push({ x: Math.round(x), y: Math.round(y) });
  }
  return points;
}

/**
 * Human-like typing delay simulator.
 */
export function getTypingDelay(char: string): number {
  const base = 50;
  const variance = Math.random() * 150;
  // Slighter longer delay for capitals or spaces
  if (/[A-Z ]/.test(char)) return base + variance + 50;
  return base + variance;
}
