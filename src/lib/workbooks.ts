import type { Level } from "./curriculum.ts";
export type Workbook = { id: string; level: Level; year: number; sourceUrl: string; count: number; sha256: string; groups: { id: string; section: number; title: string; answers: { number: number | string; answer: number }[] }[] };
export function availableWorkbooks(books: Workbook[], level: Level): Workbook[] {
  return books.filter(book => book.level === level).slice().sort((a, b) => b.year - a.year || a.id.localeCompare(b.id));
}

export function snapshotWorkbook(book: Workbook): Workbook {
  return structuredClone(book);
}
export function sectionName(level: Level, section: number): string {
  if (level === "N1" || level === "N2") return section === 1 ? "Bahasa & membaca" : "Menyimak";
  return section === 1 ? "Kosakata" : section === 2 ? "Tata bahasa & membaca" : "Menyimak";
}
export function gradeWorkbook(book: Workbook, answers: Record<string, number>) {
  const questions = book.groups.flatMap(group => group.answers.map(item => ({ key: group.id + "-" + item.number, answer: item.answer, section: group.section })));
  return { score: questions.filter(item => answers[item.key] === item.answer).length, total: questions.length, answered: questions.filter(item => answers[item.key] !== undefined).length };
}
