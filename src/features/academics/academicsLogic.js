import { rn } from "../../data/academicSeed.js";
import { assignmentProgress, daysUntil } from "../../lib/dates.js";
export function Ou(props) {
  let t = props.filter((e) => assignmentProgress(e).status !== `Submitted`);
  return t.length === 0
    ? null
    : [...t].sort(
        (e, t) =>
          daysUntil(e.dueDate) - daysUntil(t.dueDate) ||
          assignmentProgress(e).pct - assignmentProgress(t).pct,
      )[0];
}
export function ku(e) {
  return rn.find((t) => !e.stages[t]) || null;
}
export function Au(props) {
  return props.filter(
    (e) =>
      assignmentProgress(e).status !== `Submitted` &&
      daysUntil(e.dueDate) >= 0 &&
      daysUntil(e.dueDate) <= 7,
  );
}
