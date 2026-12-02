// Whose data the app is showing.
//
// - "own": a real student's data, entered during set-up. Starts empty and uses
//   the real date.
// - "example": the built-in demo student (Alex Morgan), frozen on the demo date
//   so the example deadlines, bills and history line up.
//
// The mode is saved with the rest of the app's data (localStorage, `unovia:`).
const STORAGE_PREFIX = `unovia:`;
const EXAMPLE_TODAY = `2026-07-22`;

function read(key) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {}
}

export const isExampleData = () => read(`dataMode`) === `example`;

/** Has this device been set up (own profile saved, or example data chosen)? */
export const isSetUp = () => isExampleData() || Boolean(read(`profile`)?.name);

/** Pick the example value in example mode and the empty value otherwise. */
export const exampleOr = (example, empty) => (isExampleData() ? example : empty);

/** Local calendar date as YYYY-MM-DD. */
export function localISODate(d = new Date()) {
  const p = (n) => String(n).padStart(2, `0`);
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/**
 * Today at midnight, in the same form as `new Date("YYYY-MM-DD")` so date maths
 * against stored ISO dates stays whole days. Example data uses its fixed demo date.
 */
export const todayISO = () => (isExampleData() ? EXAMPLE_TODAY : localISODate());
export const today = () => new Date(todayISO());

/** Today at local noon: for showing the date or weekday, where time zones must not shift the day. */
export const todayForDisplay = () => new Date(`${todayISO()}T12:00:00`);

/** Days from today up to the end of this month, counting today (at least 1). */
export function daysLeftInMonth() {
  const t = today();
  const end = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 1));
  return Math.max(1, Math.round((end - t) / 864e5));
}

/** Save a new student's set-up and switch to their own data. */
export function saveOwnSetup(profile) {
  write(`profile`, profile);
  write(`dataMode`, `own`);
}

export function chooseExampleData() {
  write(`dataMode`, `example`);
}

/** Remove everything this app saved on this device (keeps appearance settings). */
export function clearAllData({ keepAppearance = true } = {}) {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith(STORAGE_PREFIX) && !(keepAppearance && k === `${STORAGE_PREFIX}appearance`))
      keys.push(k);
  }
  keys.forEach((k) => localStorage.removeItem(k));
}

/**
 * The best guess at the start of the current UK term: late September, early
 * January or late April, whichever most recently passed.
 */
export function guessTermStart(now = new Date()) {
  const y = now.getFullYear();
  const starts = [
    new Date(y - 1, 8, 22),
    new Date(y, 0, 6),
    new Date(y, 3, 20),
    new Date(y, 8, 22),
  ].filter((d) => d <= now);
  return localISODate(starts[starts.length - 1]);
}

/** Week of term (1-based), or null when there's no term start or it's out of range. */
export function termWeek(termStart, on = today()) {
  if (!termStart) return null;
  const start = new Date(termStart);
  if (Number.isNaN(start.getTime())) return null;
  const week = Math.floor((on - start) / (7 * 864e5)) + 1;
  return week >= 1 && week <= 16 ? week : null;
}
