const Rn = 864e5;
const zn = (e) => `£${Math.abs(Math.round(e * 100) / 100).toFixed(2)}`;
const Bn = (e, t = (e) => e) => e.reduce((e, n) => e + t(n), 0);
const Vn = (e, t) => Math.round((new Date(e) - new Date(t)) / Rn);
export const Hn = [`Academic`, `Money`, `Career`, `Life`, `Personal`];
function Un(props) {
  return props < 0
    ? {
        key: `overdue`,
        label: `Overdue`,
        color: `coral`,
        weight: 5,
      }
    : props === 0
      ? {
          key: `today`,
          label: `Due today`,
          color: `coral`,
          weight: 4,
        }
      : props <= 1
        ? {
            key: `tomorrow`,
            label: `24 hours`,
            color: `coral`,
            weight: 3,
          }
        : props <= 3
          ? {
              key: `soon`,
              label: `${props} days`,
              color: `amber`,
              weight: 2,
            }
          : props <= 7
            ? {
                key: `week`,
                label: `${props} days`,
                color: `amber`,
                weight: 1,
              }
            : {
                key: `later`,
                label: `${props} days`,
                color: `cobalt`,
                weight: 0,
              };
}
export function Wn(props) {
  let t = props.today,
    n = [],
    r = (e) => {
      if (e.days >= -14) {
        n.push({
          ...e,
          urgency: Un(e.days),
        });
      }
    };
  (props.assignments || []).forEach((n) => {
    if (!(!n.dueDate || props.progressOf?.(n).status === `Submitted`)) {
      r({
        id: `a${n.id}`,
        kind: `Academic`,
        label: n.title,
        sub: n.module,
        date: n.dueDate,
        time: n.dueTime,
        days: Vn(n.dueDate, t),
        tab: `academics`,
        section: `Assignments`,
        focusId: n.id,
      });
    }
  });
  (props.moduleDetails || []).forEach((e) =>
    (e.assessments || []).forEach((n) => {
      if (!(!n.dueDate || n.score !== null)) {
        r({
          id: `x${e.id}-${n.id}`,
          kind: `Academic`,
          label: n.name,
          sub: `${e.name} · ${n.weight}%`,
          date: n.dueDate,
          time: n.dueTime,
          days: Vn(n.dueDate, t),
          tab: `academics`,
          section: `Assessments`,
        });
      }
    }),
  );
  (props.bills || []).forEach((e) => {
    if (!e.dueDate) {
      return;
    }
    let n = e.name.toLowerCase().includes(`rent`);
    r({
      id: `b${e.id}`,
      kind: `Money`,
      label: e.name,
      sub: zn(e.amount),
      date: e.dueDate,
      time: e.dueTime,
      days: Vn(e.dueDate, t),
      tab: `budget`,
      section: `Overview`,
      pinned: n,
    });
  });
  (props.incomeSources || []).forEach((e) => {
    if (e.nextDate) {
      r({
        id: `i${e.id}`,
        kind: `Money`,
        label: e.label || e.type,
        sub: `${zn(e.amount)} in`,
        date: e.nextDate,
        time: e.nextTime,
        days: Vn(e.nextDate, t),
        tab: `budget`,
        section: `Budget`,
        inbound: true,
      });
    }
  });
  (props.studentFinancePayments || []).forEach((e) => {
    if (!(!e.date || e.status === `Received`)) {
      r({
        id: `sf${e.id}`,
        kind: `Money`,
        label: `Student finance`,
        sub: `${zn(e.amount)} expected`,
        date: e.date,
        time: e.time,
        days: Vn(e.date, t),
        tab: `budget`,
        section: `Student Finance`,
        inbound: true,
      });
    }
  });
  (props.placements || []).forEach((e) => {
    if (!(!e.interviewDate || e.interviewCompleted)) {
      r({
        id: `p${e.id}`,
        kind: `Career`,
        label: `${e.company} interview`,
        sub: e.role,
        date: e.interviewDate,
        time: e.interviewTime,
        days: Vn(e.interviewDate, t),
        tab: `career`,
        section: `Interviews`,
      });
    }
  });
  (props.events || []).forEach((e) => {
    r({
      id: `e${e.id}`,
      kind: `Life`,
      label: e.title,
      sub: e.category,
      date: e.date,
      time: e.time,
      days: Vn(e.date, t),
      tab: `events`,
    });
  });
  (props.groceryLists || []).forEach((e) => {
    if (!(!e.date || e.done || e.archived)) {
      r({
        id: `g${e.id}`,
        kind: `Life`,
        label: e.name,
        sub: `Grocery shop`,
        date: e.date,
        time: e.time,
        days: Vn(e.date, t),
        tab: `grocery`,
      });
    }
  });
  (props.customCountdowns || []).forEach((e) => {
    if (e.date) {
      r({
        id: `c${e.id}`,
        kind: e.kind || `Personal`,
        label: e.label,
        sub: e.note,
        date: e.date,
        time: e.time,
        days: Vn(e.date, t),
        custom: true,
        tab: `countdowns`,
      });
    }
  });
  return n.sort((e, t) => e.days - t.days);
}
function Gn(e, t) {
  let n = e.weighting || 10,
    r = n >= 40 ? 20 : n >= 25 ? 14 : n >= 15 ? 9 : 5,
    i = (t?.(e).pct || 0) / 100;
  return Math.max(0.5, Math.round(r * (1 - i) * 10) / 10);
}
export const Kn = {
  Critical: {
    color: `coral`,
    note: `Start today`,
  },
  High: {
    color: `amber`,
    note: `This week`,
  },
  Medium: {
    color: `cobalt`,
    note: `Keep moving`,
  },
  Low: {
    color: `ink-faint`,
    note: `Not yet`,
  },
};
export function qn(e) {
  let t = e.today,
    n = (e.assignments || [])
      .filter((t) => t.dueDate && e.progressOf?.(t).status !== `Submitted`)
      .map((n) => {
        let r = Vn(n.dueDate, t),
          i = e.progressOf(n),
          a = Gn(n, e.progressOf),
          o = Math.max(0, r) * 3,
          s = o > 0 ? a / o : 99,
          c = [],
          l = 0;
        if (r < 0) {
          l += 100;
          c.push(`${Math.abs(r)} days overdue`);
        } else {
          if (r === 0) {
            l += 80;
            c.push(`due today`);
          } else {
            if (r <= 2) {
              l += 60;
              c.push(`due in ${r} days`);
            } else {
              if (r <= 7) {
                l += 35;
                c.push(`due in ${r} days`);
              } else {
                l += Math.max(0, 20 - r);
              }
            }
          }
        }
        if (s >= 1) {
          l += 30;
          c.push(`about ${a}h of work left with only ~${Math.round(o)}h of runway`);
        } else {
          if (s >= 0.6) {
            l += 15;
            c.push(`${a}h left — tighter than it looks`);
          }
        }
        if (n.weighting >= 30) {
          l += 15;
          c.push(`worth ${n.weighting}% of the module`);
        } else {
          if (n.weighting >= 15) {
            l += 7;
          }
        }
        if (i.pct === 0 && r <= 10) {
          l += 12;
          c.push(`not started`);
        }
        if (n.priority === `High`) {
          l += 8;
          c.push(`you marked it high priority`);
        }
        let u = l >= 90 ? `Critical` : l >= 55 ? `High` : l >= 25 ? `Medium` : `Low`;
        return {
          ...n,
          days: r,
          pct: i.pct,
          status: i.status,
          hours: a,
          score: l,
          priority: u,
          reasons: c,
          nextStage: e.nextStageFor?.(n),
        };
      })
      .sort((e, t) => t.score - e.score),
    r = Bn(n, (e) => e.hours),
    i = Bn(
      n.filter((e) => e.days <= 7),
      (e) => e.hours,
    ),
    a = i > 21;
  return {
    tasks: n,
    totalHours: Math.round(r * 10) / 10,
    weekHours: Math.round(i * 10) / 10,
    capacity: 21,
    overloaded: a,
    behind: n.filter((e) => e.priority === `Critical`).length,
    plan: Jn(n, t),
  };
}
function Jn(e, t) {
  let n = [],
    r = e
      .filter((e) => e.days <= 14)
      .map((e) => ({
        ...e,
        left: e.hours,
      }));
  for (let e = 0; e < 7; e++) {
    let i = new Date(new Date(t).getTime() + e * Rn).toISOString().slice(0, 10),
      a = 3,
      o = [];
    for (let t of r) {
      if (a <= 0.25) {
        break;
      }
      if (t.left <= 0 || (t.days >= 0 && e > t.days)) {
        continue;
      }
      let n = Math.min(a, t.left, t.days >= 0 && t.days - e <= 1 ? t.left : 2);
      if (!(n <= 0)) {
        o.push({
          id: t.id,
          title: t.title,
          hours: Math.round(n * 10) / 10,
          stage: t.nextStage,
          priority: t.priority,
        });
        t.left = Math.round((t.left - n) * 10) / 10;
        a -= n;
      }
    }
    n.push({
      date: i,
      slots: o,
      hours: Math.round((3 - a) * 10) / 10,
    });
  }
  return {
    days: n,
    unplaced: r.filter((e) => e.left > 0 && e.days <= 7),
  };
}
export function Yn(props) {
  let t = props.today,
    n = [],
    r = (e) => n.push(e);
  if (props.remaining <= 0 && props.daysToNextIncome > 0) {
    r({
      id: `money-spent`,
      area: `Money`,
      weight: 95,
      verb: `Work out what has to be paid`,
      why: `Your budget is spent with ${props.daysToNextIncome} days to go.`,
      tab: `budget`,
      section: `Budget`,
    });
  } else {
    if (props.weeklyLeft < 0) {
      r({
        id: `money-week`,
        area: `Money`,
        weight: 70,
        verb: `Review this week's spending`,
        why: `You're ${zn(props.weeklyLeft)} over your weekly budget.`,
        tab: `budget`,
        section: `Wants`,
      });
    }
  }
  (props.bills || []).forEach((e) => {
    let n = Vn(e.dueDate, t);
    if (!(n < 0 || n > 2)) {
      r({
        id: `bill-${e.id}`,
        area: `Money`,
        weight: 78 - n * 5,
        verb: `Cover ${e.name}`,
        why: `${zn(e.amount)} due ${n === 0 ? `today` : n === 1 ? `tomorrow` : `in ${n} days`}.`,
        tab: `budget`,
        section: `Overview`,
      });
    }
  });
  if (props.daysSinceReview >= 7) {
    r({
      id: `money-review`,
      area: `Money`,
      weight: 30,
      verb: `Check your budget`,
      why: `${props.daysSinceReview} days since you last looked.`,
      tab: `budget`,
      section: `Overview`,
    });
  }
  (props.ranked?.tasks || []).slice(0, 2).forEach((e, t) => {
    if (e.priority !== `Low`) {
      r({
        id: `task-${e.id}`,
        area: `Academics`,
        weight: 92 - t * 8 - (e.priority === `Critical` ? 0 : 15),
        verb: e.pct === 0 ? `Start "${e.title}"` : `Work on "${e.title}"`,
        why: e.reasons.slice(0, 2).join(`, `) + `.`,
        tab: `academics`,
        section: `Assignments`,
        focusId: e.id,
      });
    }
  });
  (props.placements || []).forEach((e) => {
    if (!e.interviewDate || e.interviewCompleted) {
      return;
    }
    let n = Vn(e.interviewDate, t);
    if (!(n < 0 || n > 3)) {
      r({
        id: `int-${e.id}`,
        area: `Career`,
        weight: 85 - n * 6,
        verb: n <= 1 ? `Final prep for ${e.company}` : `Prepare for ${e.company}`,
        why: `Interview ${n === 0 ? `today` : n === 1 ? `tomorrow` : `in ${n} days`}.`,
        tab: `career`,
        section: n <= 1 ? `Interviews` : `Interview Prep`,
      });
    }
  });
  let i = Object.entries(props.pantry || {})
    .filter(([, e]) => e === `Out`)
    .map(([e]) => e);
  if (i.length >= 3) {
    r({
      id: `shop`,
      area: `Food`,
      weight: 55,
      verb: `Do a food shop`,
      why: `You're out of ${i.length} staples including ${i[0].toLowerCase()}.`,
      tab: `grocery`,
    });
  }
  let a = (props.groceryLists || []).find(
    (e) => !e.done && !e.archived && e.date && Vn(e.date, t) === 0,
  );
  if (a) {
    r({
      id: `shop-today`,
      area: `Food`,
      weight: 60,
      verb: `Buy groceries today`,
      why: `"${a.name}" is planned for today.`,
      tab: `grocery`,
    });
  }
  let o = (props.sleepLog || []).filter((e) => {
      let n = -Vn(e.date, t);
      return n >= 0 && n < 7;
    }),
    s = o.length ? Bn(o, (e) => e.hours) / o.length : null;
  if (s != null && s < (props.sleepGoal || 7) - 1.5) {
    r({
      id: `sleep`,
      area: `Wellbeing`,
      weight: 65,
      verb: `Get to bed earlier tonight`,
      why: `You're averaging ${s.toFixed(1)}h against a ${props.sleepGoal || 7}h target.`,
      tab: `health`,
      section: `Sleep`,
    });
  }
  let c = (props.habits || []).filter(
    (e) => !e.paused && e.type !== `bad` && !(e.history || []).includes(t),
  );
  if (c.length) {
    let e = Math.max(0, ...c.map((e) => e.streak || 0));
    r({
      id: `habits`,
      area: `Wellbeing`,
      weight: e >= 5 ? 50 : 28,
      verb: c.length === 1 ? `Do "${c[0].name}"` : `Tick off ${c.length} habits`,
      why: e >= 5 ? `A ${e}-day streak is riding on it.` : `Still open today.`,
      tab: `health`,
      section: `Habits`,
    });
  }
  if (
    (props.workoutLog || []).filter((e) => {
      let n = -Vn(e.date, t);
      return n >= 0 && n < 7;
    }).length === 0 &&
    (props.workoutLog || []).length > 3
  ) {
    r({
      id: `train`,
      area: `Wellbeing`,
      weight: 32,
      verb: `Train today`,
      why: `Nothing logged this week, and you normally do.`,
      tab: `health`,
      section: `Exercise`,
    });
  }
  let l = (t) => props.phase?.weights?.[t] ?? 1;
  return n
    .map((e) => ({
      ...e,
      weight: e.weight * l(e.area),
      phaseWeighted: l(e.area) !== 1,
    }))
    .sort((e, t) => t.weight - e.weight)
    .slice(0, 6);
}
export function Xn(props) {
  let t = props.today,
    n = [],
    r = props.daysToNextIncome > 0 ? props.remaining / props.daysToNextIncome : props.remaining;
  if (props.remaining <= 0 && props.daysToNextIncome > 2) {
    n.push({
      key: `money`,
      severity: 3,
      text: `Budget spent with ${props.daysToNextIncome} days until your next payment.`,
    });
  } else {
    if (props.daysToNextIncome > 3 && r > 0 && r < 4) {
      n.push({
        key: `money`,
        severity: 2,
        text: `${zn(props.remaining)} left across ${props.daysToNextIncome} days — under £4 a day.`,
      });
    }
  }
  let i = props.ranked || {
    tasks: [],
    weekHours: 0,
    capacity: 21,
    behind: 0,
  };
  if (i.behind >= 2) {
    n.push({
      key: `deadlines`,
      severity: 3,
      text: `${i.behind} pieces of work are critical at once.`,
    });
  } else {
    if (i.weekHours > i.capacity) {
      n.push({
        key: `deadlines`,
        severity: 2,
        text: `${i.weekHours}h of work due this week against about ${i.capacity}h of realistic time.`,
      });
    }
  }
  let a = (props.sleepLog || []).filter((e) => {
    let n = -Vn(e.date, t);
    return n >= 0 && n < 7;
  });
  if (a.length >= 3) {
    let t = Bn(a, (e) => e.hours) / a.length;
    if (t < (props.sleepGoal || 7) - 2) {
      n.push({
        key: `sleep`,
        severity: 3,
        text: `Averaging ${t.toFixed(1)} hours a night.`,
      });
    } else {
      if (t < (props.sleepGoal || 7) - 1.2) {
        n.push({
          key: `sleep`,
          severity: 1,
          text: `Sleep is running ${((props.sleepGoal || 7) - t).toFixed(1)}h under target.`,
        });
      }
    }
  }
  let o = (props.habits || []).filter((e) => !e.paused && e.type !== `bad`);
  if (o.length) {
    let e = o.filter((e) =>
      (e.history || []).some((e) => {
        let n = -Vn(e, t);
        return n >= 0 && n < 7;
      }),
    ).length;
    if (e === 0) {
      n.push({
        key: `habits`,
        severity: 2,
        text: `No habits kept in the last week.`,
      });
    } else {
      if (e / o.length < 0.34) {
        n.push({
          key: `habits`,
          severity: 1,
          text: `Only ${e} of ${o.length} habits kept this week.`,
        });
      }
    }
  }
  if (typeof props.stressToday == `number` && props.stressToday >= 8) {
    n.push({
      key: `wellbeing`,
      severity: 2,
      text: `You logged stress at ${props.stressToday} out of 10.`,
    });
  }
  let s = Bn(n, (e) => e.severity),
    c = new Set(n.map((e) => e.key)).size;
  return {
    signals: n,
    score: s,
    areas: c,
    recommend: (c >= 2 && s >= 4) || s >= 6,
  };
}
export function Zn(e, t) {
  let n = (e) => t.signals.some((t) => t.key === e),
    r = [];
  if (n(`money`)) {
    let t = Math.max(1, e.daysToNextIncome),
      n = Math.max(0, e.remaining) / t;
    r.push({
      key: `budget`,
      area: `Money`,
      title: `An emergency daily limit`,
      body: `${zn(Math.max(0, e.remaining))} across ${t} days is ${zn(n)} a day. Anything above that comes out of next month.`,
      action: `Open Budget`,
      tab: `budget`,
      section: `Budget`,
    });
    r.push({
      key: `food`,
      area: `Money`,
      title: `Eat from the cheap list`,
      body: `The Cheap week template feeds you for about £18 on rice, lentils, eggs and frozen veg. One tap builds the list.`,
      action: `Open Grocery Kit`,
      tab: `grocery`,
    });
    r.push({
      key: `goals`,
      area: `Money`,
      title: `Pause savings until payday`,
      body: `Savings goals are the one thing safe to stop. Nothing breaks, and you can restart the moment money lands.`,
      action: `Open Savings`,
      tab: `budget`,
      section: `Savings`,
    });
  }
  if (n(`deadlines`)) {
    let t = (e.ranked?.tasks || []).slice(0, 3);
    r.push({
      key: `triage`,
      area: `Academics`,
      title: `Do these three, in this order`,
      body: t.length
        ? t.map((e, t) => `${t + 1}. ${e.title} — ${e.reasons[0]}`).join(`
`)
        : `Nothing outstanding.`,
      action: `Open the planner`,
      tab: `academics`,
      section: `Assignments`,
    });
    r.push({
      key: `drop`,
      area: `Academics`,
      title: `Let the small ones slip, deliberately`,
      body: `Anything under 10% of a module is worth fewer marks than the hours it would cost you this week. Choose what slips rather than finding out.`,
      action: `Open Assignments`,
      tab: `academics`,
      section: `Assignments`,
    });
  }
  if (n(`sleep`)) {
    r.push({
      key: `sleep`,
      area: `Wellbeing`,
      title: `One protected night`,
      body: `Not a routine — one night, before midnight, this week. Every other repair gets easier after it.`,
      action: `Open Sleep`,
      tab: `health`,
      section: `Sleep`,
    });
  }
  if (n(`habits`) || n(`wellbeing`)) {
    r.push({
      key: `habits`,
      area: `Wellbeing`,
      title: `Keep one habit, drop the rest`,
      body: `Pick the single habit that makes the others easier and hold only that until this passes. Three-quarters kept is failure; one kept is a foothold.`,
      action: `Open Habits`,
      tab: `health`,
      section: `Habits`,
    });
  }
  r.push({
    key: `next`,
    area: `Money`,
    title: `Count down to the money landing`,
    body: e.nextIncome
      ? `${e.nextIncome.label || `Your next payment`} — ${zn(e.nextIncome.amount)} in ${e.daysToNextIncome} days. That is the date this ends.`
      : `No income date recorded. Adding it turns this from open-ended into a countdown.`,
    action: `Open Finance`,
    tab: `budget`,
    section: `Budget`,
  });
  return r;
}
