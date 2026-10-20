export function createId(): string {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  const values = new Uint32Array(4);
  globalThis.crypto.getRandomValues(values);
  return `${Date.now().toString(36)}-${Array.from(values, value => value.toString(36)).join("-")}`;
}
