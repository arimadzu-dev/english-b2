// Progress kept on the phone in localStorage. Every update writes a new object.

const KEY = "english-b2-progress";
const VERSION = 1;

const DEFAULTS = {
  version: VERSION,
  cards: {},        // key -> SRS state; key is "c:<coreId>", "d:<word>" or "u:<id>"
  extra: {},        // "d:" and "u:" words: {w, tr, ru, p}
  settings: { newPerDay: 15, levels: ["A1", "A2", "B1", "B2"], answerMode: "flip", showIpa: true, voice: "en-US" },
  days: {},         // "YYYY-MM-DD" -> {reviews, new, correct}
  grammar: {},      // lesson id -> best score 0..1
  drills: { forms: { right: 0, total: 0 }, family: { right: 0, total: 0 } },
};

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!raw || raw.version !== VERSION) return structuredClone(DEFAULTS);
    return {
      ...DEFAULTS, ...raw,
      settings: { ...DEFAULTS.settings, ...raw.settings },
      drills: { ...DEFAULTS.drills, ...raw.drills },
    };
  } catch (err) {
    console.error("Progress could not be read, starting fresh", err);
    return structuredClone(DEFAULTS);
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Progress could not be saved", err);
    alert("Не удалось сохранить прогресс: память браузера заполнена.");
  }
  listeners.forEach((fn) => fn(state));
}

export function get() {
  return state;
}

export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function dayKey(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

export function setCard(key, card, extra) {
  state = {
    ...state,
    cards: { ...state.cards, [key]: card },
    extra: extra ? { ...state.extra, [key]: extra } : state.extra,
  };
  save();
}

export function removeCard(key) {
  const { [key]: _card, ...cards } = state.cards;
  const { [key]: _extra, ...extra } = state.extra;
  state = { ...state, cards, extra };
  save();
}

export function logAnswer({ isNew, correct }) {
  const k = dayKey();
  const d = state.days[k] || { reviews: 0, new: 0, correct: 0 };
  const next = { ...d, reviews: d.reviews + 1, new: d.new + (isNew ? 1 : 0), correct: d.correct + (correct ? 1 : 0) };
  state = { ...state, days: { ...state.days, [k]: next } };
  save();
}

/** Lets today's session take extra new words without changing the daily setting. */
export function addBonusNew(count) {
  const k = dayKey();
  const d = state.days[k] || { reviews: 0, new: 0, correct: 0 };
  state = { ...state, days: { ...state.days, [k]: { ...d, bonus: (d.bonus || 0) + count } } };
  save();
}

export function setSetting(name, value) {
  state = { ...state, settings: { ...state.settings, [name]: value } };
  save();
}

export function setGrammarScore(id, score) {
  const best = Math.max(score, state.grammar[id] || 0);
  state = { ...state, grammar: { ...state.grammar, [id]: best } };
  save();
}

export function logDrill(kind, right) {
  const d = state.drills[kind] || { right: 0, total: 0 };
  state = { ...state, drills: { ...state.drills, [kind]: { right: d.right + (right ? 1 : 0), total: d.total + 1 } } };
  save();
}

export function exportJson() {
  return JSON.stringify(state);
}

export function importJson(text) {
  const parsed = JSON.parse(text);
  if (!parsed || parsed.version !== VERSION || typeof parsed.cards !== "object") {
    throw new Error("Это не файл прогресса этого приложения");
  }
  state = { ...DEFAULTS, ...parsed, settings: { ...DEFAULTS.settings, ...parsed.settings } };
  save();
}

export function resetAll() {
  state = structuredClone(DEFAULTS);
  save();
}
