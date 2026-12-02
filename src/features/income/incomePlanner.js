import { Br, Hr, Kr, Lr, Mr, Rr, Ur, Vr, Wr, wr, zr } from "../year/academicPhase.js";
function qr(e, t) {
  let n = e.filter((e) => Kr(e) && e.nextDate);
  return (t || []).filter(
    (e) =>
      !n.some(
        (t) =>
          t.nextDate === e.date &&
          Math.abs((t.amount || 0) - (e.amount || 0)) < Math.max(1, (e.amount || 0) * 0.02),
      ),
  );
}
function Jr(e, t, n) {
  let r = e.amount || 0,
    i = e.recurrence || `Monthly`;
  if (!r) {
    return 0;
  }
  if (i === `Weekly`) {
    return (30 / 7) * r;
  }
  if (i === `Monthly`) {
    return r;
  }
  if (!e.nextDate) {
    return 0;
  }
  let a = new Date(e.nextDate);
  if (a >= t && a < n) {
    return r;
  }
  if (i === `Termly`) {
    for (let e = 1; e <= 3; e++) {
      let i = new Date(a.getTime() + e * Mr.Termly * Lr);
      if (i >= t && i < n) {
        return r;
      }
    }
  }
  return 0;
}
export function Yr(props) {
  let t = props.today,
    n = props.hourly || 12.21,
    r = props.totalBudget || props.profile?.monthlyBudget || 0,
    i = props.incomeSources || [],
    a = qr(
      i,
      (props.studentFinancePayments || []).filter((e) => e.date && e.status !== `Received`),
    ),
    o =
      [
        ...i
          .filter((e) => Kr(e) && e.nextDate)
          .map((e) => ({
            date: e.nextDate,
            amount: e.amount || 0,
            label: e.label || e.type,
          })),
        ...a.map((e) => ({
          date: e.date,
          amount: e.amount || 0,
          label: `Student finance`,
        })),
      ]
        .filter((e) => Vr(e.date, t) >= 0)
        .sort((e, t) => new Date(e.date) - new Date(t.date))[0] || null,
    s = o ? Vr(o.date, t) : null,
    c = o
      ? Br(
          i.filter((e) => !Kr(e)),
          (e) => {
            let n = e.recurrence || `Monthly`,
              r = Mr[n] || 30;
            return n === `One-off`
              ? e.nextDate && Vr(e.nextDate, t) <= s && Vr(e.nextDate, t) >= 0
                ? e.amount
                : 0
              : (e.amount || 0) * (s / r);
          },
        )
      : 0,
    l = o ? (r / 30) * s : 0,
    u = Math.max(0, l - c),
    d = s ? Math.max(1, s / 7) : 1,
    f = [],
    p = 0,
    m = new Date(t);
  for (let e = 0; e < 6; e++) {
    let t = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + e, 1)),
      n = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + e + 1, 1)),
      o = Br(i, (e) => Jr(e, t, n));
    o += Br(
      a.filter((e) => new Date(e.date) >= t && new Date(e.date) < n),
      (e) => e.amount || 0,
    );
    let s =
        e === 0
          ? (new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), 0)).getUTCDate() -
              m.getUTCDate() +
              1) /
            30
          : 1,
      c = r * (e === 0 ? Math.max(0.1, s) : 1),
      l = o * (e === 0 ? Math.max(0.1, s) : 1) - c;
    p += l;
    f.push({
      key: `${t.getUTCFullYear()}-${t.getUTCMonth()}`,
      label: Wr[t.getUTCMonth()],
      year: t.getUTCFullYear(),
      in: Math.round(o * (e === 0 ? Math.max(0.1, s) : 1)),
      out: Math.round(c),
      net: Math.round(l),
      running: Math.round(p),
      partial: e === 0,
    });
  }
  let h = [];
  if (o && u > 0) {
    h.push({
      tone: `warning`,
      text: `${zr(u)} short before ${o.label.toLowerCase()} lands on ${Zr(o.date)}. At ${Rr(n)} an hour that's ${Math.ceil(u / n)} hours of work, or ${zr(u / d)} a week between now and then.`,
    });
  } else {
    if (o) {
      h.push({
        tone: `positive`,
        text: `Your recorded income covers the ${s} days until ${o.label.toLowerCase()} with about ${zr(c - l)} spare. That spare is the only money all year that isn't already spoken for.`,
      });
    } else {
      h.push({
        tone: `info`,
        text: `No future student finance or loan payment is recorded, so there's nothing to plan against yet. Adding the date turns this page from a guess into a countdown.`,
      });
    }
  }
  let g = f.reduce(
    (e, t) => (t.running < e.running ? t : e),
    f[0] || {
      running: 0,
    },
  );
  if (
    (g &&
      g.running < 0 &&
      h.push({
        tone: `warning`,
        text: `On what's recorded, your position bottoms out in ${g.label} at ${zr(g.running)} down. That's the month to work backwards from, not the month to worry in.`,
      }),
    !i.filter((e) => !Kr(e)).length)
  ) {
    h.push({
      tone: `info`,
      text: `No earned income recorded. If you're working over the summer, adding it here is what makes the rest of this page true.`,
    });
  } else if (u > 0) {
    let e = u / d;
    h.push({
      tone: `info`,
      text: `Closing the gap means about ${Math.ceil(e / n)} extra hours a week, or spending ${zr(e)} a week less. Most students find the second easier than the first.`,
    });
  }
  let _ = [];
  for (let t = 3; t >= 0; t--) {
    let n = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() - t, 1)),
      r = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() - t + 1, 1)),
      i = (props.transactions || []).filter(
        (e) => e.type === `income` && new Date(e.date) >= n && new Date(e.date) < r,
      );
    _.push({
      label: Wr[n.getUTCMonth()],
      amount: Math.round(Br(i, (e) => Math.abs(e.amount))),
      count: i.length,
    });
  }
  let v = _.filter((e) => e.count > 0),
    y =
      v.length >= 2
        ? v[v.length - 1].amount > v[v.length - 2].amount
          ? `up`
          : v[v.length - 1].amount < v[v.length - 2].amount
            ? `down`
            : `flat`
        : null,
    b = Br(props.savingsGoals || [], (e) => e.current || 0),
    x = {
      amount: Math.round(u),
      saved: Math.round(b),
      pct: u > 0 ? Math.min(100, Math.round((b / u) * 100)) : 100,
      label: o ? `Before ${Zr(o.date)}` : `No date set`,
    },
    S = Br(
      i.filter((e) => !Kr(e)),
      (e) => {
        let t = e.recurrence || `Monthly`;
        return t === `Weekly`
          ? (e.amount || 0) * 52
          : t === `Monthly`
            ? (e.amount || 0) * 12
            : t === `Termly`
              ? (e.amount || 0) * 3
              : e.amount || 0;
      },
    ),
    C = {
      annualEarned: Math.round(S),
      allowance: Xr,
      underAllowance: S < Xr,
      headroom: Math.round(Xr - S),
      note:
        S <= 0
          ? `No earned income recorded, so there's nothing to check yet.`
          : S < 12570
            ? `On what's recorded you'd earn about ${zr(S)} this tax year — under the ${zr(Xr)} personal allowance, so you shouldn't be paying income tax at all. If your payslip shows any, you're probably on an emergency code and can claim it back.`
            : `On what's recorded you'd earn about ${zr(S)} this tax year, which is over the ${zr(Xr)} personal allowance. Income tax on the excess is expected — an emergency code taking more than that is not.`,
    };
  if (y === `down` && v.length >= 2) {
    h.push({
      tone: `info`,
      text: `Your earned income fell from ${zr(v[v.length - 2].amount)} to ${zr(v[v.length - 1].amount)} month on month. Worth knowing before the projection above becomes optimistic.`,
    });
  }
  return {
    gap: o,
    gapDays: s,
    gapDate: o?.date || null,
    gapLabel: o?.label || null,
    gapAmount: o?.amount || 0,
    livingCost: Math.round(l),
    expectedIn: Math.round(c),
    shortfall: Math.round(u),
    perWeek: Math.round(u / d),
    hours: Math.ceil(u / n),
    hourly: n,
    monthly: r,
    months: f,
    insights: h,
    trend: _,
    trendDirection: y,
    target: x,
    tax: C,
  };
}
const Xr = 12570;
function Zr(props) {
  let t = new Date(props);
  return `${t.getUTCDate()} ${Wr[t.getUTCMonth()]}`;
}
export const Qr = (e) => !wr.includes(e) && e !== `Income`;
export const $r = [
  `Rent`,
  `Utilities`,
  `Phone`,
  `Internet`,
  `TV Licence`,
  `Contents Insurance`,
  `Healthcare`,
];
export const ei = (e, t, n) =>
  Br(
    (e.transactions || []).filter(
      (r) =>
        r.type === `expense` &&
        n(r.category) &&
        String(r.date).slice(0, 10) >= t &&
        Hr(r.date, e.today) >= 0,
    ),
    (e) => Math.abs(e.amount),
  );
export const ti = (e, t, n) => Math.min(n, Math.max(0, Vr(e.today, t) + 1));
export function ni(e, t, n, r) {
  let i = ti(e, t, n),
    a = 0;
  for (let n = 0; n < i; n++) {
    let i = Ur(t, n);
    if (
      !(e.transactions || []).some(
        (e) => e.type === `expense` && r(e.category) && String(e.date).slice(0, 10) === i,
      )
    ) {
      a++;
    }
  }
  return {
    clean: a,
    run: i,
  };
}
