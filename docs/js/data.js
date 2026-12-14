// Word data: the A1-B2 core (always loaded) and the big search dictionary (loaded on demand).

export const LEVELS = ["A1", "A2", "B1", "B2"];
export const POS_RU = {
  n: "сущ.", v: "глаг.", modal: "модальн.", adj: "прил.", adv: "нареч.", prep: "предлог",
  pron: "местоим.", det: "определ.", conj: "союз", num: "числ.", intj: "межд.", part: "частица",
  phr: "фраза", abbr: "сокр.", prefix: "приставка", suffix: "суффикс",
};

let core = [];
const byWord = new Map();   // lower-case word -> core entries
const byForm = new Map();   // lower-case form -> base words
let dictRows = null;        // [word, pos, ru, gloss, forms]
let dictIndex = null;       // lower-case word -> row
let dictPromise = null;

function addForm(form, base) {
  for (const variant of form.split("/")) {
    const f = variant.replace(/\s*\(.*\)$/, "").trim().toLowerCase();
    if (!f || f === base.toLowerCase() || f.includes(" ")) continue;
    const list = byForm.get(f) || [];
    if (!list.includes(base)) byForm.set(f, [...list, base]);
  }
}

export async function loadCore() {
  const res = await fetch("data/core.json");
  if (!res.ok) throw new Error(`core.json: ${res.status}`);
  core = await res.json();
  for (const e of core) {
    const key = e.w.toLowerCase();
    byWord.set(key, [...(byWord.get(key) || []), e]);
    for (const [, form] of e.f) addForm(form, e.w);
  }
  // Within one word, the easier part of speech comes first: go (verb, A1) before go (noun, B1).
  for (const list of byWord.values()) list.sort((a, b) => LEVELS.indexOf(a.l) - LEVELS.indexOf(b.l));
  return core;
}

export function loadDict() {
  if (dictPromise) return dictPromise;
  dictPromise = fetch("data/dict.json")
    .then((res) => {
      if (!res.ok) throw new Error(`dict.json: ${res.status}`);
      return res.json();
    })
    .then((rows) => {
      dictRows = rows;
      dictIndex = new Map(rows.map((r) => [r[0].toLowerCase(), r]));
      for (const r of rows) {
        if (!r[4]) continue;
        const forms = r[4].startsWith("pl:") ? [r[4].slice(3)] : r[4].split("|");
        forms.forEach((f) => addForm(f, r[0]));
      }
      return rows;
    })
    .catch((err) => {
      dictPromise = null;
      throw err;
    });
  return dictPromise;
}

export const coreWords = () => core;
export const coreById = (id) => core[id];
export const coreByWord = (word) => byWord.get(word.toLowerCase()) || [];
export const dictLoaded = () => dictRows !== null;
export const dictEntry = (word) => (dictIndex ? dictIndex.get(word.toLowerCase()) : undefined);
export const levelOf = (word) => (coreByWord(word)[0] || {}).l || "";

/** Dictionary-row forms as label/value pairs for the word card. */
export function dictForms(row) {
  if (!row || !row[4]) return [];
  if (row[4].startsWith("pl:")) return [["мн. число", row[4].slice(3)]];
  const labels = ["he/she/it", "Past Simple", "Past Participle (V3)", "-ing"];
  return row[4].split("|").map((f, i) => [labels[i], f]);
}

const CYRILLIC = /[а-яё]/i;
const MAX_RESULTS = 60;

/**
 * Search English words by prefix and by inflected form (went -> go),
 * or Russian text inside translations. Returns [{word, kind, entry|row, via}].
 */
export function search(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return CYRILLIC.test(q) ? searchRussian(q) : searchEnglish(q);
}

function searchEnglish(q) {
  const out = [];
  const seen = new Set();
  const push = (word, via) => {
    const key = word.toLowerCase();
    if (seen.has(key) || out.length >= MAX_RESULTS) return;
    seen.add(key);
    const entries = coreByWord(word);
    if (entries.length) out.push({ word, kind: "core", entry: entries[0], via });
    else if (dictEntry(word)) out.push({ word, kind: "dict", row: dictEntry(word), via });
  };
  if (byWord.has(q) || dictEntry(q)) push(byWord.has(q) ? byWord.get(q)[0].w : dictEntry(q)[0]);
  (byForm.get(q) || []).forEach((base) => push(base, q));
  const corePrefix = core.filter((e) => e.w.toLowerCase().startsWith(q))
    .sort((a, b) => a.w.length - b.w.length || a.w.localeCompare(b.w));
  corePrefix.forEach((e) => push(e.w));
  if (dictRows) {
    for (const r of dictRows) {
      if (out.length >= MAX_RESULTS) break;
      if (r[0].toLowerCase().startsWith(q)) push(r[0]);
    }
  }
  return out;
}

const NO_MATCH = 9;

const splitParts = (text) => text.toLowerCase().split(/[,;]/).map((p) => p.replace(/\(.*?\)/g, "").trim());

/**
 * 0: the main translation is exactly the query, 1: another translation is,
 * 2: the main translation starts with it, 3: it appears as a word anywhere.
 */
function russianRank(texts, q, wordRe) {
  if (!texts.length) return NO_MATCH;
  const first = splitParts(texts[0]);
  if (first.includes(q)) return 0;
  if (texts.slice(1).some((t) => splitParts(t).includes(q))) return 1;
  if (first[0] && first[0].startsWith(q)) return 2;
  return texts.some((t) => wordRe.test(t)) ? 3 : NO_MATCH;
}

function searchRussian(q) {
  const wordRe = new RegExp(`(^|[^а-яё])${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i");
  const seen = new Set();
  const coreHits = core.map((e) => [russianRank(e.tr, q, wordRe), e]).filter(([r]) => r < NO_MATCH)
    .sort((a, b) => a[0] - b[0] || LEVELS.indexOf(a[1].l) - LEVELS.indexOf(b[1].l));
  const out = [];
  for (const [, e] of coreHits) {
    if (out.length >= MAX_RESULTS) return out;
    if (seen.has(e.w)) continue;
    seen.add(e.w);
    out.push({ word: e.w, kind: "core", entry: e });
  }
  if (!dictRows) return out;
  const dictHits = dictRows.map((r) => [russianRank([r[3]], q, wordRe), r]).filter(([r]) => r < 3)
    .sort((a, b) => a[0] - b[0]);
  for (const [, r] of dictHits) {
    if (out.length >= MAX_RESULTS) break;
    if (seen.has(r[0])) continue;
    seen.add(r[0]);
    out.push({ word: r[0], kind: "dict", row: r });
  }
  return out;
}
