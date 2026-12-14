// Review session with spaced repetition: flip cards or type the English word.
import * as store from "../store.js";
import { markWordKnown, newKeys, queue, wordFor } from "../study.js";
import { GRADE, intervalLabel, newCard, schedule } from "../srs.js";
import { esc, normalize, speak, speakButton, transcription, ICONS } from "../ui.js";
import { POS_RU } from "../data.js";

const REQUEUE_GAP = 3; // a failed card comes back after this many others

/** A new word is always shown as a card first; reviews follow the setting. */
function pickMode() {
  const mode = store.get().settings.answerMode;
  if (mode === "mix") return Math.random() < 0.5 ? "flip" : "type";
  return mode;
}

function answerBack(word) {
  const ex = word.ex[0];
  return `<ol class="translations">${word.tr.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
    ${ex ? `<div class="example"><div>${esc(ex[0])} ${speakButton(ex[0])}</div>${ex[1] ? `<div class="muted">${esc(ex[1])}</div>` : ""}</div>` : ""}
    <a class="link-btn" href="#/word/${encodeURIComponent(word.w)}">Открыть в словаре</a>`;
}

function gradeButtons(card, suggested) {
  const buttons = [
    [GRADE.AGAIN, "Не помню", "again"], [GRADE.HARD, "Трудно", "hard"],
    [GRADE.GOOD, "Помню", "good"], [GRADE.EASY, "Легко", "easy"],
  ];
  return `<div class="grades">${buttons.map(([g, label, cls]) => `
    <button class="grade ${cls}${g === suggested ? " suggested" : ""}" data-grade="${g}">
      <span>${label}</span><small>${intervalLabel(card, g)}</small></button>`).join("")}</div>`;
}

export function renderReview(root) {
  const { due, fresh } = queue();
  const items = [...due.map((key) => ({ key, isNew: false })), ...fresh.map((key) => ({ key, isNew: true }))]
    .filter((item) => wordFor(item.key));
  let done = 0;
  let correct = 0;

  const finish = () => {
    root.innerHTML = `<header class="topbar"><a class="icon-btn" href="#/train">${ICONS.back}</a><h1>Готово!</h1></header>
      <div class="card center"><div class="big-num">${done}</div><p>карточек повторено, ${correct} с первого раза.</p>
      <a class="btn btn-primary" href="#/train">К тренировкам</a></div>`;
  };

  const show = () => {
    if (!items.length) return finish();
    const item = items[0];
    const word = wordFor(item.key);
    const card = store.get().cards[item.key] || newCard();
    const isFresh = item.isNew && !card.last;
    const mode = isFresh ? "flip" : pickMode(false);

    // "Уже знаю": the word leaves learning and the next unseen word takes its place.
    const markKnownAndReplace = () => {
      markWordKnown(item.key);
      items.shift();
      const inSession = new Set(items.map((i) => i.key));
      const replacement = newKeys(items.length + 1).find((k) => !inSession.has(k));
      if (replacement) items.push({ key: replacement, isNew: true });
      show();
    };
    root.innerHTML = `
      <header class="topbar"><a class="icon-btn" href="#/train">${ICONS.back}</a>
        <h1 class="small-title">${item.isNew && !card.last ? "Новое слово" : "Повторение"}</h1>
        <span class="counter">${items.length}</span></header>
      <div class="card review-card" id="rc"></div>`;
    const rc = root.querySelector("#rc");
    const meta = `<div class="row gap center-row"><span class="badge">${esc(POS_RU[word.p] || word.p || "")}</span>
      ${word.l ? `<span class="badge lvl-${word.l}">${word.l}</span>` : ""}</div>`;

    const grade = (g, firstTry) => {
      const isNewCard = !card.last;
      const next = schedule(card, g);
      store.setCard(item.key, next);
      store.logAnswer({ isNew: isNewCard, correct: g !== GRADE.AGAIN });
      items.shift();
      if (g === GRADE.AGAIN) items.splice(Math.min(REQUEUE_GAP, items.length), 0, { key: item.key, isNew: false });
      else {
        done += 1;
        if (firstTry) correct += 1;
      }
      show();
    };
    const wireGrades = (firstTry) => rc.querySelectorAll("[data-grade]").forEach((b) =>
      b.addEventListener("click", () => grade(Number(b.dataset.grade), firstTry)));

    if (mode === "flip") {
      rc.innerHTML = `${meta}<div class="front-word">${esc(word.w)} ${speakButton(word.w)}</div>
        <div class="transcription center">${transcription(word.ru, word.ipa)}</div>
        <div id="back" hidden></div>
        <button class="btn btn-primary wide" id="reveal">Показать перевод</button>
        ${isFresh ? `<button class="btn wide" id="known">${ICONS.check} Уже знаю это слово</button>` : ""}`;
      speak(word.w);
      if (isFresh) rc.querySelector("#known").addEventListener("click", markKnownAndReplace);
      rc.querySelector("#reveal").addEventListener("click", () => {
        rc.querySelector("#reveal").remove();
        const back = rc.querySelector("#back");
        back.hidden = false;
        back.innerHTML = answerBack(word) + gradeButtons(card, GRADE.GOOD);
        wireGrades(true);
      });
      return;
    }

    rc.innerHTML = `${meta}<div class="prompt-ru">${esc(word.tr.slice(0, 2).join("; "))}</div>
      <form id="tf" class="type-form"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false"
        placeholder="Напишите по-английски"><button class="btn btn-primary">Проверить</button></form>
      <button class="link-btn" id="idk">Не знаю</button><div id="back"></div>`;
    const input = rc.querySelector("#ans");
    input.focus();
    const check = (answer) => {
      const ok = normalize(answer) === normalize(word.w);
      const back = rc.querySelector("#back");
      rc.querySelector("#tf").remove();
      rc.querySelector("#idk").remove();
      back.innerHTML = `<div class="verdict ${ok ? "ok" : "bad"}">${ok ? "Верно!" : `Правильно: <b>${esc(word.w)}</b>`}
        ${answer && !ok ? `<div class="muted">Вы написали: ${esc(answer)}</div>` : ""}</div>
        <div class="transcription center">${transcription(word.ru, word.ipa)} ${speakButton(word.w)}</div>
        ${answerBack(word)}${gradeButtons(card, ok ? GRADE.GOOD : GRADE.AGAIN)}`;
      speak(word.w);
      wireGrades(ok);
    };
    rc.querySelector("#tf").addEventListener("submit", (e) => {
      e.preventDefault();
      check(input.value);
    });
    rc.querySelector("#idk").addEventListener("click", () => check(""));
  };

  show();
}
