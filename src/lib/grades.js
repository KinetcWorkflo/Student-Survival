import { useEffect, useRef, useState } from "react";
import { un } from "../data/academicSeed.js";
export function dn(e) {
  return e.map((e) => {
    let t = e.assessments.filter((e) => e.score !== null),
      n = t.reduce((e, t) => e + t.weight, 0),
      r = n > 0 ? t.reduce((e, t) => e + t.score * t.weight, 0) / n : null;
    return {
      id: e.id,
      name: e.name,
      credits: e.credits,
      currentAvg: r,
      gradedWeight: n,
    };
  });
}
export function fn(e) {
  let t = e.filter((e) => e.currentAvg !== null),
    n = t.reduce((e, t) => e + t.credits, 0),
    r = n > 0 ? t.reduce((e, t) => e + t.currentAvg * t.credits, 0) / n : 0;
  return {
    weightedAvg: r,
    classification:
      t.length === 0
        ? `Not yet graded`
        : r >= 70
          ? `First`
          : r >= 60
            ? `2:1`
            : r >= 50
              ? `2:2`
              : r >= 40
                ? `Third`
                : `Below pass`,
    gradedCount: t.length,
  };
}
export function pn(e) {
  let t = un.filter((t) => t.min > e).sort((e, t) => e.min - t.min);
  if (t.length === 0) {
    return null;
  }
  let n = t[0];
  return {
    label: n.label,
    pointsNeeded: Math.round((n.min - e) * 10) / 10,
  };
}
export function mn(e, t = 550) {
  let [n, r] = useState(e),
    i = useRef(e),
    a = useRef();
  useEffect(() => {
    let n = i.current,
      o = e - n;
    if (Math.abs(o) < 0.001) {
      r(e);
      i.current = e;
      return;
    }
    let s = performance.now();
    function c(l) {
      let u = Math.min((l - s) / t, 1),
        d = 1 - (1 - u) ** 3;
      r(n + o * d);
      if (u < 1) {
        a.current = requestAnimationFrame(c);
      } else {
        i.current = e;
      }
    }
    a.current = requestAnimationFrame(c);
    return () => cancelAnimationFrame(a.current);
  }, [e]);
  return n;
}
