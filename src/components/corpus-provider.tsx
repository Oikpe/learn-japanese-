"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionaryIndex, loadCorpus, LEVELS, type Vocab, type KanjiEntry } from "@/lib/curriculum";
import { WORDS } from "@/lib/content";

const CorpusContext = createContext({ words: [] as Vocab[], kanji: [] as KanjiEntry[], index: new Map<string, Vocab>(), error: "", retry: () => {} });
export function CorpusProvider({ children }: { children: ReactNode }) {
  const [words, setWords] = useState<Vocab[]>([]);
  const [kanji, setKanji] = useState<KanjiEntry[]>([]);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    Promise.all([loadCorpus<Vocab[]>("dictionary.json"), Promise.all(LEVELS.map(level => loadCorpus<KanjiEntry[]>(`kanji/${level.toLowerCase()}.json`)))]).then(([dictionary, characters]) => {
      if (active) { setWords(dictionary); setKanji(characters.flat()); setError(""); }
    }).catch(error => { if (active) setError(error.message); });
    return () => { active = false; };
  }, [retry]);
  const index = useMemo(() => {
    const dictionary = dictionaryIndex(words);
    // The Indonesian introductory definitions take precedence for these words.
    for (const word of WORDS) dictionary.set(word.japanese, { id: word.id, word: word.japanese, reading: word.reading, romaji: "", meanings: [word.meaning], level: "N5" });
    return dictionary;
  }, [words]);
  return <CorpusContext.Provider value={{ words, kanji, index, error, retry: () => setRetry(value => value + 1) }}>{children}</CorpusContext.Provider>;
}
export const useCorpus = () => useContext(CorpusContext);
