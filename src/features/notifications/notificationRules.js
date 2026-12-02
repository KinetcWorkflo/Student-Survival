const hn = 864e5;
const gn = (e) => `£${Math.abs(Math.round(e * 100) / 100).toFixed(2)}`;
const _n = (e, t) => `${e} ${t}${e === 1 ? `` : `s`}`;
const vn = (e, t) => e.reduce((e, n) => e + (t ? t(n) : n), 0);
const yn = (e, t) => Math.round((new Date(e) - new Date(t)) / hn);
const bn = (e, t, n) => {
  let r = yn(e, t);
  return r >= 0 && r <= n;
};
export const xn = [
  `All`,
  `Finance`,
  `Academics`,
  `Career`,
  `Health & Wellbeing`,
  `Goals`,
  `Insights`,
  `Account`,
];
const Sn = [`Insights`];
export const Cn = {
  critical: {
    label: `Critical`,
    rank: 3,
    color: `coral`,
    note: `Needs attention now`,
  },
  high: {
    label: `High`,
    rank: 2,
    color: `amber`,
    note: `Worth doing today`,
  },
  medium: {
    label: `Medium`,
    rank: 1,
    color: `cobalt`,
    note: `Useful to know`,
  },
};
const wn = 3;
const Tn = 8;
const En = (e, t) => !e.notifPrefs || e.notifPrefs[t] !== false;
const Dn = (e, t, n) =>
  vn(
    (e.transactions || []).filter((r) => {
      if (r.type !== `expense`) {
        return false;
      }
      let i = -yn(r.date, e.today);
      return i >= n && i < t;
    }),
    (e) => Math.abs(e.amount),
  );
function financeNotifications(e) {
  let t = [],
    { today, remaining, totalBudget, dailyLimit, daysToNextIncome, weeklyLimit, bills = [] } = e;
  if (En(e, `budgetReminders`)) {
    if (remaining <= 0 && daysToNextIncome > 0) {
      t.push({
        id: `fin-spent`,
        category: `Finance`,
        priority: `critical`,
        title: `Your budget for this period is spent`,
        body: `${_n(daysToNextIncome, `day`)} until ${e.incomeName || `your next payment`}, with nothing left in the plan.`,
        why: `Anything from here comes out of savings or next period's money, which is how one tight month turns into two.`,
        action: `Work out what genuinely has to be paid before then, and treat the rest as optional this week.`,
        actionLabel: `Open Budget`,
        tab: `budget`,
        section: `Budget`,
      });
    } else if (weeklyLimit > 0) {
      let n = Dn(e, 7, 0),
        r = Math.round((n / weeklyLimit) * 100);
      if (r >= 85) {
        t.push({
          id: `fin-week`,
          category: `Finance`,
          priority: r >= 100 ? `critical` : `high`,
          title: r >= 100 ? `You're over your weekly budget` : `Weekly budget alert`,
          body:
            r >= 100
              ? `You've spent ${gn(n)} against a ${gn(weeklyLimit)} week — ${gn(n - weeklyLimit)} over.`
              : `You've spent ${r}% of your weekly budget.`,
          why:
            r >= 100
              ? `Every day from here is borrowing from next week, and next week hasn't happened yet.`
              : `You're spending faster than planned and may run out before the week does.`,
          action: `Review your recent spending and see which category moved.`,
          actionLabel: `Open Budget`,
          tab: `budget`,
          section: `Wants`,
        });
      }
    }
    let n = Dn(e, 14, 0),
      i = Dn(e, 28, 14);
    if (i > 0 && n > i * 1.25 && n - i >= 40) {
      t.push({
        id: `fin-trend`,
        category: `Finance`,
        priority: `high`,
        title: `Your spending has stepped up`,
        body: `${gn(n)} in the last fortnight against ${gn(i)} the fortnight before — ${gn(n - i)} more.`,
        why: `A jump this size is usually one category, not everything at once, and it's much easier to fix while you can still see which.`,
        action: `Open the category breakdown and find the one that moved.`,
        actionLabel: `Open Finance`,
        tab: `budget`,
        section: `Overview`,
      });
    }
  }
  if (En(e, `billReminders`)) {
    bills
      .filter((e) => e.dueDate && bn(e.dueDate, today, 3))
      .sort((e, t) => yn(e.dueDate, today) - yn(t.dueDate, today))
      .forEach((e) => {
        let i = yn(e.dueDate, today),
          a = remaining >= 0 && remaining < e.amount;
        t.push({
          id: `fin-bill-${e.id}`,
          category: `Finance`,
          priority: a || i === 0 ? `critical` : `high`,
          title: `${e.name} ${i === 0 ? `is due today` : i === 1 ? `is due tomorrow` : `is due in ${i} days`}`,
          body: `${gn(e.amount)}${e.dueTime ? `, by ${e.dueTime}` : ``}.`,
          why: a
            ? `You have ${gn(remaining)} left in the budget, which doesn't cover it — a missed payment costs more than the payment.`
            : `Bills aren't counted against your budget, so it's worth checking this one is covered separately.`,
          action: a
            ? `Check what you can move, or plan which spending pauses until this clears.`
            : `Make sure the money for this is set aside.`,
          actionLabel: `Open Finance`,
          tab: `budget`,
          section: `Overview`,
        });
      });
  }
  if (e.daysSinceReview >= 30 && En(e, `monthlyReviews`)) {
    t.push({
      id: `fin-review-month`,
      category: `Finance`,
      priority: `high`,
      title: `It's been over a month since you reviewed your money`,
      body: `${_n(e.daysSinceReview, `day`)} without a look at where your budget actually went.`,
      why: `A month is long enough for a subscription you forgot about to have taken four payments.`,
      action: `Spend two minutes on the Overview — it's the highest-value two minutes in the app.`,
      actionLabel: `Open Finance`,
      tab: `budget`,
      section: `Overview`,
    });
  } else {
    if (e.daysSinceReview >= 7 && En(e, `weeklyReviews`)) {
      t.push({
        id: `fin-review-week`,
        category: `Finance`,
        priority: `medium`,
        title: `Weekly money check-in`,
        body: `You haven't checked your budget in ${_n(e.daysSinceReview, `day`)}.`,
        why: `Thirty seconds now is what stops a small overspend becoming the reason next month is tight.`,
        action: `Open the Overview and mark it reviewed.`,
        actionLabel: `Open Finance`,
        tab: `budget`,
        section: `Overview`,
      });
    }
  }
  let l = e.nextIncome;
  if (l && bn(l.nextDate, today, 1) && En(e, `budgetReminders`)) {
    let e = yn(l.nextDate, today);
    t.push({
      id: `fin-income`,
      category: `Finance`,
      priority: `medium`,
      title: `${l.label || `Your next payment`} lands ${e === 0 ? `today` : `tomorrow`}`,
      body: `${gn(l.amount)}${l.nextTime ? ` at ${l.nextTime}` : ``}.`,
      why: `The hour after money arrives is the only time budgeting a term is easy — after that it's already partly spent.`,
      action: `Set what this has to cover before anything else claims it.`,
      actionLabel: `Open Budget`,
      tab: `budget`,
      section: `Budget`,
    });
  }
  return t;
}
function academicNotifications(e) {
  let t = [],
    { today: n, assignments = [], moduleDetails = [], progressOf } = e;
  if (
    (En(e, `assignmentDeadlines`) &&
      assignments.forEach((e) => {
        if (!e.dueDate) {
          return;
        }
        let r = progressOf
          ? progressOf(e)
          : {
              pct: 0,
              status: `Not started`,
            };
        if (r.status === `Submitted`) {
          return;
        }
        let i = yn(e.dueDate, n);
        if (i < 0) {
          t.push({
            id: `aca-late-${e.id}`,
            category: `Academics`,
            priority: `critical`,
            title: `"${e.title}" is overdue`,
            body: `Due ${_n(-i, `day`)} ago and still ${r.pct}% done.`,
            why: `Late penalties usually scale by the day, so the cost of this is still growing.`,
            action: `Submit what you have, or contact the module lead about an extension today.`,
            actionLabel: `Open Academics`,
            tab: `academics`,
            section: `Assignments`,
            focusId: e.id,
          });
          return;
        }
        if (i > 3) {
          return;
        }
        let o = r.pct < 50;
        t.push({
          id: `aca-due-${e.id}`,
          category: `Academics`,
          priority: i <= 1 && o ? `critical` : i <= 1 || o ? `high` : `medium`,
          title: `"${e.title}" due ${i === 0 ? `today` : i === 1 ? `tomorrow` : `in ${i} days`}`,
          body: `${e.module} · ${r.pct}% done${e.dueTime ? ` · deadline ${e.dueTime}` : ``}${e.weighting ? ` · ${e.weighting}% of the module` : ``}.`,
          why: o
            ? `At ${r.pct}% with ${i === 0 ? `no days` : _n(i, `day`)} left, this is the piece of work most likely to go wrong this week.`
            : `You're in decent shape — this is about finishing, not starting.`,
          action: o
            ? `Block out time today and get the next stage done.`
            : `Do a final pass and submit early if you can.`,
          actionLabel: `Open Assignment`,
          tab: `academics`,
          section: `Assignments`,
          focusId: e.id,
        });
      }),
    En(e, `examReminders`))
  ) {
    let e = new Set(
      assignments
        .filter((e) => e.dueDate && (!progressOf || progressOf(e).status !== `Submitted`))
        .map((e) => `${(e.title || ``).toLowerCase().trim()}|${e.dueDate}`),
    );
    moduleDetails.forEach((r) =>
      (r.assessments || []).forEach((i) => {
        if (!i.dueDate || i.score !== null) {
          return;
        }
        let a = yn(i.dueDate, n);
        if (a < 0 || a > 7) {
          return;
        }
        let o = (i.name || ``).toLowerCase().trim();
        if (!(
          e.has(`${o}|${i.dueDate}`) ||
          (o &&
            [...e].some((e) => {
              let [t, n] = e.split(`|`);
              return n === i.dueDate && (t.includes(o) || o.includes(t));
            }))
        )) {
          t.push({
            id: `aca-exam-${r.id}-${i.id}`,
            category: `Academics`,
            priority: a <= 2 ? `critical` : `high`,
            title: `${i.name} ${a === 0 ? `is today` : a === 1 ? `is tomorrow` : `in ${a} days`}`,
            body: `${r.name} · ${i.type || `Assessment`} · worth ${i.weight}% of the module${i.dueTime ? ` · ${i.dueTime}` : ``}.`,
            why:
              i.weight >= 40
                ? `At ${i.weight}% this single assessment moves your module grade more than everything else you'll do this week.`
                : `Knowing what's coming is most of the preparation.`,
            action:
              a <= 2
                ? `Check the format and what you're allowed to take in.`
                : `Put the revision in the Study Planner now, not the night before.`,
            actionLabel: `Open Assessments`,
            tab: `academics`,
            section: `Assessments`,
          });
        }
      }),
    );
  }
  return t;
}
function careerNotifications(e) {
  let t = [],
    { today: n, placements = [], cvChecklist } = e;
  if (En(e, `jobApplicationReminders`)) {
    placements.forEach((e) => {
      if (!e.interviewDate || e.interviewCompleted) {
        return;
      }
      let r = yn(e.interviewDate, n);
      if (r < 0 || r > 5) {
        return;
      }
      let a = cvChecklist ? Object.values(cvChecklist).filter(Boolean).length : null,
        o = cvChecklist ? Object.keys(cvChecklist).length : null;
      t.push({
        id: `car-int-${e.id}`,
        category: `Career`,
        priority: r <= 1 ? `critical` : r <= 3 ? `high` : `medium`,
        title: `${e.company} interview ${r === 0 ? `is today` : r === 1 ? `is tomorrow` : `in ${r} days`}`,
        body: `${e.role || `Interview`}${e.interviewTime ? ` at ${e.interviewTime}` : ``}${o ? ` · CV checklist ${a}/${o}` : ``}.`,
        why:
          r <= 1
            ? `There's no more preparing to do after today, so whatever's left undone is what you'll wish you'd done.`
            : `Interview prep works best spread over a few days rather than crammed into the night before.`,
        action:
          r <= 1
            ? `Read your notes, check the route and the time, and stop there.`
            : `Work through Interview Prep and note your three examples.`,
        actionLabel: `Open Career`,
        tab: `career`,
        section: r <= 1 ? `Interviews` : `Interview Prep`,
      });
    });
  }
  return t;
}
function wellbeingNotifications(e) {
  let t = [],
    { today: n, sleepLog = [], sleepGoal = 7, habits = [], stressToday } = e,
    s = sleepLog.filter((e) => {
      let t = -yn(e.date, n);
      return t >= 0 && t < 7;
    });
  if (s.length >= 3) {
    let e = vn(s, (e) => e.hours) / s.length;
    if (e < sleepGoal - 1.5) {
      t.push({
        id: `well-sleep`,
        category: `Health & Wellbeing`,
        priority: e < sleepGoal - 2.5 ? `critical` : `high`,
        title: `You're running a real sleep debt`,
        body: `${e.toFixed(1)} hours a night across your last ${_n(s.length, `night`)}, against a ${sleepGoal}-hour target.`,
        why: `Short sleep costs you concentration and mood before it costs you anything you'd notice — which is exactly why it's easy to keep doing.`,
        action: `Pick one night this week to go to bed an hour earlier. One is enough to start.`,
        actionLabel: `Open Wellbeing`,
        tab: `health`,
        section: `Sleep`,
      });
    }
  }
  let c = [0, 1, 2].map((e) => sleepLog.find((t) => -yn(t.date, n) === e)).filter(Boolean);
  if (
    (c.length === 3 &&
      c.every((e) => e.hours < 6) &&
      t.push({
        id: `well-sleep-run`,
        category: `Health & Wellbeing`,
        priority: `critical`,
        title: `Three nights under six hours`,
        body: `${c.map((e) => `${e.hours}h`).join(`, `)} — three in a row.`,
        why: `A run like this is where students stop noticing how tired they are, which is the point it starts affecting decisions.`,
        action: `Tonight is the one to protect. Nothing after 11pm is worth it.`,
        actionLabel: `Open Wellbeing`,
        tab: `health`,
        section: `Sleep`,
      }),
    typeof stressToday == `number` &&
      stressToday >= 8 &&
      t.push({
        id: `well-stress`,
        category: `Health & Wellbeing`,
        priority: `high`,
        title: `You logged stress at ` + stressToday + ` out of 10`,
        body: `That's high enough to be worth doing something about rather than pushing through.`,
        why: `Stress at this level narrows what you can think about, which makes everything on your list feel harder than it is.`,
        action: `Take twenty minutes away from all of it, then pick the single most urgent thing and do only that.`,
        actionLabel: `Open Wellbeing`,
        tab: `health`,
        section: `Overview`,
      }),
    En(e, `habitReminders`))
  ) {
    let e = habits.filter(
      (e) =>
        !e.paused && e.type !== `bad` && (e.streak || 0) >= 5 && !(e.history || []).includes(n),
    );
    if (e.length) {
      let n = e.reduce((e, t) => ((t.streak || 0) > (e.streak || 0) ? t : e));
      t.push({
        id: `well-streak`,
        category: `Health & Wellbeing`,
        priority: `medium`,
        title: `${n.streak}-day streak on "${n.name}" not done yet`,
        body:
          e.length > 1
            ? `And ${_n(e.length - 1, `other habit`)} with a streak going.`
            : `Still time today.`,
        why: `The streak isn't the point, but it's the thing that gets you through the days you don't feel like it.`,
        action: `Tick it off before the day gets away from you.`,
        actionLabel: `Open Wellbeing`,
        tab: `health`,
        section: `Habits`,
      });
    }
  }
  return t;
}
function goalNotifications(e) {
  let t = [];
  (e.savingsGoals || []).forEach((e) => {
    if (!e.target) {
      return;
    }
    let n = e.current / e.target;
    if (n >= 1) {
      t.push({
        id: `goal-done-${e.id}`,
        category: `Goals`,
        priority: `high`,
        title: `You've reached your "${e.name}" goal`,
        body: `${gn(e.current)} of ${gn(e.target)}. That's the whole thing.`,
        why: `Saving for something specific and actually getting there is rarer than it sounds — most goals quietly stop being goals.`,
        action: `Spend it on what you saved it for, or set the next one while the habit is still running.`,
        actionLabel: `Open Savings`,
        tab: `budget`,
        section: `Savings`,
      });
    } else {
      if (n >= 0.9) {
        t.push({
          id: `goal-near-${e.id}`,
          category: `Goals`,
          priority: `medium`,
          title: `Almost at your "${e.name}" goal`,
          body: `${gn(e.target - e.current)} to go out of ${gn(e.target)}.`,
          why: `The last stretch of a savings goal is the one people abandon, usually within sight of it.`,
          action: `One more transfer finishes it.`,
          actionLabel: `Open Savings`,
          tab: `budget`,
          section: `Savings`,
        });
      }
    }
  });
  return t;
}
function insightNotifications(e) {
  let t = [];
  if (!e.isPremium) {
    return t;
  }
  if (
    (En(e, `dailyInsights`) &&
      e.weakestArea &&
      t.push({
        id: `ins-area`,
        category: `Insights`,
        priority: `high`,
        title: `${e.weakestArea.name} needs attention`,
        body: e.weakestArea.why,
        why: `Lifestyle Progress reads every area at once, which is how a slow slide in one shows up before you'd have noticed it yourself.`,
        action: e.weakestArea.next,
        actionLabel: `Open Lifestyle Progress`,
        tab: `lifescore`,
      }),
    e.newMilestones && e.newMilestones.length)
  ) {
    let n = e.newMilestones[0];
    t.push({
      id: `ins-mile-${n.key}`,
      category: `Insights`,
      priority: `medium`,
      title: `Milestone earned — ${n.title}`,
      body: n.description,
      why: `Milestones are only awarded for things you actually did, so this one is a record rather than a reward.`,
      action: `See what it took, and what's close behind it.`,
      actionLabel: `Open Milestones`,
      tab: `insights`,
    });
  }
  return t;
}
function housingNotifications(e) {
  let t = [];
  return e.isPremium
    ? ((e.houseOverdue || []).slice(0, 2).forEach((n) => {
        let r = Math.abs(yn(n.dueDate, e.today));
        t.push({
          id: `house-late-${n.id}`,
          category: `Account`,
          priority: r > 7 ? `critical` : `high`,
          title: `"${n.name}" is ${_n(r, `day`)} overdue`,
          body: `${gn(n.amount)} split between the house, fronted by ${n.paidBy}, still not settled.`,
          why:
            n.paidBy === e.houseMe
              ? `You paid for this and nobody has squared up. Shared costs are much easier to ask about at a week than at a month.`
              : `${n.paidBy} is out of pocket for this, and the longer it sits the more awkward the conversation gets.`,
          action: `Open the House Hub and settle it, or mark it done if it's already sorted.`,
          actionLabel: `Open House Hub`,
          tab: `house`,
        });
      }),
      typeof e.houseBalance == `number` &&
        e.houseBalance < -15 &&
        t.push({
          id: `house-owe`,
          category: `Account`,
          priority: `high`,
          title: `You owe the house ${gn(e.houseBalance)}`,
          body: `Across the shared costs currently open.`,
          why: `This is the number that turns into a house meeting if it keeps growing. Settling in small amounts costs nothing and avoids all of that.`,
          action: `Two or three payments usually clears the whole house.`,
          actionLabel: `Open House Hub`,
          tab: `house`,
        }),
      t)
    : t;
}
function emergencyNotifications(e) {
  return !e.isPremium || !e.emergency?.recommend || e.emergencyOn
    ? []
    : [
        {
          id: `emergency`,
          category: `Account`,
          priority: `critical`,
          title: `This week looks like it needs a different plan`,
          body: e.emergency.signals
            .slice(0, 2)
            .map((e) => e.text)
            .join(` `),
          why: `Two separate areas are under strain at the same time. That's the pattern that turns a hard week into a bad month, and it is much easier to interrupt now.`,
          action: `Emergency Mode strips the app back to what has to happen and gives you an order to do it in.`,
          actionLabel: `Open Emergency Mode`,
          tab: `emergency`,
        },
      ];
}
function accountNotifications(e) {
  let t = [];
  if (!e.lastExport && (e.recordCount || 0) >= 20) {
    t.push({
      id: `acc-backup`,
      category: `Account`,
      priority: `high`,
      title: `Your data exists in one place only`,
      body: `Everything you've entered lives in this browser. There's no server copy, so clearing your browser data or losing this device loses all of it.`,
      why: `That's the trade for an app that sends nothing anywhere — but it means the backup is yours to make, and nobody can make it for you.`,
      action: `Download a copy from Settings. It's one tap and a readable file.`,
      actionLabel: `Open Settings`,
      tab: `settings`,
    });
  }
  return t;
}
export function buildNotifications(e) {
  let t = [
      ...financeNotifications(e),
      ...academicNotifications(e),
      ...careerNotifications(e),
      ...wellbeingNotifications(e),
      ...goalNotifications(e),
      ...insightNotifications(e),
      ...housingNotifications(e),
      ...emergencyNotifications(e),
      ...accountNotifications(e),
    ].filter((t) => e.isPremium || !Sn.includes(t.category)),
    n = (e) => Cn[e.priority].rank,
    r = [...t].sort((e, t) => n(t) - n(e)),
    i = r.filter((e) => e.priority !== `medium`),
    a = (i.length >= wn ? i : r).slice(0, Tn),
    o = {
      critical: 0,
      high: 0,
      medium: 0,
    };
  a.forEach((e) => {
    o[e.priority] += 1;
  });
  let s = new Set(a.map((e) => e.category));
  return {
    shown: a,
    all: t,
    counts: o,
    categories: [`All`, ...xn.slice(1).filter((e) => s.has(e))],
  };
}
