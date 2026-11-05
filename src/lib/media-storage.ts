import type { Cue } from "./subtitles";
export type MediaSession = { id: string; name: string; file: Blob; cues: Cue[]; offset: number; createdAt: string };
function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("learn-japanese-media", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("sessions", { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error("Penyimpanan video tidak dapat dibuka."));
    request.onblocked = () => reject(new Error("Tutup tab video lain lalu coba kembali."));
  });
}
export async function readMediaSessions(): Promise<MediaSession[]> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("sessions", "readonly");
    const request = transaction.objectStore("sessions").getAll();
    request.onsuccess = () => resolve(request.result.sort((a: MediaSession, b: MediaSession) => b.createdAt.localeCompare(a.createdAt)));
    request.onerror = () => reject(new Error("Daftar video gagal dibaca."));
    transaction.oncomplete = () => db.close();
    transaction.onabort = transaction.onerror = () => { db.close(); reject(new Error("Daftar video gagal dibaca. Coba muat ulang.")); };
  });
}
export async function writeMediaSession(session: MediaSession): Promise<void> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("sessions", "readwrite");
    transaction.objectStore("sessions").put(session);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = transaction.onabort = () => { db.close(); reject(new Error("Video belum tersimpan. Ruang perangkat mungkin penuh. Unduh transkrip sebagai cadangan.")); };
  });
}
export async function deleteMediaSession(id: string): Promise<void> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("sessions", "readwrite");
    transaction.objectStore("sessions").delete(id);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = transaction.onabort = () => { db.close(); reject(new Error("Video belum berhasil dihapus.")); };
  });
}
