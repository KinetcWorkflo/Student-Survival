import { $ } from "./ExercisePlan.jsx";
const yd = (e) => new Date(new Date($).getTime() - e * 864e5).toISOString().slice(0, 10);
export const bd = (e) => (Array.isArray(e?.history) ? e.history : []);
export const xd = (e) => bd(e).includes($);
export const Sd = (e) => (Array.isArray(e?.misses) ? e.misses : []);
export const Cd = (e) => Sd(e).includes($);
export const wd = /gym|exercise|workout/;
export const Td = (e) => e.find((e) => wd.test(e.name.toLowerCase()));
export function Ed(props) {
  let t = new Set(bd(props)),
    n = new Set(Sd(props));
  if (n.has($)) {
    return 0;
  }
  let r = +!t.has($),
    i = 0;
  for (; t.has(yd(r)) && !n.has(yd(r));) {
    i++;
    r++;
  }
  return i;
}
export function Dd(props) {
  let t = [...bd(props)].sort(),
    n = 0,
    r = 0,
    i = null;
  for (let e of t) {
    r = i && new Date(e) - new Date(i) === 864e5 ? r + 1 : 1;
    n = Math.max(n, r);
    i = e;
  }
  return n;
}
export function Od(e, t = 30) {
  let n = new Set(bd(e)),
    r = 0;
  for (let e = 0; e < t; e++) {
    if (n.has(yd(e))) {
      r++;
    }
  }
  return Math.round((r / t) * 100);
}
export function kd(e, t) {
  let n = new Set(bd(e)),
    r = 0;
  for (let e = 0; e < t; e++) {
    if (n.has(yd(e))) {
      r++;
    }
  }
  return r;
}
function Ad(props) {
  let t = [...bd(props)].sort();
  return t.length ? t[t.length - 1] : null;
}
function jd(e) {
  let t = Ad(e);
  if (!t) {
    return `Not yet started`;
  }
  let n = Math.round((new Date($) - new Date(t)) / 864e5);
  return n <= 0 ? `Today` : n === 1 ? `Yesterday` : `${n} days ago`;
}
function Md(props) {
  let t = Sd(props),
    n = (e) => (e === 0 ? `Today` : e === 1 ? `Yesterday` : `${e} days ago`);
  if (t.length) {
    let e = [...t].sort().pop();
    return n(Math.round((new Date($) - new Date(e)) / 864e5));
  }
  let r = new Set(bd(props));
  for (let e = 0; e < 365; e++) {
    if (!r.has(yd(e))) {
      return n(e);
    }
  }
  return `Over a year ago`;
}
export function Nd(props) {
  return {
    streak: Ed(props),
    best: Dd(props),
    total: bd(props).length,
    consistency: Od(props),
    weekly: Od(props, 7),
    lastLabel: jd(props),
    lastOccurrence: Md(props),
    doneToday: xd(props),
    missedToday: Cd(props),
  };
}
export function Pd(props) {
  if (!props.length) {
    return 0;
  }
  let t = (t) => props.reduce((e, n) => e + t(n), 0) / props.length,
    n = t((e) => Od(e, 30)),
    r = t((e) => Od(e, 7)),
    i = Math.min(100, (t((e) => Ed(e)) / 30) * 100),
    a = Math.min(100, (t((e) => Dd(e)) / 60) * 100);
  return Math.round(n * 0.4 + r * 0.3 + i * 0.2 + a * 0.1);
}
const Fd = [
  {
    min: 90,
    label: `Excellent`,
    color: `var(--mint)`,
  },
  {
    min: 75,
    label: `Great`,
    color: `var(--mint)`,
  },
  {
    min: 50,
    label: `Improving`,
    color: `var(--amber)`,
  },
  {
    min: 0,
    label: `Needs attention`,
    color: `var(--coral)`,
  },
];
export const Id = (e) => Fd.find((t) => e >= t.min);
export function Ld(e, t) {
  let n = e.type === `bad`;
  return t.streak >= 100
    ? {
        tone: `positive`,
        text: `${t.streak} days. This isn't a streak any more, it's just who you are now.`,
      }
    : t.streak >= 30
      ? {
          tone: `positive`,
          text: `One month${t.streak > 30 ? `+` : ``} in — you're past the point where this takes willpower.`,
        }
      : t.streak === 7 || (t.streak > 7 && t.streak < 14)
        ? {
            tone: `positive`,
            text: `Fantastic work — a full week of consistency.`,
          }
        : t.streak === 0 && t.best >= 5
          ? {
              tone: `info`,
              text: n
                ? `You broke your streak, but the ${t.best} clean days before it haven't disappeared. Focus on starting a new streak tomorrow.`
                : `You broke your streak, but the progress isn't lost — you've done ${t.best} in a row before, so you know it's possible.`,
            }
          : t.consistency < 50 && t.total > 0 && !n
            ? {
                tone: `warning`,
                text: `You've been less consistent recently. Try focusing on one habit at a time rather than all of them.`,
              }
            : t.consistency >= 90
              ? {
                  tone: `positive`,
                  text: `${t.consistency}% consistency this month. Excellent — keep the routine exactly as it is.`,
                }
              : t.consistency < 50 && t.total > 0
                ? {
                    tone: `warning`,
                    text: n
                      ? `This one's slipping. Try removing the trigger rather than relying on willpower.`
                      : `Less consistent lately. Try shrinking the daily target until it's easy to hit again.`,
                  }
                : t.total === 0
                  ? {
                      tone: `info`,
                      text: n
                        ? `Tick each day you get through without it.`
                        : `Tick it off the first time you do it and the streak starts today.`,
                    }
                  : null;
}
