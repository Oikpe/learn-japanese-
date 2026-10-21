/* Local assets only. Licenses and original versions: /vendor/readings/manifest.json */
importScripts("/vendor/readings/kuromoji.js", "/vendor/readings/wanakana.min.js");
let tokenizer;
function prepare() {
  if (!tokenizer) tokenizer = new Promise((resolve, reject) => {
    kuromoji.builder({ dicPath: "/vendor/readings/dict/" }).build((error, result) => error ? reject(error) : resolve(result));
  }).catch(error => { tokenizer = undefined; throw error; });
  return tokenizer;
}
self.onmessage = async ({ data }) => {
  try {
    if (typeof data.text !== "string" || data.text.length > 5000) throw new Error("Teks terlalu panjang untuk bantuan bacaan.");
    const tokens = (await prepare()).tokenize(data.text);
    let unknown = false;
    const romaji = tokens.map(token => {
      const surface = token.surface_form;
      if (token.pos === "助詞") {
        if (surface === "は") return "wa";
        if (surface === "へ") return "e";
        if (surface === "を") return "o";
      }
      const reading = token.reading || surface;
      if (/\p{Script=Han}/u.test(reading)) unknown = true;
      return wanakana.toRomaji(reading, { upcaseKatakana: false });
    }).join(" ").replace(/\s+([.,!?、。！？）」』])/g, "$1").replace(/([（「『])\s+/g, "$1").trim();
    self.postMessage({ id: data.id, romaji, unknown });
  } catch (error) {
    self.postMessage({ id: data.id, error: error instanceof Error ? error.message : "Kamus bacaan gagal dimuat." });
  }
};
