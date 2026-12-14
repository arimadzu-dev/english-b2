// Word card: translations, transcription, forms, word family, examples.
import * as store from "../store.js";
import { coreByWord, dictEntry, dictForms, loadDict, dictLoaded, POS_RU } from "../data.js";
import { coreKey, dictExtra, dictKey, isStudying, markWordKnown, startStudying, startStudyingDictWord } from "../study.js";
import { esc, speakButton, transcription, toast, ICONS } from "../ui.js";
import { isLearned } from "../srs.js";

const MAX_FAMILY_SHOWN = 14;

function studyButton(key) {
  const card = store.get().cards[key];
  if (!card) {
    return `<div class="row gap"><button class="btn btn-primary" data-study="${esc(key)}">${ICONS.plus} Учить это слово</button>
      <button class="btn" data-known="${esc(key)}">${ICONS.check} Я знаю это слово</button></div>`;
  }
  const status = card.known ? "Знаю" : isLearned(card) ? "Выучено" : card.reps || card.last ? "В изучении" : "В очереди на изучение";
  return `<div class="study-status">${ICONS.check} ${status}
    <button class="link-btn" data-unstudy="${esc(key)}">убрать</button></div>`;
}

function formsTable(forms) {
  if (!forms.length) return "";
  const rows = forms.map(([label, form]) =>
    `<tr><td class="muted">${esc(label)}</td><td><b>${esc(form)}</b> ${speakButton(form.split("/")[0])}</td></tr>`).join("");
  return `<h3>Формы</h3><table class="forms">${rows}</table>`;
}

function familyBlock(entry) {
  if (!entry.fam.length && !entry.syn.length && !entry.ant.length) return "";
  const fam = entry.fam.slice(0, MAX_FAMILY_SHOWN).map(([w, p, gloss, lvl]) => `
    <a class="fam-item" href="#/word/${encodeURIComponent(w)}">
      <span class="fam-word">${esc(w)}</span>
      <span class="badge">${esc(POS_RU[p] || p)}</span>${lvl ? `<span class="badge lvl-${lvl}">${lvl}</span>` : ""}
      <span class="fam-gloss">${esc(gloss)}</span></a>`).join("");
  const chips = (title, list) => list.length ? `<h3>${title}</h3><div class="chips">${list.map((w) =>
    `<a class="chip" href="#/word/${encodeURIComponent(w)}">${esc(w)}</a>`).join("")}</div>` : "";
  return `${fam ? `<h3>Однокоренные слова</h3><div class="fam">${fam}</div>` : ""}
    ${chips("Синонимы", entry.syn)}${chips("Антонимы", entry.ant)}`;
}

function examples(list) {
  if (!list.length) return "";
  return `<h3>Примеры</h3>${list.map(([en, ru]) => `
    <div class="example"><div>${esc(en)} ${speakButton(en)}</div>${ru ? `<div class="muted">${esc(ru)}</div>` : ""}</div>`).join("")}`;
}

function coreSection(entry) {
  return `<section class="card">
    <div class="row gap"><span class="badge">${esc(POS_RU[entry.p] || entry.p)}</span>
      <span class="badge lvl-${entry.l}">${entry.l}</span>${entry.irr ? `<span class="badge warn">неправильн.</span>` : ""}</div>
    <ol class="translations">${entry.tr.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
    ${studyButton(coreKey(entry))}
    ${formsTable(entry.f)}${examples(entry.ex)}${familyBlock(entry)}
  </section>`;
}

function dictSection(row) {
  return `<section class="card">
    <div class="row gap">${row[1].split(",").filter(Boolean).map((p) => `<span class="badge">${esc(POS_RU[p] || p)}</span>`).join("")}
      <span class="badge">вне списка B2</span></div>
    <p class="translations">${esc(row[3])}</p>
    ${studyButton(dictKey(row[0]))}
    ${formsTable(dictForms(row))}
  </section>`;
}

export async function renderWord(root, word) {
  const entries = coreByWord(word);
  if (!entries.length && !dictLoaded()) {
    root.innerHTML = `<p class="empty">Загружаю словарь…</p>`;
    try {
      await loadDict();
    } catch (err) {
      console.error(err);
      root.innerHTML = `<p class="empty">Не удалось загрузить словарь. Проверьте интернет и попробуйте снова.</p>`;
      return;
    }
  }
  const row = entries.length ? null : dictEntry(word);
  const head = entries[0] || (row && { w: row[0], ru: row[2], ipa: "" });
  if (!head) {
    root.innerHTML = `<header class="topbar"><a class="icon-btn" href="#/dict">${ICONS.back}</a><h1>${esc(word)}</h1></header>
      <p class="empty">Слова нет в словаре. Его можно добавить в «Свои слова» на вкладке «Учить».</p>`;
    return;
  }
  root.innerHTML = `
    <header class="topbar"><button class="icon-btn" data-back>${ICONS.back}</button></header>
    <div class="word-head">
      <h1 class="word-title">${esc(head.w)} ${speakButton(head.w)}</h1>
      <div class="transcription">${transcription(head.ru, head.ipa)}</div>
    </div>
    ${entries.map(coreSection).join("")}${row ? dictSection(row) : ""}`;

  root.querySelector("[data-back]").addEventListener("click", () => history.length > 1 ? history.back() : (location.hash = "#/dict"));
  root.querySelectorAll("[data-study]").forEach((btn) => btn.addEventListener("click", () => {
    const key = btn.dataset.study;
    if (key.startsWith("d:")) startStudyingDictWord(row);
    else startStudying(key);
    toast("Добавлено в изучение");
    renderWord(root, word);
  }));
  root.querySelectorAll("[data-known]").forEach((btn) => btn.addEventListener("click", () => {
    const key = btn.dataset.known;
    markWordKnown(key, key.startsWith("d:") ? dictExtra(row) : undefined);
    toast("Отмечено: знаю. Проверю через полгода");
    renderWord(root, word);
  }));
  root.querySelectorAll("[data-unstudy]").forEach((btn) => btn.addEventListener("click", () => {
    if (!confirm("Убрать слово из изучения? Прогресс по нему сотрётся.")) return;
    store.removeCard(btn.dataset.unstudy);
    renderWord(root, word);
  }));
}

export { isStudying };
