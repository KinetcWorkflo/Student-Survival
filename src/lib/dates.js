import { today } from "./dataMode.js";
export const daysUntil = (e, t = today()) => Math.ceil((new Date(e) - t) / 864e5);
export const formatLongDate = (e) =>
  (e instanceof Date ? e : new Date(e)).toLocaleDateString(`en-GB`, {
    day: `numeric`,
    month: `long`,
  });
export function startOfWeekISO() {
  let e = new Date(),
    t = (e.getDay() + 6) % 7,
    n = new Date(e);
  n.setDate(e.getDate() - t);
  n.setHours(0, 0, 0, 0);
  return n.toISOString().slice(0, 10);
}
export function assignmentProgress(e) {
  let t = Object.values(e.stages),
    n = t.filter(Boolean).length,
    r = Math.round((n / t.length) * 100);
  return {
    pct: r,
    status: r === 100 ? `Submitted` : r === 0 ? `Not Started` : `In Progress`,
    doneCount: n,
    total: t.length,
  };
}
export function timeAgo(e) {
  if (!e) {
    return `Just now`;
  }
  let t = Math.round((Date.now() - e) / 6e4);
  if (t < 1) {
    return `Just now`;
  }
  if (t < 60) {
    return `${t}m ago`;
  }
  let n = Math.round(t / 60);
  return n < 24
    ? `${n}h ago`
    : new Date(e).toLocaleTimeString(`en-GB`, {
        hour: `2-digit`,
        minute: `2-digit`,
      });
}
