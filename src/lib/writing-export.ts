import type { WritingCell } from "./types";

export function downloadWriting(cells: WritingCell[], rowLength = 8) {
  const size = 180, columns = Math.min(rowLength, cells.length);
  const canvas = document.createElement("canvas");
  canvas.width = columns * size;
  canvas.height = Math.ceil(cells.length / columns) * size;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Gambar belum bisa dibuat di browser ini.");
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#202e48";
  context.fillStyle = "#202e48";
  context.lineWidth = 3;
  context.lineCap = "round";
  context.lineJoin = "round";
  cells.forEach((cell, index) => {
    const left = index % columns * size, top = Math.floor(index / columns) * size;
    for (const stroke of cell.strokes) {
      if (!stroke.length) continue;
      context.beginPath();
      if (stroke.length === 1) {
        context.arc(left + stroke[0].x * size, top + stroke[0].y * size, 1.5, 0, Math.PI * 2);
        context.fill();
      } else {
        context.moveTo(left + stroke[0].x * size, top + stroke[0].y * size);
        for (const point of stroke.slice(1)) context.lineTo(left + point.x * size, top + point.y * size);
        context.stroke();
      }
    }
  });
  const anchor = document.createElement("a");
  anchor.download = "tulisan-jepang.png";
  anchor.href = canvas.toDataURL("image/png");
  anchor.click();
}
