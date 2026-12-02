const Ya = 864e5;
const Xa = [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`];
const Za = (e) => String(e).slice(0, 10);
const Qa = (e, t) => new Date(new Date(e).getTime() + t * Ya).toISOString().slice(0, 10);
const $a = (e) => Xa[new Date(e).getDay()];
const eo = (e) =>
  new Date(e).toLocaleDateString(`en-GB`, {
    weekday: `long`,
  });
const to = (e, t) => Za(e) === t;
const no = (e, t) => Math.round((new Date(Za(e)) - new Date(t)) / Ya);
const ro = (e) =>
  Number.isFinite(e)
    ? `£${Math.abs(e) >= 100 ? Math.round(e) : e.toFixed(2).replace(/\.00$/, ``)}`
    : `£0`;
const io = (e) => e.nextIncome?.label || e.nextIncome?.type || `your next payment`;
const ao = (e, t = (e) => e) => e.reduce((e, n) => e + t(n), 0);
const oo = (e, t) =>
  e.filter((e) => e.day === $a(t)).sort((e, t) => e.start.localeCompare(t.start));
const so = (e, t) =>
  ao(
    e.filter((e) => e.amount < 0 && to(e.date, t)),
    (e) => Math.abs(e.amount),
  );
const co = (e) => !!e.stages?.Submission;
const lo = (e, t) =>
  e
    .filter((e) => !co(e) && no(e.dueDate, t) >= 0)
    .sort((e, n) => no(e.dueDate, t) - no(n.dueDate, t));
function uo(e, t) {
  let n = lo(e, t);
  return n.length
    ? [...n].sort((e, n) => {
        let r = +(no(e.dueDate, t) <= 7),
          i = +(no(n.dueDate, t) <= 7);
        return r === i
          ? (n.weighting || 0) - (e.weighting || 0) || no(e.dueDate, t) - no(n.dueDate, t)
          : i - r;
      })[0]
    : null;
}
function H(e, t) {
  let n = oo(e.timetable, t).length,
    r = e.assignments.filter((e) => !co(e) && to(e.dueDate, t)).length,
    i = e.events.filter((e) => to(e.date, t)).length;
  return n + r * 3 + i * 2;
}
function fo(e, t) {
  let n = [0, 1, 2, 3, 4, 5, 6].map((n) => H(e, Qa(t, n - new Date(t).getDay() + 1))),
    r = H(e, t),
    i = n.filter((e) => e > r).length;
  return r === 0
    ? {
        text: `a quiet day`,
        rank: i,
      }
    : i === 0
      ? {
          text: `your busiest day this week`,
          rank: 0,
        }
      : i <= 1
        ? {
            text: `one of your busiest days this week`,
            rank: i,
          }
        : i >= 5
          ? {
              text: `one of your lighter days`,
              rank: i,
            }
          : {
              text: `a normal day`,
              rank: i,
            };
}
export function po(e) {
  let t = e.today,
    n = [],
    r = fo(e, t);
  oo(e.timetable, t).forEach((e) => {
    n.push({
      key: `class_${e.id}`,
      icon: `class`,
      label: `${e.module} ${e.type.toLowerCase()} at ${e.start}`,
      detail: `${e.room}, ${e.building}`,
      tone: `info`,
    });
  });
  let i = lo(e.assignments, t),
    a = uo(e.assignments, t);
  if (a) {
    let e = no(a.dueDate, t);
    n.push({
      key: `assignment`,
      icon: `study`,
      label:
        e === 0 ? `${a.title} is due today` : `${a.title} due in ${e} ${e === 1 ? `day` : `days`}`,
      detail: a.weighting
        ? `${a.weighting}% of the module — the heaviest thing on your list`
        : `No weighting set`,
      tone: e <= 2 ? `critical` : e <= 5 ? `warning` : `info`,
    });
  }
  {
    let r = so(e.transactions, t),
      i = e.dailyLimit - r,
      a = e.remaining <= 0 || e.dailyLimit <= 0;
    n.push({
      key: `budget`,
      icon: `money`,
      label: a
        ? `Nothing left in this period's budget`
        : `${ro(Math.max(0, i))} safe to spend today`,
      detail: a
        ? `${io(e)} lands in ${e.daysToNextIncome} ${e.daysToNextIncome === 1 ? `day` : `days`} — anything from here comes out of savings`
        : r > 0
          ? `${ro(r)} spent already · ${ro(e.remaining)} left until ${io(e).toLowerCase()}`
          : `${ro(e.remaining)} left across ${e.daysToNextIncome} ${e.daysToNextIncome === 1 ? `day` : `days`}`,
      tone: a || i <= 0 ? `critical` : i < e.dailyLimit * 0.4 ? `warning` : `positive`,
    });
  }
  e.bills
    .filter((e) => e.dueDate && no(e.dueDate, t) >= 0 && no(e.dueDate, t) <= 3)
    .forEach((e) => {
      let r = no(e.dueDate, t);
      n.push({
        key: `bill_${e.id || e.name}`,
        icon: `money`,
        label: `${e.name} — ${ro(e.amount)} ${r === 0 ? `due today` : r === 1 ? `due tomorrow` : `due in ${r} days`}`,
        detail: `Leave this out of today's spending`,
        tone: r <= 1 ? `warning` : `info`,
      });
    });
  e.events
    .filter((e) => to(e.date, t))
    .forEach((e) =>
      n.push({
        key: `event_${e.id}`,
        icon: `event`,
        label: e.title,
        detail: e.category,
        tone: `info`,
      }),
    );
  let o = e.habits.filter((e) => !e.paused && e.type !== `bad` && !(e.history || []).includes(t));
  if (o.length) {
    n.push({
      key: `habits`,
      icon: `habit`,
      label: o.length === 1 ? `${o[0].name} not done yet` : `${o.length} habits still to do`,
      detail:
        o.map((e) => e.name).join(`, `) +
        (o.some((e) => e.streak >= 5)
          ? ` — you have a ${Math.max(...o.map((e) => e.streak || 0))}-day streak riding on this`
          : ``),
      tone: o.some((e) => (e.streak || 0) >= 5) ? `warning` : `info`,
    });
  }
  (e.notes || [])
    .filter((e) => e.reminder && !e.archived && no(e.reminder, t) >= 0 && no(e.reminder, t) <= 1)
    .forEach((e) =>
      n.push({
        key: `note_${e.id}`,
        icon: `note`,
        label: e.title || `Note reminder`,
        detail: no(e.reminder, t) === 0 ? `Reminder set for today` : `Reminder set for tomorrow`,
        tone: `info`,
      }),
    );
  let s = a
    ? `Start with ${a.title}${a.weighting ? ` — at ${a.weighting}% it moves your grade more than anything else open right now` : ``}.`
    : i.length === 0 && e.assignments.length > 0
      ? `Nothing is outstanding. This is the week to get ahead rather than catch up.`
      : null;
  return {
    greeting: `Good morning${e.profile?.name ? `, ${e.profile.name.split(` `)[0]}` : ``}.`,
    headline: `${eo(t)} looks like ${r.text}.`,
    items: n,
    focus: s,
  };
}
export function mo(e) {
  let t = e.today,
    n = (() => {
      let e = new Date();
      return e.getHours() * 60 + e.getMinutes();
    })(),
    r = (e) => {
      let [t, n] = String(e).split(`:`).map(Number);
      return t * 60 + (n || 0);
    },
    i = [],
    a = [],
    o = so(e.transactions, t),
    s = e.dailyLimit,
    c = s - o;
  if (o > 0) {
    i.push(`Spent ${ro(o)} so far`);
  }
  let l = ((e.customStudyTasks || {})[t] || []).filter((e) => e.done).length,
    u = ((e.customStudyTasks || {})[t] || []).filter((e) => !e.done);
  if (l > 0) {
    i.push(`${l} study ${l === 1 ? `task` : `tasks`} done`);
  }
  if (u.length) {
    a.push({
      key: `study`,
      icon: `study`,
      label: `${u.length} study ${u.length === 1 ? `task` : `tasks`} still open`,
      detail: u
        .map((e) => e.text)
        .slice(0, 3)
        .join(`, `),
      tone: `warning`,
    });
  }
  let d = e.workoutLog.filter((e) => to(e.date, t));
  if (d.length) {
    i.push(`Trained — ${d.map((e) => e.type).join(`, `)}`);
  }
  let f = e.habits.filter((e) => !e.paused && (e.history || []).includes(t));
  if (f.length) {
    i.push(`${f.length} ${f.length === 1 ? `habit` : `habits`} logged`);
  }
  let p = e.habits.filter((e) => !e.paused && e.type !== `bad` && !(e.history || []).includes(t));
  if (p.length) {
    let e = Math.max(0, ...p.map((e) => e.streak || 0));
    a.push({
      key: `habits`,
      icon: `habit`,
      label: `${p.length} ${p.length === 1 ? `habit` : `habits`} still to do`,
      detail:
        p.map((e) => e.name).join(`, `) +
        (e >= 5 ? ` — a ${e}-day streak is still recoverable today` : ``),
      tone: e >= 5 ? `warning` : `info`,
    });
  }
  let m = e.foodLog.filter((e) => to(e.date, t));
  if (m.length) {
    let t = ao(m, (e) => e.protein || 0),
      n = e.healthStats?.proteinGoal || 150;
    i.push(`${ao(m, (e) => e.calories || 0)} kcal and ${t}g protein logged`);
    if (t < n) {
      a.push({
        key: `protein`,
        icon: `habit`,
        label: `${n - t}g of protein still to go`,
        detail: `Easier across two meals than one — a shake or Greek yoghurt closes most of it`,
        tone: `info`,
      });
    }
  } else {
    a.push({
      key: `food`,
      icon: `habit`,
      label: `No food logged today`,
      detail: `Even a rough entry keeps your targets meaningful`,
      tone: `warning`,
    });
  }
  oo(e.timetable, t)
    .filter((e) => r(e.start) > n)
    .forEach((e) =>
      a.push({
        key: `class_${e.id}`,
        icon: `class`,
        label: `${e.module} ${e.type.toLowerCase()} at ${e.start}`,
        detail: `${e.room}, ${e.building}`,
        tone: `info`,
      }),
    );
  let h = e.remaining <= 0 || s <= 0;
  a.push({
    key: `budget`,
    icon: `money`,
    label: h
      ? `Nothing left in this period's budget`
      : `${ro(Math.max(0, c))} left of today's allowance`,
    detail: h
      ? `${io(e)} lands in ${e.daysToNextIncome} ${e.daysToNextIncome === 1 ? `day` : `days`}`
      : o > 0
        ? `${ro(o)} of ${ro(s)} spent`
        : `Nothing spent yet today`,
    tone: h || c <= 0 ? `critical` : c < s * 0.4 ? `warning` : `positive`,
  });
  let g = uo(e.assignments, t),
    _ = u.length
      ? `Clear ${u[0].text} before the day gets away from you — it's already on your plan, so it costs a decision you've made rather than one you haven't.`
      : g
        ? `The afternoon's best use is ${g.title}${g.weighting ? ` — at ${g.weighting}% it's the heaviest thing open` : ``}. Even one focused block moves it.`
        : p.length
          ? `Nothing academic is outstanding. ${p[0].name} is the one thing left that would make today count as a full day.`
          : null;
  return {
    greeting: `Afternoon check-in.`,
    headline:
      i.length === 0
        ? `Nothing logged yet today. There's still most of a ${eo(t)} left.`
        : a.filter((e) => e.tone === `warning` || e.tone === `critical`).length === 0
          ? `${eo(t)} is going well — ${i.length} ${i.length === 1 ? `thing` : `things`} already done.`
          : `Half a day gone. ${i.length} done, ${a.length} still open.`,
    done: i,
    items: a,
    focus: _,
  };
}
export function ho(e) {
  let t = e.today,
    n = [],
    r = [],
    i = so(e.transactions, t);
  if (e.remaining <= 0 || e.dailyLimit <= 0) {
    r.push(
      i > 0
        ? `Spent ${ro(i)} with nothing left in this period's budget`
        : `Nothing left in this period's budget — ${ro(0)} spent today, which is the right call`,
    );
  } else {
    (i <= e.dailyLimit ? n : r).push(
      i <= e.dailyLimit
        ? `Stayed inside today's budget — ${ro(i)} of ${ro(e.dailyLimit)}`
        : `Went ${ro(i - e.dailyLimit)} over today's budget`,
    );
  }
  let a = ((e.customStudyTasks || {})[t] || []).filter((e) => e.done).length;
  (a > 0 ? n : r).push(
    a > 0 ? `Finished ${a} study ${a === 1 ? `task` : `tasks`}` : `No study tasks ticked off today`,
  );
  let o = e.workoutLog.filter((e) => to(e.date, t));
  if (o.length) {
    n.push(`Trained — ${o.map((e) => e.type).join(`, `)} (${ao(o, (e) => e.duration || 0)} min)`);
  }
  let s = e.habits.filter((e) => !e.paused && (e.history || []).includes(t));
  if (s.length) {
    n.push(
      `Kept ${s.length} ${s.length === 1 ? `habit` : `habits`} going — ${s.map((e) => e.name).join(`, `)}`,
    );
  }
  let c = e.habits.filter((e) => !e.paused && e.type !== `bad` && !(e.history || []).includes(t));
  if (c.length) {
    r.push(`${c.map((e) => e.name).join(`, `)} not logged today`);
  }
  let l = e.foodLog.filter((e) => to(e.date, t));
  if (l.length) {
    let t = ao(l, (e) => e.calories || 0),
      i = ao(l, (e) => e.protein || 0),
      a = e.healthStats?.proteinGoal || 150;
    (i >= a ? n : r).push(
      i >= a
        ? `Hit your protein target — ${i}g on ${t} calories`
        : `${i}g protein against a ${a}g target`,
    );
  }
  let u = Qa(t, 1),
    d = [],
    f = oo(e.timetable, u);
  if (f.length) {
    d.push(
      `${f.length} ${f.length === 1 ? `class` : `classes`}, first at ${f[0].start} (${f[0].module})`,
    );
  }
  let p = uo(e.assignments, t);
  if (p) {
    let e = no(p.dueDate, u);
    d.push(
      `${p.title} — ${e <= 0 ? `due tomorrow` : `${e} ${e === 1 ? `day` : `days`} left`}${p.weighting ? `, ${p.weighting}% of the module` : ``}`,
    );
  }
  if (e.dailyLimit > 0) {
    d.push(`${ro(e.dailyLimit)} safe to spend`);
  }
  e.events.filter((e) => to(e.date, u)).forEach((e) => d.push(`${e.title} (${e.category})`));
  return {
    wins: n,
    misses: r,
    tomorrow: d,
    focus: p
      ? `Do ${p.title} first tomorrow${p.weighting ? ` — it carries the highest weighting of anything open` : ``}.`
      : f.length
        ? `Nothing outstanding — use the gaps between classes to get ahead.`
        : null,
    date: t,
  };
}
export function go(e, t) {
  let n = e.today,
    r = so(e.transactions, n),
    i = e.dailyLimit - r,
    a = e.remaining - t,
    o = Math.max(1, e.daysToNextIncome),
    s = a / o,
    c = [],
    l = e.nextIncome ? ` before ${io(e).toLowerCase()}` : ``;
  if (a < 0) {
    c.push(`You'd be ${ro(Math.abs(a))} short${l}, ${o} ${o === 1 ? `day` : `days`} away.`);
  } else {
    c.push(`You'd have ${ro(a)} left${l}, ${o} ${o === 1 ? `day` : `days`} away.`);
    if (e.dailyLimit > 0) {
      c.push(`That works out at ${ro(s)} a day instead of ${ro(e.dailyLimit)}.`);
    }
  }
  let u = e.bills.filter((e) => e.dueDate && no(e.dueDate, n) >= 0 && no(e.dueDate, n) <= o);
  if (u.length > 0) {
    c.push(
      `Worth remembering: ${u.map((e) => e.name).join(`, `)} ${u.length === 1 ? `is` : `are`} due before then.`,
    );
  }
  let d,
    f,
    p = null;
  if (a < 0) {
    d = `no`;
    f =
      e.remaining <= 0
        ? `Your budget for this period is already spent.`
        : `This would leave you short before your next payment.`;
    c.push(
      e.remaining <= 0
        ? `Anything you buy now comes out of savings or next period. If it isn't essential, it waits.`
        : `Not a close call — this one needs to wait.`,
    );
  } else if (e.dailyLimit > 0 && s < e.dailyLimit * 0.5) {
    d = `tight`;
    f = `You can, but it would squeeze the rest of the period.`;
    let r = Math.ceil(t / Math.max(1, e.dailyLimit * 0.3));
    p = Qa(n, Math.min(r, o));
    c.push(`Holding off until ${eo(p)} would cover it out of what you'd have underspent by then.`);
  } else {
    if (t > i) {
      d = `tight`;
      f = `It fits the period, but not today's allowance.`;
      c.push(
        `Today's remaining allowance is ${ro(Math.max(0, i))}, so this borrows from the next couple of days.`,
      );
    } else {
      d = `yes`;
      f = `Yes — this fits comfortably.`;
      c.push(
        `It sits inside today's ${ro(e.dailyLimit)} allowance and doesn't change your daily pace.`,
      );
    }
  }
  let m = (e.savingsGoals || []).find((e) => e.target > e.current);
  if (m && d !== `yes`) {
    let e = Math.round((t / (m.target - m.current)) * 100);
    if (e >= 10) {
      c.push(`For scale: that's ${e}% of what's left on your ${m.name} goal.`);
    }
  }
  return {
    verdict: d,
    headline: f,
    lines: c,
    waitUntil: p,
    amount: t,
  };
}
