// "Прогресс" tab: path to B2, streak, settings and backup.
import * as store from "../store.js";
import { levelStats, ownWordStats } from "../study.js";
import { LEVELS } from "../data.js";
import { grammarCount, grammarPassed } from "./grammar.js";
import { esc, toast } from "../ui.js";

const STREAK_LOOKBACK = 400;

function streak() {
  const { days } = store.get();
  let count = 0;
  const d = new Date();
  if (!days[store.dayKey(d)]) d.setDate(d.getDate() - 1); // today not done yet still keeps the streak
  for (let i = 0; i < STREAK_LOOKBACK; i += 1) {
    if (!days[store.dayKey(d)]) break;
    count += 1;
    d.setDate(d.getDate() - 1);
  }
  return count;
}

function bar(learned, studying, total) {
  const pct = (n) => (total ? (n / total) * 100 : 0).toFixed(1);
  return `<div class="bar"><span class="bar-done" style="width:${pct(learned)}%"></span><span class="bar-study" style="width:${pct(studying)}%"></span></div>`;
}

export function renderProgress(root) {
  const stats = levelStats();
  const own = ownWordStats();
  const s = store.get().settings;
  const allLearned = LEVELS.reduce((sum, l) => sum + stats[l].learned, 0);
  const allTotal = LEVELS.reduce((sum, l) => sum + stats[l].total, 0);
  const { forms, family } = store.get().drills;
  const pct = (d) => (d.total ? `${Math.round((d.right / d.total) * 100)}%` : "—");

  root.innerHTML = `
    <header class="topbar"><h1>Прогресс</h1></header>
    <section class="card hero"><div class="hero-nums">
      <div><div class="big-num">${streak()}</div><div class="muted small">дней подряд</div></div>
      <div><div class="big-num">${allLearned}</div><div class="muted small">слов выучено из ${allTotal}</div></div>
      <div><div class="big-num">${grammarPassed()}/${grammarCount()}</div><div class="muted small">тем грамматики</div></div>
    </div></section>
    <h2>Слова до B2</h2>
    <section class="card">${LEVELS.map((l) => `
      <div class="lvl-row"><span class="badge lvl-${l}">${l}</span>
        <span class="muted small">${stats[l].learned} выучено · ${stats[l].studying} в изучении · ${stats[l].total} всего</span></div>
      ${bar(stats[l].learned, stats[l].studying, stats[l].total)}`).join("")}
      <p class="muted small">«Выучено» — слово уверенно вспоминается и вернётся не раньше чем через 3 недели. Своих слов: ${own.total}, выучено ${own.learned}.</p>
      <p class="muted small">Неправильные формы: ${pct(forms)} верно · Словообразование: ${pct(family)} верно</p>
    </section>
    <h2>Настройки</h2>
    <section class="card settings">
      <label>Новых слов в день <input type="number" id="npd" min="0" max="100" value="${s.newPerDay}"></label>
      <div><div class="label">Уровни для новых слов и упражнений</div>
        <div class="seg multi">${LEVELS.map((l) => `<button class="${s.levels.includes(l) ? "on" : ""}" data-lvl="${l}">${l}</button>`).join("")}</div></div>
      <label>Как проверять
        <select id="mode">
          <option value="flip" ${s.answerMode === "flip" ? "selected" : ""}>Карточки: вижу слово → вспоминаю перевод</option>
          <option value="type" ${s.answerMode === "type" ? "selected" : ""}>Письмо: вижу перевод → пишу слово</option>
          <option value="mix" ${s.answerMode === "mix" ? "selected" : ""}>Вперемешку</option>
        </select></label>
      <label>Произношение
        <select id="voice"><option value="en-US" ${s.voice === "en-US" ? "selected" : ""}>Американское</option>
          <option value="en-GB" ${s.voice === "en-GB" ? "selected" : ""}>Британское</option></select></label>
      <label class="check"><input type="checkbox" id="ipa" ${s.showIpa ? "checked" : ""}> Показывать международную транскрипцию (IPA)</label>
    </section>
    <h2>Резервная копия</h2>
    <section class="card">
      <p class="muted small">Прогресс хранится только на этом телефоне. Сохраняйте копию, чтобы не потерять его.</p>
      <button class="btn" id="export">Сохранить копию прогресса</button>
      <label class="btn">Восстановить из файла<input type="file" id="import" accept="application/json,.json" hidden></label>
    </section>
    <p class="muted small credits">Слова: CEFR-J Vocabulary Profile 1.5 (Tono Lab, TUFS). Переводы, транскрипции и примеры: Викисловарь (CC BY-SA 4.0) через kaikki.org. Русская транскрипция приблизительная.</p>`;

  root.querySelector("#npd").addEventListener("change", (e) => {
    const n = Math.max(0, Math.min(100, Number(e.target.value) || 0));
    store.setSetting("newPerDay", n);
  });
  root.querySelectorAll("[data-lvl]").forEach((btn) => btn.addEventListener("click", () => {
    const set = new Set(store.get().settings.levels);
    if (set.has(btn.dataset.lvl)) set.delete(btn.dataset.lvl);
    else set.add(btn.dataset.lvl);
    if (!set.size) return toast("Нужен хотя бы один уровень");
    store.setSetting("levels", LEVELS.filter((l) => set.has(l)));
    renderProgress(root);
  }));
  root.querySelector("#mode").addEventListener("change", (e) => store.setSetting("answerMode", e.target.value));
  root.querySelector("#voice").addEventListener("change", (e) => store.setSetting("voice", e.target.value));
  root.querySelector("#ipa").addEventListener("change", (e) => store.setSetting("showIpa", e.target.checked));
  root.querySelector("#export").addEventListener("click", exportProgress);
  root.querySelector("#import").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      store.importJson(await file.text());
      toast("Прогресс восстановлен");
      renderProgress(root);
    } catch (err) {
      console.error(err);
      alert(`Не получилось восстановить: ${esc(err.message)}`);
    }
  });
}

async function exportProgress() {
  const name = `english-b2-${store.dayKey()}.json`;
  const file = new File([store.exportJson()], name, { type: "application/json" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: name });
      return;
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error(err);
    }
  }
  const url = URL.createObjectURL(file);
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
