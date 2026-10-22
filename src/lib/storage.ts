import type { LearningState } from "./types";
import { validateBackupState } from "./backup";

let databasePromise: Promise<IDBDatabase> | undefined;

function openDatabase(): Promise<IDBDatabase> {
  if (!databasePromise) {
    databasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open("learn-japanese", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("learning");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error("Penyimpanan tidak tersedia."));
      request.onblocked = () => reject(new Error("Tutup tab aplikasi lain lalu coba lagi."));
    });
    databasePromise.catch(() => { databasePromise = undefined; });
  }
  return databasePromise;
}

export async function readLearningState(): Promise<LearningState | undefined> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = database.transaction("learning", "readonly").objectStore("learning").get("state");
    request.onsuccess = () => {
      if (request.result === undefined) resolve(undefined);
      else if (validateBackupState(request.result)) resolve(request.result);
      else reject(new Error("Data tersimpan belum dapat dibaca. Data asli tetap dipertahankan."));
    };
    request.onerror = () => reject(request.error);
  });
}

export async function writeLearningState(state: LearningState): Promise<void> {
  if (!validateBackupState(state)) throw new Error("Perubahan berisi data yang tidak valid. Data tersimpan tetap dipertahankan.");
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("learning", "readwrite");
    transaction.objectStore("learning").put(state, "state");
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error ?? new Error("Penyimpanan dibatalkan."));
  });
}
