// App start and hash routing between tabs.
import { loadCore } from "./data.js";
import { renderDictionary } from "./views/dictionary.js";
import { renderWord } from "./views/word.js";
import { renderTrain } from "./views/train.js";
import { renderReview } from "./views/review.js";
import { renderDrill } from "./views/drills.js";
import { renderGrammarList, renderLesson } from "./views/grammar.js";
import { renderProgress } from "./views/progress.js";

const root = document.getElementById("view");

const ROUTES = [
  [/^#\/dict$/, () => renderDictionary(root), "dict"],
  [/^#\/word\/(.+)$/, (m) => renderWord(root, decodeURIComponent(m[1])), "dict"],
  [/^#\/train$/, () => renderTrain(root), "train"],
  [/^#\/train\/review$/, () => renderReview(root), "train"],
  [/^#\/train\/(forms|family)$/, (m) => renderDrill(root, m[1]), "train"],
  [/^#\/grammar$/, () => renderGrammarList(root), "grammar"],
  [/^#\/grammar\/([\w-]+)$/, (m) => renderLesson(root, m[1]), "grammar"],
  [/^#\/progress$/, () => renderProgress(root), "progress"],
];

function route() {
  const hash = location.hash || "#/train";
  const match = ROUTES.map(([re, fn, tab]) => [hash.match(re), fn, tab]).find(([m]) => m);
  if (!match) {
    location.hash = "#/train";
    return;
  }
  const [m, fn, tab] = match;
  document.querySelectorAll(".tabbar a").forEach((a) => a.classList.toggle("on", a.dataset.tab === tab));
  window.scrollTo(0, 0);
  Promise.resolve(fn(m)).catch((err) => {
    console.error(err);
    root.innerHTML = `<p class="empty">Что-то пошло не так. Попробуйте открыть приложение заново.</p>`;
  });
}

async function start() {
  try {
    await loadCore();
  } catch (err) {
    console.error(err);
    root.innerHTML = `<p class="empty">Не удалось загрузить слова. При первом запуске нужен интернет.</p>`;
    return;
  }
  window.addEventListener("hashchange", route);
  route();
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch((err) => console.error("Service worker failed", err));
}
if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().catch(() => {});
}

start();
