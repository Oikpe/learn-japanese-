import type { Stroke, WritingCell } from "./types.ts";

// A saved line uses normalized coordinates across five character positions.
export const LINE_COLUMNS = 5;

export function lineCells(characters: string[], lines: Stroke[][]): WritingCell[] {
  const cells: WritingCell[] = characters.map(character => ({ character, strokes: [] }));
  for (const [row, strokes] of lines.entries()) {
    for (const stroke of strokes) {
      if (!stroke.length) continue;
      let left = 1, right = 0;
      for (const point of stroke) { left = Math.min(left, point.x); right = Math.max(right, point.x); }
      const slots = Math.min(LINE_COLUMNS, characters.length - row * LINE_COLUMNS);
      const column = Math.min(slots - 1, Math.max(0, Math.floor((left + right) / 2 * slots)));
      const cell = cells[row * LINE_COLUMNS + column];
      if (cell) cell.strokes.push(stroke.map(point => ({ ...point, x: point.x * slots - column })));
    }
  }
  return cells;
}
