// Dictionary tab: search in English or Russian, or browse the A1-B2 list by level.
import * as store from "../store.js";
import { coreWords, dictLoaded, loadDict, search, LEVELS, POS_RU } from "../data.js";
import { coreKey, markWordKnown } from "../study.js";
import { isLearned } from "../srs.js";
import { esc } from "../ui.js";

const PAGE = 100;
let lastQuery = "";
let browseLevel = "A1";
let browseShown = PAGE;

function statusDot(key) {
  const card = store.get().cards[key];
  if (!card) return "";
  return `<span class="dot ${isLearned(card) ? "dot-done" : "dot-study"}"></span>`;
}

function resultRow(r) {
  const tr = r.kind === "core" ? r.entry.tr[0] : r.row[3];
  const lvl = r.kind === "core" ? `<span class="badge lvl-${r.entry.l}">${r.entry.l}</span>` : "";
  const via = r.via ? `<span class="muted"> ← ${esc(r.via)}</span>` : "";
  const dot = r.kind === "core" ? statusDot(coreKey(r.entry)) : statusDot(`d:${r.word}`);
  return `<a class="list-row" href="#/word/${encodeURIComponent(r.word)}">
    <div class="list-main"><b>${esc(r.word)}</b>${via} ${lvl}${dot}</div>
    <div class="list-sub">${esc(tr || "")}</div></a>`;
}

function browseList() {
  const words = coreWords().filter((e) => e.l === browseLevel);
  const cards = store.get().cards;
  const rows = words.slice(0, browseShown).map((e) => `
    <div class="list-row with-action"><a href="#/word/${encodeURIComponent(e.w)}">
      <div class="list-main"><b>${esc(e.w)}</b> <span class="muted">${esc(POS_RU[e.p] || "")}</span>${statusDot(coreKey(e))}</div>
      <div class="list-sub">${esc(e.tr[0] || "")}</div></a>
      ${cards[coreKey(e)] ? "" : `<button class="know-btn" data-know="${coreKey(e)}">знаю</button>`}</div>`).join("");
  const more = words.length > browseShown ? `<button class="btn" data-more>Показать ещё (${words.length - browseShown})</button>` : "";
  return `<div class="seg">${LEVELS.map((l) => `<button class="${l === browseLevel ? "on" : ""}" data-level="${l}">${l}</button>`).join("")}</div>
    <p class="muted small">${words.length} слов уровня ${browseLevel}. Нажмите «знаю» у знакомых слов, и они не попадут в новые.</p>${rows}${more}`;
}

export function renderDictionary(root) {
  root.innerHTML = `
    <header class="topbar"><h1>Словарь</h1></header>
    <div class="search-wrap"><input id="q" type="search" placeholder="Слово по-английски или по-русски"
      autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(lastQuery)}"></div>
    <div id="dict-status" class="muted small"></div>
    <div id="results"></div>`;
  const input = root.querySelector("#q");
  const results = root.querySelector("#results");
  const status = root.querySelector("#dict-status");

  const draw = () => {
    lastQuery = input.value;
    if (!lastQuery.trim()) {
      results.innerHTML = browseList();
      return;
    }
    const found = search(lastQuery);
    results.innerHTML = found.length ? found.map(resultRow).join("")
      : `<p class="empty">Ничего не найдено. ${dictLoaded() ? "" : "Полный словарь ещё загружается."}</p>`;
  };

  results.addEventListener("click", (event) => {
    const know = event.target.closest("[data-know]");
    if (know) {
      markWordKnown(know.dataset.know);
      know.replaceWith(Object.assign(document.createElement("span"), { className: "dot dot-done" }));
      return;
    }
    const lvl = event.target.closest("[data-level]");
    if (lvl) {
      browseLevel = lvl.dataset.level;
      browseShown = PAGE;
      draw();
    }
    if (event.target.closest("[data-more]")) {
      browseShown += PAGE;
      draw();
    }
  });
  input.addEventListener("input", draw);
  draw();

  if (!dictLoaded()) {
    status.textContent = "Загружаю полный словарь (ещё 54 тыс. слов)…";
    loadDict().then(() => {
      status.textContent = "";
      if (input.isConnected && input.value.trim()) draw();
    }).catch((err) => {
      console.error(err);
      status.textContent = "Полный словарь не загрузился, доступны слова A1–B2.";
    });
  }
}
