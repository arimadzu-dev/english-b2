// Small shared helpers for views.
import * as store from "./store.js";

export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

/** Pronounces English text with the phone's built-in voice (works offline on iPhone). */
export function speak(text) {
  if (!("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const lang = store.get().settings.voice;
  u.lang = lang;
  const voice = speechSynthesis.getVoices().find((v) => v.lang === lang)
    || speechSynthesis.getVoices().find((v) => v.lang.startsWith("en"));
  if (voice) u.voice = voice;
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

let toastTimer = 0;
export function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

/** Lower-cases, unifies apostrophes and spaces, so typed answers compare fairly. */
export function normalize(text) {
  return String(text).toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, " ").trim();
}

export function speakButton(text, label = "Произнести") {
  return `<button class="icon-btn" data-speak="${esc(text)}" aria-label="${label}">${ICONS.speaker}</button>`;
}

export function transcription(ru, ipa) {
  const showIpa = store.get().settings.showIpa;
  if (!ru && !ipa) return "";
  const marked = esc(ru).replace(/(.)\u0301/g, '<span class="stress">$1</span>');
  return `<span class="tr-ru">${ru ? `[${marked}]` : ""}</span>${showIpa && ipa ? ` <span class="tr-ipa">/${esc(ipa)}/</span>` : ""}`;
}

export const ICONS = {
  speaker: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>`,
  back: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M15.4 4.6 14 3.2 5.2 12l8.8 8.8 1.4-1.4L8 12z"/></svg>`,
  book: `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zm0 2a1 1 0 0 0-1 1v11.2A3 3 0 0 1 6 16h12V4H6zm0 14a1 1 0 0 0 0 2h12v-2H6z"/></svg>`,
  cards: `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M4 6h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm0 2v11h12V8H4zm16-5a2 2 0 0 1 2 2v12h-2V5H7V3h13z"/></svg>`,
  grammar: `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M3 5h11v2H3V5zm0 6h11v2H3v-2zm0 6h7v2H3v-2zm15.6-9.6 1.4 1.4-6.2 6.2-3-3 1.4-1.4 1.6 1.6 4.8-4.8z"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M4 20V10h3v10H4zm6.5 0V4h3v16h-3zM17 20v-7h3v7h-3z"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="m9.5 16.2-4.2-4.2-1.4 1.4 5.6 5.6 11-11-1.4-1.4z"/></svg>`,
};

// Any element with data-speak pronounces its text when tapped.
document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-speak]");
  if (btn) {
    event.preventDefault();
    event.stopPropagation();
    speak(btn.dataset.speak);
  }
});
