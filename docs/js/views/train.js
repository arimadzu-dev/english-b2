// "Учить" tab: today's plan, drills, and adding your own words.
import * as store from "../store.js";
import { queue, startStudying, wordFor } from "../study.js";
import { esc, toast, ICONS } from "../ui.js";

function ownWordsList() {
  const { cards } = store.get();
  const keys = Object.keys(cards).filter((k) => k.startsWith("u:"));
  if (!keys.length) return `<p class="muted small">Здесь появятся слова, которые вы добавите сами.</p>`;
  return keys.map((k) => {
    const w = wordFor(k);
    return w ? `<div class="list-row"><div class="list-main"><b>${esc(w.w)}</b></div><div class="list-sub">${esc(w.tr[0])}</div></div>` : "";
  }).join("");
}

export function renderTrain(root) {
  const { due, fresh } = queue();
  const total = due.length + fresh.length;
  const today = store.get().days[store.dayKey()] || { reviews: 0 };
  root.innerHTML = `
    <header class="topbar"><h1>Учить</h1></header>
    <section class="card hero">
      <div class="hero-nums">
        <div><div class="big-num">${due.length}</div><div class="muted small">повторить</div></div>
        <div><div class="big-num">${fresh.length}</div><div class="muted small">новых</div></div>
        <div><div class="big-num">${today.reviews}</div><div class="muted small">ответов сегодня</div></div>
      </div>
      ${total ? `<a class="btn btn-primary wide" href="#/train/review">Начать занятие</a>`
        : `<p class="center">На сегодня всё! Можно позаниматься грамматикой или упражнениями ниже.</p>
           <button class="btn wide" id="extra">Ещё 10 новых слов</button>`}
    </section>
    <h2>Упражнения</h2>
    <a class="tile" href="#/train/forms"><b>Неправильные формы</b><span class="muted">go → went → gone, child → children, good → better</span></a>
    <a class="tile" href="#/train/family"><b>Словообразование</b><span class="muted">decide → decision, happy → unhappy</span></a>
    <h2>Свои слова</h2>
    <form class="card own-form" id="own">
      <input name="w" placeholder="Слово или фраза по-английски" autocapitalize="off" spellcheck="false" required>
      <input name="tr" placeholder="Перевод" required>
      <button class="btn btn-primary">${ICONS.plus} Добавить в изучение</button>
    </form>
    <p class="muted small">Слова из словаря добавляются кнопкой «Учить это слово» в карточке слова.</p>
    ${ownWordsList()}`;

  const extra = root.querySelector("#extra");
  if (extra) extra.addEventListener("click", () => {
    store.addBonusNew(10);
    location.hash = "#/train/review";
  });
  root.querySelector("#own").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    const w = String(form.get("w")).trim();
    const tr = String(form.get("tr")).trim();
    if (!w || !tr) return;
    startStudying(`u:${Date.now()}`, { w, tr: [tr], p: "", ru: "" });
    toast("Слово добавлено");
    renderTrain(root);
  });
}
