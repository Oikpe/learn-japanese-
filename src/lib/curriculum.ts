export const LEVELS = ["N5", "N4", "N3", "N2", "N1"] as const;
export type Level = typeof LEVELS[number];
export type Example = { ja: string; en: string; furigana?: string; tatoeba_id?: number };
export type Vocab = { id: string; word: string; reading: string; romaji: string; meanings: string[]; level: Level; examples?: Example[]; pos?: string[] };
export type KanjiEntry = { character: string; level: Level; strokes: number; radical: string; onyomi: string[]; kunyomi: string[]; meanings: string[]; words: string[] };
export type GrammarEntry = { id: string; pattern: string; reading?: string; romaji: string; level: Level; meaning: string; formation: string; examples: Example[]; notes?: string };
export type Resource = { source: string; url: string; name: string; level: string; year: number; format: string; sourceUrl: string; available?: boolean; verifiedAt?: string };
export const COUNTS = {
  N5: { vocab: 674, kanji: 84, grammar: 81 }, N4: { vocab: 630, kanji: 169, grammar: 98 },
  N3: { vocab: 1659, kanji: 387, grammar: 101 }, N2: { vocab: 1778, kanji: 398, grammar: 123 }, N1: { vocab: 3070, kanji: 1345, grammar: 123 },
};

const requests = new Map<string, Promise<unknown>>();
export function loadCorpus<T>(path: string): Promise<T> {
  if (!requests.has(path)) requests.set(path, fetch(`/data/curriculum/${path}`).then(response => {
    if (!response.ok) throw new Error("Materi belum berhasil dimuat. Periksa koneksi lalu coba lagi.");
    return response.json();
  }).catch(error => { requests.delete(path); throw error; }));
  return requests.get(path) as Promise<T>;
}

export function dictionaryIndex(words: Vocab[]) {
  const index = new Map<string, Vocab>();
  for (const word of words) {
    if (!index.has(word.word)) index.set(word.word, word);
    if (!index.has(word.reading)) index.set(word.reading, word);
  }
  return index;
}

export function tokenizeJapanese(text: string, dictionary: Map<string, Vocab>): { text: string; word?: Vocab }[] {
  const segmenter = new Intl.Segmenter("ja", { granularity: "word" });
  return Array.from(segmenter.segment(text), segment => ({ text: segment.segment, word: dictionary.get(segment.segment) }));
}

export function quizChoices(correct: string, candidates: string[], seed: number): string[] {
  const unique = [...new Set(candidates)].filter(candidate => candidate !== correct && candidate.trim());
  const pool: string[] = [];
  // A stable shuffle avoids answer changes while the user is choosing.
  let random = seed >>> 0;
  while (pool.length < 3 && unique.length) {
    random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
    pool.push(unique.splice(random % unique.length, 1)[0]);
  }
  pool.splice(seed % (pool.length + 1), 0, correct);
  return pool;
}
