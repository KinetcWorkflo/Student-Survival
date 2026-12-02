const Qn = 864e5;
const $n = (e) => `£${Math.abs(Math.round(e * 100) / 100).toFixed(2)}`;
const er = (e, t = (e) => e) => e.reduce((e, n) => e + t(n), 0);
const tr = (e, t) => Math.round((new Date(e) - new Date(t)) / Qn);
export const nr = [`Bill`, `Shopping`, `Household`, `Trip`, `Group meal`, `Subscription`];
export const rr = [`Kitchen`, `Bathroom`, `Bins`, `Hoovering`, `Living room`, `Recycling`];
function ir(e, t) {
  let n = e.members?.length ? e.members : t;
  if (!n.length) {
    return [];
  }
  let r = e.amount || 0;
  if (e.method === `By share` && e.shares) {
    let t = er(n, (t) => e.shares[t] || 0) || 1;
    return n.map((n) => ({
      person: n,
      owes: (r * (e.shares[n] || 0)) / t,
    }));
  }
  let i = r / n.length;
  return n.map((e) => ({
    person: e,
    owes: i,
  }));
}
export function ar(e, t) {
  let n = Object.fromEntries(t.map((e) => [e, 0]));
  (e || []).forEach((e) => {
    if (!e.settled) {
      ir(e, t).forEach(({ person, owes }) => {
        n[person] ?? (n[person] = 0);
        n[person] -= owes;
      });
      n[e.paidBy] ?? (n[e.paidBy] = 0);
      n[e.paidBy] += e.amount || 0;
    }
  });
  return Object.entries(n)
    .map(([e, t]) => ({
      person: e,
      amount: Math.round(t * 100) / 100,
    }))
    .sort((e, t) => t.amount - e.amount);
}
export function or(e, t) {
  let n = ar(e, t).map((e) => ({
      ...e,
    })),
    r = n.filter((e) => e.amount > 0.01).sort((e, t) => t.amount - e.amount),
    i = n.filter((e) => e.amount < -0.01).sort((e, t) => e.amount - t.amount),
    a = [],
    o = 0,
    s = 0;
  for (; o < r.length && s < i.length;) {
    let e = Math.min(r[o].amount, -i[s].amount);
    if (e > 0.01) {
      a.push({
        from: i[s].person,
        to: r[o].person,
        amount: Math.round(e * 100) / 100,
      });
    }
    r[o].amount -= e;
    i[s].amount += e;
    if (r[o].amount <= 0.01) {
      o++;
    }
    if (i[s].amount >= -0.01) {
      s++;
    }
  }
  return a;
}
export function sr(e, t) {
  return (e || [])
    .filter((e) => !e.settled && e.dueDate && tr(e.dueDate, t) < 0)
    .sort((e, t) => new Date(e.dueDate) - new Date(t.dueDate));
}
export function cr(e, t, n) {
  return e.length
    ? t.map((t, r) => ({
        task: t,
        person: e[(r + n) % e.length],
      }))
    : [];
}
export const lr = (e, t = `2026-01-05`) =>
  Math.max(0, Math.floor((new Date(e) - new Date(t)) / (7 * Qn)));
export function ur(e) {
  let t = e.members || [],
    n = er(t, (t) => e.contributions?.[t] || 0);
  return t
    .map((r) => ({
      person: r,
      hours: e.contributions?.[r] || 0,
      pct: Math.round(
        n > 0 ? ((e.contributions?.[r] || 0) / n) * 100 : 100 / Math.max(1, t.length),
      ),
      role: e.roles?.[r] || `—`,
    }))
    .sort((e, t) => t.hours - e.hours);
}
export function dr(e) {
  let t = e.tasks || [],
    n = t.filter((e) => e.done).length;
  return {
    done: n,
    total: t.length,
    pct: t.length ? Math.round((n / t.length) * 100) : 0,
  };
}
export function fr(e, t) {
  let n = [],
    r = e.members || [],
    i = ar(e.expenses, r).find((t) => t.person === (e.me || r[0])),
    a = sr(e.expenses, t);
  if (
    (i && i.amount < -1
      ? n.push({
          tone: `warning`,
          text: `You owe the house ${$n(i.amount)}. Settling small and often is what stops it becoming a conversation.`,
        })
      : i &&
        i.amount > 1 &&
        n.push({
          tone: `info`,
          text: `The house owes you ${$n(i.amount)}. Worth asking before it's forgotten.`,
        }),
    a.length)
  ) {
    let e = a[0];
    n.push({
      tone: `warning`,
      text: `"${e.name}" was due ${Math.abs(tr(e.dueDate, t))} days ago and nobody's marked it settled.`,
    });
  }
  let o = (e.expenses || []).filter((e) => !e.settled);
  if (o.length >= 5) {
    n.push({
      tone: `info`,
      text: `${o.length} expenses are still open. Settling up clears them in ${or(e.expenses, r).length} payments.`,
    });
  }
  let s = (e.expenses || []).find(
    (e) =>
      !e.settled &&
      /rent/i.test(e.name) &&
      e.dueDate &&
      tr(e.dueDate, t) >= 0 &&
      tr(e.dueDate, t) <= 5,
  );
  if (s) {
    n.push({
      tone: `warning`,
      text: `Rent is due in ${tr(s.dueDate, t)} days — ${$n((s.amount || 0) / Math.max(1, r.length))} each.`,
    });
  }
  let c = (e.expenses || []).filter((e) => {
    let n = -tr(e.date, t);
    return n >= 0 && n < 30;
  });
  if (c.length >= 3) {
    let e = er(c, (e) => e.amount || 0);
    n.push({
      tone: `info`,
      text: `${$n(e)} of shared costs in the last month — about ${$n(e / Math.max(1, r.length))} each.`,
    });
  }
  let l = {
    warning: 0,
    info: 1,
    positive: 2,
  };
  return n.sort((e, t) => l[e.tone] - l[t.tone]).slice(0, 4);
}
export const pr = {
  me: `You`,
  members: [`You`, `Sam`, `Priya`, `Tom`],
  expenses: [
    {
      id: 1,
      name: `Rent — August`,
      kind: `Bill`,
      amount: 1680,
      paidBy: `You`,
      date: `2026-07-20`,
      dueDate: `2026-08-01`,
      method: `Evenly`,
      settled: false,
    },
    {
      id: 2,
      name: `Electricity`,
      kind: `Bill`,
      amount: 138,
      paidBy: `Sam`,
      date: `2026-07-16`,
      dueDate: `2026-07-28`,
      method: `Evenly`,
      settled: false,
    },
    {
      id: 3,
      name: `House shop`,
      kind: `Shopping`,
      amount: 42.6,
      paidBy: `Priya`,
      date: `2026-07-19`,
      dueDate: `2026-07-26`,
      method: `Evenly`,
      settled: false,
    },
    {
      id: 4,
      name: `Broadband`,
      kind: `Subscription`,
      amount: 32,
      paidBy: `Tom`,
      date: `2026-07-10`,
      dueDate: `2026-07-18`,
      method: `Evenly`,
      settled: false,
    },
    {
      id: 5,
      name: `Cleaning supplies`,
      kind: `Household`,
      amount: 18.4,
      paidBy: `You`,
      date: `2026-07-08`,
      dueDate: `2026-07-15`,
      method: `Evenly`,
      settled: true,
    },
  ],
  rotaTasks: [`Kitchen`, `Bathroom`, `Bins`, `Hoovering`],
  tasksDone: {},
  projects: [
    {
      id: 1,
      name: `Strategic Management group report`,
      due: `2026-08-14`,
      members: [`You`, `Dan`, `Aisha`, `Marcus`],
      roles: {
        You: `Research`,
        Dan: `Writing`,
        Aisha: `Lead`,
        Marcus: `Slides`,
      },
      contributions: {
        You: 6,
        Dan: 4,
        Aisha: 8,
        Marcus: 2,
      },
      tasks: [
        {
          id: 1,
          text: `Agree the structure`,
          done: true,
        },
        {
          id: 2,
          text: `Split the research`,
          done: true,
        },
        {
          id: 3,
          text: `First draft`,
          done: false,
        },
        {
          id: 4,
          text: `Slides`,
          done: false,
        },
        {
          id: 5,
          text: `Rehearse`,
          done: false,
        },
      ],
      meetings: [
        {
          id: 1,
          date: `2026-07-18`,
          note: `Agreed sections and deadlines`,
        },
      ],
    },
  ],
};
const mr = 864e5;
export const hr = (e, t) => Math.round((new Date(e) - new Date(t)) / mr);
export const gr = (e) => new Date(e).getUTCMonth() + 1;
export const _r = {
  exams: {
    key: `exams`,
    label: `Exam Season`,
    color: `coral`,
    tagline: `Everything else is negotiable for a few weeks.`,
    focus: [`academics`, `health`],
    quiet: [`career`],
    weights: {
      Academics: 1.45,
      Wellbeing: 1.2,
      Food: 0.85,
      Money: 0.85,
      Career: 0.4,
    },
    changes: [
      `Today leads with revision and sleep, and stops suggesting career admin.`,
      `Your Life Score stops judging Career — nobody applies for anything mid-exams.`,
      `Countdowns pin exams above everything else with a date.`,
    ],
  },
  coursework: {
    key: `coursework`,
    label: `Coursework Period`,
    color: `amber`,
    tagline: `Several pieces at once — the order you do them in is the whole game.`,
    focus: [`academics`, `money`],
    quiet: [`career`],
    weights: {
      Academics: 1.35,
      Money: 1,
      Wellbeing: 1,
      Food: 0.9,
      Career: 0.6,
    },
    changes: [
      `Today leads with the Study Planner's ranking rather than the deadline nearest.`,
      `Career suggestions drop back until the pile clears.`,
    ],
  },
  term: {
    key: `term`,
    label: `University Term`,
    color: `cobalt`,
    tagline: `The everyday version — keep all five plates moving.`,
    focus: [`academics`, `money`, `health`, `career`],
    quiet: [],
    weights: {
      Academics: 1.15,
      Money: 1.1,
      Wellbeing: 1,
      Food: 1,
      Career: 1,
    },
    changes: [
      `All five areas are weighted evenly — this is the phase the app was built around.`,
      `Weekly budget and habit streaks carry their normal weight.`,
    ],
  },
  startOfTerm: {
    key: `startOfTerm`,
    label: `Start of Term`,
    color: `skyblue`,
    tagline: `Set the year up now and you spend the rest of it coasting on it.`,
    focus: [`money`, `academics`, `career`],
    quiet: [],
    weights: {
      Money: 1.4,
      Academics: 1.1,
      Career: 1.1,
      Wellbeing: 1,
      Food: 1.1,
    },
    changes: [
      `Money leads — the loan landing is the biggest single decision of your year.`,
      `The Growth Hub surfaces setup skills: bills, contracts, registering with a GP.`,
      `Routines get suggested before term buries them.`,
    ],
  },
  placementHunt: {
    key: `placementHunt`,
    label: `Placement Applications`,
    color: `cobalt`,
    tagline: `Applications close months before you think they do.`,
    focus: [`career`, `academics`],
    quiet: [],
    weights: {
      Career: 1.6,
      Academics: 1.1,
      Money: 0.95,
      Wellbeing: 1,
      Food: 0.9,
    },
    changes: [
      `Career moves to the top of Today, with deadlines treated like assignment deadlines.`,
      `The Life Score weights Career heaviest — this is the phase it decides.`,
    ],
  },
  placementYear: {
    key: `placementYear`,
    label: `Placement Year`,
    color: `mint`,
    tagline: `A salary, a commute and no lectures. Different app, same student.`,
    focus: [`money`, `career`, `health`],
    quiet: [`academics`],
    weights: {
      Money: 1.35,
      Career: 1.3,
      Wellbeing: 1.15,
      Food: 1,
      Academics: 0.3,
    },
    changes: [
      `Academics goes quiet — you're not being assessed this year.`,
      `Money switches from surviving a loan to what to do with a wage.`,
      `The Growth Hub moves to workplace and adult-admin skills.`,
    ],
  },
  workingSummer: {
    key: `workingSummer`,
    label: `Working Summer`,
    color: `mint`,
    tagline: `What you earn now decides what October feels like.`,
    focus: [`money`, `career`, `health`],
    quiet: [`academics`],
    weights: {
      Money: 1.5,
      Career: 1.3,
      Wellbeing: 1.15,
      Food: 1.05,
      Academics: 0.35,
    },
    changes: [
      `The Income Planner becomes the main screen — summer earnings against the autumn gap.`,
      `Academics goes quiet until your next deadline actually exists.`,
      `Challenges switch from cutting costs to banking what you earn.`,
    ],
  },
  summer: {
    key: `summer`,
    label: `Summer Break`,
    color: `amber`,
    tagline: `The months that decide next year, spent as if they don't.`,
    focus: [`money`, `career`, `health`],
    quiet: [`academics`],
    weights: {
      Money: 1.4,
      Career: 1.45,
      Wellbeing: 1.2,
      Food: 1,
      Academics: 0.3,
    },
    changes: [
      `The Income Planner shows the gap between now and your next student finance payment.`,
      `Career leads Today — this is when applications for next year open.`,
      `Academics goes quiet entirely. No deadlines exist, so none are invented.`,
      `The Growth Hub surfaces the skills there's finally time for.`,
    ],
  },
  graduation: {
    key: `graduation`,
    label: `Graduation Prep`,
    color: `cobalt`,
    tagline: `The last few months where the university is still on your side.`,
    focus: [`career`, `money`],
    quiet: [`academics`],
    weights: {
      Career: 1.7,
      Money: 1.35,
      Wellbeing: 1.1,
      Food: 0.95,
      Academics: 0.4,
    },
    changes: [
      `Career leads everything — graduate schemes, references, and the alumni services you lose access to.`,
      `Money shifts to the first gap: the months between your last loan payment and a first salary.`,
      `Life Skills moves to the adult-admin list — tax codes, tenancies, pensions.`,
    ],
  },
};
export const vr = (e) => {
  let t = String(e || ``);
  return /final|3rd|third/i.test(t)
    ? 3
    : /4th|fourth/i.test(t)
      ? 4
      : /2nd|second/i.test(t)
        ? 2
        : /foundation|1st|first/i.test(t)
          ? 1
          : parseInt(t, 10) || 2;
};
export const yr = (e) =>
  !/loan|finance|grant|bursary|scholarship|parent|family/i.test(`${e.type || ``} ${e.label || ``}`);
