import type { CourseStep, StudyStep } from "./course-types.ts";
import { KANA } from "./content.ts";

export function stepPhase(step: CourseStep): string {
  return step.kind === "study" ? "Pelajari" : step.kind === "practice" ? "Terapkan" : step.audioFirst ? "Simak & bahas" : "Latihan & pembahasan";
}

// Pages subdivide published steps without changing their IDs or saved answers.
export function studyPages(step: CourseStep): StudyStep[] {
  if (step.kind !== "study") return [{ id: step.id, kind: "study", title: step.title, subject: step.subject, body: [] }];
  const { sections, kana, ...base } = step;
  const pages: StudyStep[] = [];
  if (kana && Array.from(kana).length > 5) {
    pages.push({ ...base, title: "Sebelum membaca", words: undefined });
    const groups: string[][] = [];
    for (const char of Array.from(kana)) {
      const last = groups.at(-1);
      const row = KANA.find(item => item.character === char)?.group;
      if (!last || last.length === 5 || KANA.find(item => item.character === last[0])?.group !== row) groups.push([char]);
      else last.push(char);
    }
    for (const chars of groups) {
      const group = chars.join("");
      pages.push({ ...base, title: group, body: ["Dengarkan setiap huruf, lalu tirukan. Pilih huruf untuk melihat urutan tulisannya. Ulangi kelompok ini tanpa melihat bacaan sebelum melanjutkan."], kana: group,
        words: Array.from(group).map(character => ({ japanese: character, reading: KANA.find(item => item.character === character)?.romaji ?? character, meaning: "Bunyi kana" })) });
    }
    if (step.words?.length) pages.push({ ...base, title: "Gabungkan menjadi kata", body: ["Baca kata berikut per ketukan. Cocokkan hurufnya dengan kelompok yang baru dipelajari, lalu dengarkan untuk membandingkan."], words: step.words });
  } else {
    pages.push({ ...base, kana, ...(sections?.length ? { example: undefined, translation: undefined } : {}) });
  }
  for (const section of sections ?? []) pages.push({ ...base, title: section.title, body: [], words: undefined, kana: undefined, kanji: undefined, example: undefined, translation: undefined, sections: [section] });
  if (sections?.length && step.example) pages.push({ ...base, title: "Baca contoh utuh", body: ["Gunakan pola yang baru dipelajari untuk membaca contoh berikut. Sebutkan hubungan setiap bagian sebelum membuka latihan."], words: undefined, kana: undefined, kanji: undefined });
  return pages;
}
