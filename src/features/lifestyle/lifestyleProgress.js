const _o = 864e5;
const vo = (e) => String(e).slice(0, 10);
const yo = (e, t) => Math.round((new Date(t) - new Date(vo(e))) / _o);
const bo = (e, t, n, r) => {
  let i = yo(e, t);
  return i >= n && i < r;
};
const xo = (e, t = (e) => e) => e.reduce((e, n) => e + t(n), 0);
const So = (e) => Math.max(0, Math.min(100, e));
const Co = [
  {
    min: 85,
    status: `Excellent`,
    color: `var(--mint)`,
  },
  {
    min: 68,
    status: `Strong`,
    color: `var(--mint)`,
  },
  {
    min: 50,
    status: `Steady`,
    color: `var(--amber)`,
  },
  {
    min: 32,
    status: `Finding its feet`,
    color: `var(--amber)`,
  },
  {
    min: 0,
    status: `Needs attention`,
    color: `var(--coral)`,
  },
];
const wo = (e) => Co.find((t) => e >= t.min);
const To = (e) => (e >= 85 ? 4 : e >= 68 ? 3 : e >= 50 ? 2 : +(e >= 32));
function Eo(e, t) {
  if (e == null || t == null) {
    return null;
  }
  let n = e - t;
  return Math.abs(n) < 0.08 * Math.max(1, t) ? `holding` : n > 0 ? `improving` : `slipping`;
}
function Do(props) {
  let t = props.today,
    n = (n, r) =>
      xo(
        props.transactions.filter((e) => e.amount < 0 && bo(e.date, t, n, r)),
        (e) => Math.abs(e.amount),
      ),
    r = n(0, 14),
    i = n(14, 28),
    a = props.dailyLimit > 0 && props.remaining > 0,
    o = props.totalBudget > 0 ? So((props.remaining / props.totalBudget) * 100 + (a ? 25 : 0)) : 0,
    s = props.savingsGoals || [],
    c = s.length
      ? So((xo(s, (e) => (e.target > 0 ? Math.min(1, e.current / e.target) : 0)) / s.length) * 100)
      : 30;
  return {
    key: `finance`,
    label: `Finance`,
    health: Math.round(o * 0.65 + c * 0.35),
    signals: [
      {
        label: `Budget left`,
        value: `£${Math.round(props.remaining)} of £${Math.round(props.totalBudget)}`,
        ok: props.remaining > 0,
      },
      {
        label: `Days to next payment`,
        value: `${props.daysToNextIncome}`,
        ok: props.remaining > 0,
      },
      {
        label: `Savings goals`,
        value: s.length
          ? `${s.filter((e) => e.current >= e.target).length} of ${s.length} reached`
          : `None set`,
        ok: s.some((e) => e.current >= e.target),
      },
    ],
    why:
      props.remaining <= 0
        ? `Your budget for this period is spent, with ${props.daysToNextIncome} days still to go. That's the whole picture — everything else here is secondary until it's fixed.`
        : a
          ? `You have £${Math.round(props.remaining)} left across ${props.daysToNextIncome} days, which is £${(props.remaining / Math.max(1, props.daysToNextIncome)).toFixed(2)} a day. You're spending at a pace that lasts.`
          : `£${Math.round(props.remaining)} left with ${props.daysToNextIncome} days to go — tighter than it should be at this point in the cycle.`,
    next:
      props.remaining <= 0
        ? `Work out what has to be paid before your next payment, and treat everything else as optional this week.`
        : r > i * 1.15 && i > 0
          ? `You've spent £${Math.round(r - i)} more in the last fortnight than the one before. Find the category that moved and cap it.`
          : s.length
            ? `Keep the pace. Your budget is behaving.`
            : `Set one savings goal. Without a target, whatever is left over quietly gets spent.`,
    direction: i > 0 ? Eo(i, r) : null,
    tab: `budget`,
  };
}
function Oo(props) {
  let t = props.today,
    n = props.assignments.filter((e) => e.stages?.Submission).length,
    r = props.assignments.filter((e) => !e.stages?.Submission),
    i = r.filter((e) => yo(e.dueDate, t) > 0).length,
    a = r.filter((e) => {
      let n = -yo(e.dueDate, t);
      return n >= 0 && n <= 7;
    }),
    o = props.assignments.length ? (n / props.assignments.length) * 100 : 50,
    s = props.classification?.weightedAvg || 0,
    c = props.classification?.gradedCount ? So((s / 70) * 100) : 50,
    l = props.studyWeeks || 0,
    u = So((l / 8) * 100);
  return {
    key: `academics`,
    label: `Academics`,
    health: Math.round(Math.max(0, o * 0.3 + c * 0.45 + u * 0.25 - i * 15)),
    signals: [
      {
        label: `Submitted`,
        value: `${n} of ${props.assignments.length}`,
        ok: i === 0,
      },
      {
        label: `Weighted average`,
        value: props.classification?.gradedCount ? `${s.toFixed(0)}%` : `Not graded yet`,
        ok: s >= 60,
      },
      {
        label: `Consistent study weeks`,
        value: `${l}`,
        ok: l >= 4,
      },
    ],
    why:
      i > 0
        ? `${i} ${i === 1 ? `assignment is` : `assignments are`} past their deadline. Nothing else in this area matters until that's dealt with.`
        : props.classification?.gradedCount
          ? `Your weighted average is ${s.toFixed(0)}% — a ${s >= 70 ? `First` : s >= 60 ? `2:1` : s >= 50 ? `2:2` : `Third`} at this point — across ${props.classification.gradedCount} graded modules, with ${n} of ${props.assignments.length} assignments in.`
          : `${n} of ${props.assignments.length} assignments submitted. No marks recorded yet, so there's nothing to judge the grade side on.`,
    next:
      i > 0
        ? `Deal with the overdue work first, even partially. A late submission beats a missing one.`
        : a.length
          ? `${a[0].title} is next, ${Math.max(0, -yo(a[0].dueDate, t))} days out${a[0].weighting ? ` at ${a[0].weighting}% of the module` : ``}. Start it before it becomes urgent.`
          : l < 4
            ? `Set yourself three study tasks a week in the planner. Consistency is what moves the average, not intensity.`
            : `You're ahead of your deadlines. Use it to push a module above its target rather than coasting.`,
    direction: null,
    tab: `academics`,
  };
}
function ko(e) {
  let t = e.cvChecklist.filter((e) => e.done).length,
    n = e.cvChecklist.length ? (t / e.cvChecklist.length) * 100 : 0,
    r = e.placements.length,
    i = e.experienceItems.length,
    a = Math.round((e.readiness || 0) * 0.55 + n * 0.25 + So(r * 25) * 0.1 + So(i * 25) * 0.1),
    o = [
      {
        label: `Career readiness`,
        value: `${e.readiness || 0}%`,
        ok: (e.readiness || 0) >= 70,
      },
      {
        label: `CV`,
        value: `${t} of ${e.cvChecklist.length} sections`,
        ok: t === e.cvChecklist.length,
      },
      {
        label: `Interviews logged`,
        value: `${r}`,
        ok: r > 0,
      },
    ],
    s = parseInt(String(e.profile?.year), 10) || 1;
  return {
    key: `career`,
    label: `Career`,
    health: a,
    signals: o,
    why:
      (e.readiness || 0) >= 70
        ? `Readiness is ${e.readiness}% with your CV ${t === e.cvChecklist.length ? `finished` : `${t}/${e.cvChecklist.length} done`} and ${i} ${i === 1 ? `piece` : `pieces`} of experience written up. You'd survive an application round starting tomorrow.`
        : `Readiness is ${e.readiness || 0}%. In ${e.profile?.year || `your year`}, that's ${s >= 2 ? `behind where it needs to be — applications open earlier than most students expect` : `normal, but the gap closes fastest if you start now`}.`,
    next:
      t < e.cvChecklist.length
        ? `Finish your CV — ${e.cvChecklist.length - t} ${e.cvChecklist.length - t === 1 ? `section` : `sections`} left. It gates everything else.`
        : i < 3
          ? `Write up one more piece of experience with the skills it gave you. Three is the point where interview answers stop being a stretch.`
          : r === 0
            ? `You're prepared but untested. Log your first interview, even a practice one.`
            : `Keep skills moving from Developing to Completed — that's what readiness is short of.`,
    direction: null,
    tab: `career`,
  };
}
function Ao(props) {
  let t = props.today,
    n = props.workoutLog.filter((e) => bo(e.date, t, 0, 14)).length,
    r = props.workoutLog.filter((e) => bo(e.date, t, 14, 28)).length,
    i = (() => {
      let n = props.sleepLog.filter((e) => bo(e.date, t, 0, 7));
      return n.length ? xo(n, (e) => e.hours) / n.length : null;
    })(),
    a = (() => {
      let n = props.sleepLog.filter((e) => bo(e.date, t, 7, 14));
      return n.length ? xo(n, (e) => e.hours) / n.length : null;
    })(),
    o = new Set(props.foodLog.filter((e) => bo(e.date, t, 0, 14)).map((e) => vo(e.date))).size,
    s = So((n / 6) * 100),
    c = i == null ? 50 : So((i / (props.sleepGoal || 8)) * 100),
    l = So((o / 10) * 100);
  return {
    key: `health`,
    label: `Health`,
    health: Math.round(s * 0.35 + c * 0.4 + l * 0.25),
    signals: [
      {
        label: `Sessions (14 days)`,
        value: `${n}`,
        ok: n >= 6,
      },
      {
        label: `Sleep average`,
        value: i == null ? `Not logged` : `${i.toFixed(1)}h`,
        ok: i != null && i >= (props.sleepGoal || 8) - 0.5,
      },
      {
        label: `Days food logged`,
        value: `${o} of 14`,
        ok: o >= 10,
      },
    ],
    why:
      i != null && i < (props.sleepGoal || 8) - 1.5
        ? `You're averaging ${i.toFixed(1)} hours a night against a ${props.sleepGoal || 8}-hour target. Everything else — focus, appetite, motivation to train — sits downstream of that.`
        : `${n} ${n === 1 ? `session` : `sessions`} in the last fortnight${i == null ? `` : `, sleeping ${i.toFixed(1)} hours a night`}, with food logged on ${o} of the last 14 days.`,
    next:
      i != null && i < (props.sleepGoal || 8) - 1
        ? `Bring bedtime forward by 30 minutes. Getting to ${(i + 0.5).toFixed(1)} hours is a change you'd actually keep.`
        : n < 6
          ? `Three sessions a week is the line where fitness holds. You're at ${(n / 2).toFixed(1)}.`
          : o < 10
            ? `Log food on the days you'd rather not. Those are the ones the averages are missing.`
            : `Nothing needs fixing here. Hold it through the next deadline week — that's when it usually slips.`,
    direction: Eo(n, r) || Eo(i, a),
    tab: `health`,
  };
}
function jo(e, t) {
  let n = e.today,
    r = e.events.filter((e) => Math.abs(yo(e.date, n)) <= 21).length,
    i = e.journalEntries.filter((e) => bo(e.date, n, 0, 21)).length,
    a = Math.max(...t.map((e) => e.health)) - Math.min(...t.map((e) => e.health)),
    o = So(100 - a),
    s = Math.round(o * 0.5 + So(r * 33) * 0.25 + So(i * 33) * 0.25),
    c = [...t].sort((e, t) => e.health - t.health)[0];
  return {
    key: `lifestyle`,
    label: `Lifestyle`,
    health: s,
    signals: [
      {
        label: `Balance across areas`,
        value: `${Math.round(a)} point spread`,
        ok: a <= 30,
      },
      {
        label: `Things in the diary`,
        value: `${r} in 3 weeks`,
        ok: r >= 1,
      },
      {
        label: `Journal entries`,
        value: `${i} in 3 weeks`,
        ok: i >= 1,
      },
    ],
    why:
      a > 40
        ? `Four areas are holding and ${c.label.toLowerCase()} isn't — a ${Math.round(a)}-point spread. That gap is what burnout usually looks like before it arrives.`
        : r === 0
          ? `Nothing in your diary for the next three weeks. Term has a way of becoming only work if nothing else is booked.`
          : `Your five areas are within ${Math.round(a)} points of each other, with ${r} ${r === 1 ? `thing` : `things`} in the diary. Nothing is being carried at the expense of anything else.`,
    next:
      a > 40
        ? `Put a week into ${c.label.toLowerCase()} rather than pushing your strongest area further.`
        : r === 0
          ? `Put one thing in the diary that isn't work. It protects the other four areas more than it looks like it should.`
          : i === 0
            ? `Write one journal entry. Noticing a bad week early is what stops it becoming a bad term.`
            : `This is the balance to protect. It's the first thing that goes in exam season.`,
    direction: null,
    tab: `health`,
  };
}
const Mo = {
  academics: `academics`,
  career: `career`,
  money: `finance`,
  health: `health`,
};
export function computeLifestyleProgress(e) {
  let t = [Do(e), Oo(e), ko(e), Ao(e)],
    n = new Set((e.phase?.quiet || []).map((e) => Mo[e] || e)),
    r = [...t, jo(e, t)].map((e) => {
      let t = wo(e.health);
      return {
        ...e,
        status: t.status,
        color: t.color,
        strength: To(e.health),
        offSeason: n.has(e.key),
      };
    }),
    i = r.filter((e) => !e.offSeason),
    a = i.length ? i : r,
    o = [...a].sort((e, t) => e.health - t.health)[0],
    s = [...a].sort((e, t) => t.health - e.health)[0],
    c = a.filter((e) => e.health < 50),
    l = r.filter((e) => e.offSeason),
    u =
      c.length === 0
        ? `Nothing needs rescuing. ${s.label} is your strongest area right now.`
        : c.length === 1
          ? `${a.length - 1} areas are holding. ${c[0].label} is the one to put a week into.`
          : `${c.length} areas need attention — start with ${o.label.toLowerCase()}, because the others get easier once it's steady.`;
  return {
    areas: r,
    headline:
      l.length && e.phase
        ? `${u} ${l.map((e) => e.label).join(` and `)} ${l.length === 1 ? `is` : `are`} out of season during ${e.phase.label.toLowerCase()}, so ${l.length === 1 ? `it isn't` : `they aren't`} being judged.`
        : u,
    weakest: o,
    offSeason: l.map((e) => e.key),
    phase: e.phase || null,
  };
}
