// Practice drills: irregular forms and word formation, 10 questions a round.
import * as store from "../store.js";
import { coreWords, POS_RU } from "../data.js";
import { esc, normalize, speak, speakButton, ICONS } from "../ui.js";

const ROUND = 10;
const FORM_LABELS = new Set(["Past Simple", "Past Participle (V3)", "мн. число", "сравн. степень", "превосх. степень"]);
const FAMILY_POS = new Set(["n", "v", "adj", "adv"]);

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function inLevels(entry) {
  return store.get().settings.levels.includes(entry.l);
}

/** Irregular forms only: regular ones are guessable from the rules. */
function formQuestions() {
  const pool = [];
  for (const e of coreWords()) {
    if (!e.irr || !inLevels(e)) continue;
    for (const [label, form] of e.f) {
      if (!FORM_LABELS.has(label) || form.startsWith("more ")) continue;
      pool.push({ prompt: e.w, sub: e.tr[0], ask: label, answers: form.split("/").map((f) => f.replace(/\s*\(.*\)$/, "")), show: form, level: e.l });
    }
  }
  return shuffle(pool).slice(0, ROUND);
}

function familyQuestions() {
  const pool = [];
  for (const e of coreWords()) {
    if (!inLevels(e) || !FAMILY_POS.has(e.p)) continue;
    for (const [w, p, gloss, lvl] of e.fam) {
      if (!FAMILY_POS.has(p) || !lvl || w.includes(" ") || w.includes("-")) continue;
      // Word formation changes the part of speech (decide -> decision) or adds a prefix (happy -> unhappy);
      // compounds of the same part of speech (room -> bedroom) are left out.
      if (p === e.p && !w.endsWith(e.w)) continue;
      const samePos = e.fam.filter((f) => f[1] === p).map((f) => f[0]);
      pool.push({ prompt: e.w, sub: `${POS_RU[e.p]} — ${e.tr[0]}`, ask: `${POS_RU[p]}: «${gloss}»`, answers: samePos, show: w, level: lvl });
    }
  }
  return shuffle(pool).slice(0, ROUND);
}

const KINDS = {
  forms: { title: "Неправильные формы", build: formQuestions, empty: "Нет неправильных форм на выбранных уровнях." },
  family: { title: "Словообразование", build: familyQuestions, empty: "Нет заданий на выбранных уровнях." },
};

export function renderDrill(root, kind) {
  const conf = KINDS[kind];
  const questions = conf.build();
  let index = 0;
  let right = 0;

  const header = () => `<header class="topbar"><a class="icon-btn" href="#/train">${ICONS.back}</a>
    <h1 class="small-title">${conf.title}</h1><span class="counter">${Math.min(index + 1, questions.length)}/${questions.length}</span></header>`;

  const show = () => {
    if (!questions.length) {
      root.innerHTML = `${header()}<p class="empty">${conf.empty}</p>`;
      return;
    }
    if (index >= questions.length) {
      root.innerHTML = `${header()}<div class="card center"><div class="big-num">${right}/${questions.length}</div>
        <p>правильных ответов</p><button class="btn btn-primary" id="again">Ещё раунд</button>
        <a class="btn" href="#/train">К тренировкам</a></div>`;
      root.querySelector("#again").addEventListener("click", () => renderDrill(root, kind));
      return;
    }
    const q = questions[index];
    root.innerHTML = `${header()}<div class="card review-card">
      <div class="row gap center-row"><span class="badge lvl-${q.level}">${q.level}</span></div>
      <div class="front-word">${esc(q.prompt)} ${speakButton(q.prompt)}</div>
      <div class="muted center">${esc(q.sub)}</div>
      <div class="ask">${esc(q.ask)}</div>
      <form id="f" class="type-form"><input id="a" autocomplete="off" autocapitalize="off" spellcheck="false"
        placeholder="Ответ по-английски"><button class="btn btn-primary">Проверить</button></form>
      <div id="res"></div></div>`;
    const input = root.querySelector("#a");
    input.focus();
    root.querySelector("#f").addEventListener("submit", (e) => {
      e.preventDefault();
      const typed = normalize(input.value);
      if (!typed) return;
      const ok = q.answers.some((a) => normalize(a) === typed);
      if (ok) right += 1;
      store.logDrill(kind, ok);
      root.querySelector("#f").remove();
      root.querySelector("#res").innerHTML = `<div class="verdict ${ok ? "ok" : "bad"}">${ok ? "Верно!" : "Неверно"}</div>
        <div class="answer-line"><b>${esc(q.show)}</b> ${speakButton(q.show.split("/")[0])}</div>
        ${ok ? "" : `<div class="muted center">Вы написали: ${esc(input.value)}</div>`}
        <a class="link-btn" href="#/word/${encodeURIComponent(kind === "family" ? q.show : q.prompt)}">Открыть в словаре</a>
        <button class="btn btn-primary wide" id="next">Дальше</button>`;
      speak(q.show.split("/")[0]);
      const next = root.querySelector("#next");
      next.focus();
      next.addEventListener("click", () => {
        index += 1;
        show();
      });
    });
  };
  show();
}
