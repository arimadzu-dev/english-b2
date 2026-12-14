// Grammar tab: lessons A1-B2 with explanations and checked exercises.
import * as store from "../store.js";
import { GRAMMAR_A } from "../../data/grammar-a.js";
import { GRAMMAR_B } from "../../data/grammar-b.js";
import { LEVELS } from "../data.js";
import { esc, normalize, speakButton, ICONS } from "../ui.js";

const LESSONS = [...GRAMMAR_A, ...GRAMMAR_B];
const PASS_SCORE = 0.8;

function scoreBadge(id) {
  const best = store.get().grammar[id];
  if (best === undefined) return "";
  const cls = best >= PASS_SCORE ? "dot-done" : "dot-study";
  return `<span class="score ${cls}">${Math.round(best * 100)}%</span>`;
}

export function renderGrammarList(root) {
  const groups = LEVELS.map((lvl) => {
    const items = LESSONS.filter((l) => l.level === lvl);
    if (!items.length) return "";
    return `<h2><span class="badge lvl-${lvl}">${lvl}</span></h2>${items.map((l) => `
      <a class="list-row" href="#/grammar/${l.id}"><div class="list-main">${esc(l.title)} ${scoreBadge(l.id)}</div></a>`).join("")}`;
  }).join("");
  const passed = LESSONS.filter((l) => (store.get().grammar[l.id] || 0) >= PASS_SCORE).length;
  root.innerHTML = `<header class="topbar"><h1>Грамматика</h1></header>
    <p class="muted small">Пройдено тем: ${passed} из ${LESSONS.length}. Тема засчитывается от ${PASS_SCORE * 100}% верных ответов.</p>${groups}`;
}

function exerciseHtml(ex, i) {
  const q = esc(ex.q).replace("___", `<span class="gap">___</span>`);
  const control = ex.o
    ? `<div class="options">${ex.o.map((o) => `<button type="button" class="opt" data-q="${i}" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`
    : `<input class="gap-input" data-q="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ответ">`;
  return `<div class="exercise" id="ex${i}"><div class="ex-q">${i + 1}. ${q}</div>${control}<div class="ex-res"></div></div>`;
}

export function renderLesson(root, id) {
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson) {
    location.hash = "#/grammar";
    return;
  }
  const index = LESSONS.indexOf(lesson);
  const next = LESSONS[index + 1];
  root.innerHTML = `
    <header class="topbar"><a class="icon-btn" href="#/grammar">${ICONS.back}</a>
      <h1 class="small-title">${esc(lesson.title)}</h1><span class="badge lvl-${lesson.level}">${lesson.level}</span></header>
    <section class="card lesson">${lesson.text}</section>
    <h2>Примеры</h2>
    <section class="card">${lesson.examples.map(([en, ru]) => `
      <div class="example"><div>${esc(en)} ${speakButton(en)}</div><div class="muted">${esc(ru)}</div></div>`).join("")}</section>
    <h2>Упражнения</h2>
    <form class="card" id="exs">${lesson.ex.map(exerciseHtml).join("")}
      <button class="btn btn-primary wide" id="check">Проверить</button><div id="total"></div></form>
    ${next ? `<a class="tile" href="#/grammar/${next.id}"><span class="muted">Следующая тема</span><b>${esc(next.title)}</b></a>` : ""}`;

  const chosen = {};
  root.querySelectorAll(".opt").forEach((btn) => btn.addEventListener("click", () => {
    const q = btn.dataset.q;
    chosen[q] = btn.dataset.v;
    root.querySelectorAll(`.opt[data-q="${q}"]`).forEach((b) => b.classList.toggle("on", b === btn));
  }));

  root.querySelector("#exs").addEventListener("submit", (event) => {
    event.preventDefault();
    let right = 0;
    lesson.ex.forEach((ex, i) => {
      const box = root.querySelector(`#ex${i}`);
      const input = box.querySelector(".gap-input");
      const value = input ? input.value : chosen[i] || "";
      const ok = ex.a.some((a) => normalize(a) === normalize(value));
      if (ok) right += 1;
      box.classList.toggle("ok", ok);
      box.classList.toggle("bad", !ok);
      box.querySelector(".ex-res").innerHTML = ok ? "✓ Верно" : `Правильно: <b>${esc(ex.a[0])}</b>`;
    });
    const score = right / lesson.ex.length;
    store.setGrammarScore(lesson.id, score);
    root.querySelector("#total").innerHTML = `<div class="verdict ${score >= PASS_SCORE ? "ok" : "bad"}">
      ${right} из ${lesson.ex.length}. ${score >= PASS_SCORE ? "Тема пройдена!" : "Перечитайте правило и попробуйте ещё раз."}</div>`;
    root.querySelector("#check").textContent = "Проверить снова";
  });
}

export const grammarCount = () => LESSONS.length;
export const grammarPassed = () => LESSONS.filter((l) => (store.get().grammar[l.id] || 0) >= PASS_SCORE).length;
