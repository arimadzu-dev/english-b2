// Spaced repetition: a compact SM-2 variant. Intervals are in days.

export const GRADE = { AGAIN: 0, HARD: 1, GOOD: 2, EASY: 3 };
export const LEARNED_INTERVAL = 21; // a card due in 3+ weeks counts as learned

const DAY_MS = 86400000;
const MIN_EASE = 1.3;
const START_EASE = 2.5;
const RELEARN_MINUTES = 10;

export function today() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

export function newCard() {
  return { ivl: 0, ease: START_EASE, reps: 0, lapses: 0, due: 0, added: Date.now() };
}

/** Returns a new card state after an answer; the given card is not changed. */
export function schedule(card, grade, now = Date.now()) {
  const next = { ...card, last: now };
  if (grade === GRADE.AGAIN) {
    next.lapses = card.reps > 0 ? card.lapses + 1 : card.lapses;
    next.reps = 0;
    next.ivl = 0;
    next.ease = Math.max(MIN_EASE, card.ease - 0.2);
    next.due = now + RELEARN_MINUTES * 60000;
    return next;
  }
  const easeDelta = { [GRADE.HARD]: -0.15, [GRADE.GOOD]: 0, [GRADE.EASY]: 0.15 }[grade];
  next.ease = Math.max(MIN_EASE, card.ease + easeDelta);
  next.reps = card.reps + 1;
  if (card.reps === 0) {
    next.ivl = { [GRADE.HARD]: 1, [GRADE.GOOD]: 1, [GRADE.EASY]: 4 }[grade];
  } else if (card.reps === 1) {
    next.ivl = { [GRADE.HARD]: 3, [GRADE.GOOD]: 4, [GRADE.EASY]: 7 }[grade];
  } else {
    const factor = { [GRADE.HARD]: 1.2, [GRADE.GOOD]: next.ease, [GRADE.EASY]: next.ease * 1.3 }[grade];
    next.ivl = Math.max(card.ivl + 1, Math.round(card.ivl * factor));
  }
  next.due = today() + next.ivl * DAY_MS;
  return next;
}

const KNOWN_CHECK_DAYS = 180; // a word marked "I know it" is checked again in about half a year

/** A card the learner already knows: counts as learned, comes back once for a check. */
export function markKnown(card, now = Date.now()) {
  return { ...card, known: true, reps: Math.max(1, card.reps), ivl: KNOWN_CHECK_DAYS, last: now,
    due: today() + KNOWN_CHECK_DAYS * DAY_MS };
}

export function isDue(card, now = Date.now()) {
  return card.due <= now || (card.ivl > 0 && card.due <= today());
}

export function isLearned(card) {
  return card.ivl >= LEARNED_INTERVAL;
}

/** Short Russian label for when the card comes back, for the answer buttons. */
export function intervalLabel(card, grade) {
  const next = schedule(card, grade);
  if (grade === GRADE.AGAIN) return "10 мин";
  if (next.ivl < 30) return `${next.ivl} дн`;
  if (next.ivl < 365) return `${Math.round(next.ivl / 30)} мес`;
  return `${(next.ivl / 365).toFixed(1)} г`;
}
