// What to study: builds the review queue and turns card keys into word data.
import * as store from "./store.js";
import { coreById, coreByWord, coreWords, dictEntry, LEVELS } from "./data.js";
import { isDue, isLearned, markKnown, newCard } from "./srs.js";

export const coreKey = (entry) => `c:${entry.id}`;
export const dictKey = (word) => `d:${word}`;

/** Word data for a card key, or null when the word is gone from the data. */
export function wordFor(key) {
  if (key.startsWith("c:")) {
    const e = coreById(Number(key.slice(2)));
    return e ? { key, w: e.w, p: e.p, l: e.l, tr: e.tr, ru: e.ru, ipa: e.ipa, ex: e.ex, f: e.f } : null;
  }
  const extra = store.get().extra[key];
  return extra ? { key, ex: [], f: [], ...extra } : null;
}

export function isStudying(key) {
  return Boolean(store.get().cards[key]);
}

export function startStudying(key, extra) {
  if (isStudying(key)) return;
  store.setCard(key, { ...newCard(), manual: true }, extra);
}

/** Marks a word as already known; it skips learning and counts as learned. */
export function markWordKnown(key, extra) {
  const card = store.get().cards[key] || newCard();
  store.setCard(key, markKnown(card), extra);
}

export function dictExtra(row) {
  return { w: row[0], p: row[1].split(",")[0], tr: [row[3]], ru: row[2] };
}

export function startStudyingDictWord(row) {
  startStudying(dictKey(row[0]), { w: row[0], p: row[1].split(",")[0], tr: [row[3]], ru: row[2] });
}

function todayLog() {
  return store.get().days[store.dayKey()] || {};
}

export function dueKeys(now = Date.now()) {
  const { cards } = store.get();
  return Object.keys(cards)
    .filter((k) => cards[k].reps > 0 || cards[k].last)
    .filter((k) => isDue(cards[k], now))
    .sort((a, b) => cards[a].due - cards[b].due);
}

let mixedOrder = null;

/** Core words level by level, mixed inside a level so A1 does not start with a, a.m., about… */
function coreInStudyOrder() {
  if (mixedOrder) return mixedOrder;
  const hash = (s) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);
  mixedOrder = [...coreWords()].sort((a, b) =>
    LEVELS.indexOf(a.l) - LEVELS.indexOf(b.l) || hash(a.w + a.p) - hash(b.w + b.p));
  return mixedOrder;
}

/** Next unseen words: ones you added yourself first, then core words level by level. */
export function newKeys(limit) {
  const { cards, settings } = store.get();
  if (limit <= 0) return [];
  const manual = Object.keys(cards).filter((k) => cards[k].reps === 0 && !cards[k].last)
    .sort((a, b) => cards[a].added - cards[b].added);
  const picked = manual.slice(0, limit);
  const levels = new Set(settings.levels);
  for (const e of coreInStudyOrder()) {
    if (picked.length >= limit) break;
    if (levels.has(e.l) && e.tr.length && !cards[coreKey(e)]) picked.push(coreKey(e));
  }
  return picked;
}

export function newLeftToday() {
  const log = todayLog();
  return Math.max(0, store.get().settings.newPerDay + (log.bonus || 0) - (log.new || 0));
}

export function queue() {
  return { due: dueKeys(), fresh: newKeys(newLeftToday()) };
}

/** Learned / studying / total counts per CEFR level. */
export function levelStats() {
  const { cards } = store.get();
  const stats = Object.fromEntries(LEVELS.map((l) => [l, { total: 0, learned: 0, studying: 0 }]));
  for (const e of coreWords()) {
    const s = stats[e.l];
    s.total += 1;
    const card = cards[coreKey(e)];
    if (!card || (!card.reps && !card.last)) continue;
    if (isLearned(card)) s.learned += 1;
    else s.studying += 1;
  }
  return stats;
}

export function ownWordStats() {
  const { cards } = store.get();
  const keys = Object.keys(cards).filter((k) => !k.startsWith("c:"));
  return { total: keys.length, learned: keys.filter((k) => isLearned(cards[k])).length };
}

export { coreByWord, dictEntry };
