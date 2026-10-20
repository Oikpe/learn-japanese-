import { CAFE_WORDS } from "@/lib/scenes";

export function VocabularyPicture({ wordId }: { wordId: string }) {
  const word = CAFE_WORDS.find(candidate => candidate.id === wordId);
  if (!word) return null;
  return <div className="vocabulary-picture"><img src="/images/morning-cafe.webp" alt={`Contoh ${word.meaning.toLowerCase()} dalam ilustrasi kedai`} loading="lazy" width="1400" height="933" style={{ transformOrigin: `${word.x}% ${word.y}%`, objectPosition: `${word.x}% ${word.y}%` }} /></div>;
}
