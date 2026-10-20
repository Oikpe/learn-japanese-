import type { Stroke } from "./types.ts";

export type Coordinate = { x: number; y: number };
export type Strictness = "relaxed" | "standard" | "strict";
export type StrokeFeedback = {
  index: number;
  expectedIndex: number;
  issues: ("shape" | "direction" | "order" | "placement" | "extra")[];
};
export type HandwritingAssessment = {
  expected: number;
  actual: number;
  missing: number[];
  strokes: StrokeFeedback[];
  passed: boolean;
};

function distance(first: Coordinate, second: Coordinate) {
  return Math.hypot(first.x - second.x, first.y - second.y);
}

export function resampleStroke(points: Coordinate[], count = 40): Coordinate[] {
  if (!points.length) return [];
  const lengths = [0];
  for (let index = 1; index < points.length; index++) {
    lengths.push(lengths[index - 1] + distance(points[index - 1], points[index]));
  }
  const total = lengths[lengths.length - 1];
  if (total < 0.00001) return Array.from({ length: count }, () => ({ ...points[0] }));
  let segment = 1;
  return Array.from({ length: count }, (_, index) => {
    const target = total * index / (count - 1);
    while (segment < lengths.length - 1 && lengths[segment] < target) segment++;
    const ratio = (target - lengths[segment - 1]) / (lengths[segment] - lengths[segment - 1] || 1);
    return {
      x: points[segment - 1].x + (points[segment].x - points[segment - 1].x) * ratio,
      y: points[segment - 1].y + (points[segment].y - points[segment - 1].y) * ratio,
    };
  });
}

function pathLength(points: Coordinate[]) {
  return points.slice(1).reduce((total, point, index) => total + distance(points[index], point), 0);
}

function pathDistance(first: Coordinate[], second: Coordinate[]) {
  return first.reduce((total, point, index) => total + distance(point, second[index]), 0) / first.length;
}

export function assessHandwriting(
  strokes: Stroke[],
  templates: Coordinate[][],
  strictness: Strictness = "standard",
): HandwritingAssessment {
  const tolerance = { relaxed: 0.18, standard: 0.125, strict: 0.085 }[strictness];
  const sampled = strokes.map(stroke => resampleStroke(stroke));
  const references = templates.map(stroke => resampleStroke(stroke));
  const candidates = sampled.flatMap((stroke, index) => references.map((reference, expectedIndex) => {
    const forward = pathDistance(stroke, reference);
    const backward = pathDistance(stroke, reference.slice().reverse());
    return { index, expectedIndex, forward, backward, cost: Math.min(forward, backward) };
  })).sort((first, second) => first.cost - second.cost);
  const matches = new Map<number, typeof candidates[number]>();
  const used = new Set<number>();
  for (const candidate of candidates) {
    if (matches.has(candidate.index) || used.has(candidate.expectedIndex)) continue;
    matches.set(candidate.index, candidate);
    used.add(candidate.expectedIndex);
  }
  const feedback = sampled.map((stroke, index): StrokeFeedback => {
    const match = matches.get(index);
    if (!match) return { index, expectedIndex: -1, issues: ["extra"] };
    const reference = references[match.expectedIndex];
    if (!stroke.length || !reference.length || stroke.some(point => !Number.isFinite(point.x) || !Number.isFinite(point.y))) {
      return { index, expectedIndex: match.expectedIndex, issues: ["shape"] };
    }
    const reversed = match.backward + 0.035 < match.forward;
    const oriented = reversed ? stroke.slice().reverse() : stroke;
    const lengthRatio = pathLength(stroke) / Math.max(0.001, pathLength(reference));
    const issues: StrokeFeedback["issues"] = [];
    if (match.cost > tolerance || lengthRatio < 0.5 || lengthRatio > 1.8) issues.push("shape");
    if (reversed) issues.push("direction");
    if (match.expectedIndex !== index) issues.push("order");
    if (distance(oriented[0], reference[0]) > tolerance * 1.5 ||
      distance(oriented[oriented.length - 1], reference[reference.length - 1]) > tolerance * 1.5) {
      issues.push("placement");
    }
    return { index, expectedIndex: match.expectedIndex, issues };
  });
  const missing = references.flatMap((_, index) => used.has(index) ? [] : [index]);
  return {
    expected: references.length,
    actual: strokes.length,
    missing,
    strokes: feedback,
    passed: references.length > 0 && missing.length === 0 && feedback.every(stroke => stroke.issues.length === 0),
  };
}
