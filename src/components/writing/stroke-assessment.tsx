"use client";

import type { HandwritingAssessment } from "@/lib/handwriting";

export function StrokeAssessment({ assessment, selected, onSelect }: {
  assessment: HandwritingAssessment;
  selected?: number;
  onSelect: (index: number) => void;
}) {
  return (
    <section className="stroke-assessment" aria-label="Hasil pemeriksaan goresan">
      <div role="status">
        <strong>{assessment.passed ? "Bentuk, arah, dan urutan mendekati panduan." : "Ada bagian yang perlu dibandingkan lagi."}</strong>
        <p>Kamu membuat {assessment.actual} goresan; panduan memiliki {assessment.expected}.</p>
      </div>
      <div className="stroke-results">
        {assessment.strokes.map(stroke => (
          <button key={stroke.index} aria-pressed={selected === stroke.index} onClick={() => onSelect(stroke.index)}>
            <span className={stroke.issues.length ? "stroke-needs-work" : "stroke-ok"}>{stroke.index + 1}</span>
            <span>
              <strong>Goresan {stroke.index + 1}</strong>
              <span>{stroke.issues.length === 0 ? "Mendekati panduan." : [
                stroke.issues.includes("extra") && "Goresan tambahan.",
                stroke.issues.includes("shape") && "Bentuk atau panjang belum mendekati contoh.",
                stroke.issues.includes("direction") && "Arah tampaknya terbalik.",
                stroke.issues.includes("order") && `Seharusnya urutan ${stroke.expectedIndex + 1}.`,
                stroke.issues.includes("placement") && "Periksa titik mulai dan titik akhir.",
              ].filter(Boolean).join(" ")}</span>
            </span>
          </button>
        ))}
      </div>
      {assessment.missing.length > 0 && <p>Belum ada pasangan untuk goresan panduan: {assessment.missing.map(index => index + 1).join(", ")}.</p>}
      <p className="small-print">Ketuk hasil untuk menyorot tinta aslimu. Pemeriksaan geometris ini bukan OCR atau penilaian guru; variasi tulisan tangan bisa berbeda dari contoh.</p>
    </section>
  );
}
