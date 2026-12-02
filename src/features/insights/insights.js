import { yi } from "../grocery/groceryKit.js";
import { daysUntil } from "../../lib/dates.js";
import { formatMoney } from "../../lib/format.js";
import { todayISO } from "../../lib/dataMode.js";
export const $i = (e = 5) =>
  yi
    .filter((e) => e.protein > 10 && e.price > 0)
    .map((e) => ({
      ...e,
      perPound: e.protein / e.price,
    }))
    .sort((e, t) => t.perPound - e.perPound)
    .slice(0, e);
const ea = todayISO();
const ta = (e) => Math.round((new Date(ea) - new Date(e)) / 864e5);
const na = (e, t, n) => {
  let r = ta(e);
  return r >= t && r < n;
};
const ra = (e, t) => (t > 0 ? Math.round(((e - t) / t) * 100) : 0);
const ia = (e) => Math.round(e);
export const aa = {
  Daily: {
    days: 1,
    now: `today`,
    prev: `yesterday`,
    window: `the last 24 hours`,
    min: 10,
  },
  Weekly: {
    days: 7,
    now: `this week`,
    prev: `last week`,
    window: `the last 7 days`,
    min: 20,
  },
  Monthly: {
    days: 30,
    now: `this month`,
    prev: `last month`,
    window: `the last 30 days`,
    min: 30,
  },
};
export const oa = [
  `Finance`,
  `Academics`,
  `Career`,
  `Nutrition`,
  `Fitness`,
  `Habits`,
  `Productivity`,
  `Goals`,
  `Wellbeing`,
];
const sa = (e) => (Array.isArray(e?.history) ? e.history : []);
const ca = (e) => (Array.isArray(e?.misses) ? e.misses : []);
const la = (e) => new Date(new Date(ea).getTime() - e * 864e5).toISOString().slice(0, 10);
const ua = (e, t, n = 0) => {
  let r = new Set(sa(e)),
    i = 0;
  for (let e = n; e < n + t; e++) {
    if (r.has(la(e))) {
      i++;
    }
  }
  return Math.round((i / t) * 100);
};
const da = (e) => {
  let t = new Set(sa(e)),
    n = new Set(ca(e));
  if (n.has(ea)) {
    return 0;
  }
  let r = +!t.has(ea),
    i = 0;
  for (; t.has(la(r)) && !n.has(la(r));) {
    i++;
    r++;
  }
  return i;
};
const fa = (e) =>
  e.reduce(
    (e, t) => ({
      calories: e.calories + (t.calories || 0),
      protein: e.protein + (t.protein || 0),
      carbs: e.carbs + (t.carbs || 0),
      fats: e.fats + (t.fats || 0),
    }),
    {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
    },
  );
const V = (e, t, n, r, i) => ({
  category: e,
  status: t,
  title: n,
  explanation: r,
  action: i,
});
function financeInsights(
  {
    transactions,
    bills,
    savingsGoals,
    allocation,
    totalBudget,
    nextIncome,
    daysToNextIncome,
    dailyLimit,
  },
  c,
) {
  let l = [],
    { days, now, prev } = c,
    p = (t, n, r = null) =>
      transactions
        .filter((e) => e.type === `expense` && (!r || e.category === r) && na(e.date, t, n))
        .reduce((e, t) => e + Math.abs(t.amount), 0),
    m = p(0, days),
    h = p(days, days * 2),
    g = ra(m, h);
  if (m > 0) {
    l.push(
      V(
        `Finance`,
        `info`,
        `${formatMoney(m)} spent ${now}`,
        `That's ${formatMoney(m / days)} a day across ${days} day${days === 1 ? `` : `s`}${h > 0 ? `, against ${formatMoney(h)} ${prev}` : ``}.`,
        `Your working limit is ${formatMoney(dailyLimit)} a day until your next payment.`,
      ),
    );
  }
  if (h > 0 && g >= 25) {
    l.push(
      V(
        `Finance`,
        `negative`,
        `Spending is climbing`,
        `You spent ${g}% more ${now} than ${prev} — ${formatMoney(m - h)} extra.`,
        `Hold the next few days near ${formatMoney(dailyLimit)} to bring the average back down.`,
      ),
    );
  } else {
    if (h > 0 && g >= 10) {
      l.push(
        V(
          `Finance`,
          `warning`,
          `Spending up slightly`,
          `Spending rose ${g}% on ${prev}, from ${formatMoney(h)} to ${formatMoney(m)}.`,
          `Worth checking which category moved before it becomes the new normal.`,
        ),
      );
    } else {
      if (h > 0 && g <= -10) {
        l.push(
          V(
            `Finance`,
            `positive`,
            `Spending down`,
            `You spent ${Math.abs(g)}% less than ${prev} — ${formatMoney(h - m)} saved.`,
            `Moving that difference into savings now is how it stops being reabsorbed.`,
          ),
        );
      }
    }
  }
  let _ = {};
  transactions
    .filter((e) => e.type === `expense` && na(e.date, 0, days))
    .forEach((e) => {
      _[e.category] = (_[e.category] || 0) + Math.abs(e.amount);
    });
  let v = Object.entries(_).sort((e, t) => t[1] - e[1])[0];
  if (v) {
    let e = p(days, days * 2, v[0]),
      t = ra(v[1], e);
    l.push(
      V(
        `Finance`,
        t >= 40 ? `warning` : `info`,
        `${v[0]} is your biggest cost`,
        `${formatMoney(v[1])} on ${v[0].toLowerCase()} ${now}${e > 0 ? `, ${t >= 0 ? `${t}% more than` : `${Math.abs(t)}% less than`} ${prev}` : ``}.`,
        t >= 40
          ? `Cutting ${v[0].toLowerCase()} back to ${prev}'s level would free up ${formatMoney(v[1] - e)}.`
          : `Knowing your biggest line makes it the first place to look when money gets tight.`,
      ),
    );
  }
  let y = _.Takeaways || _.Food || 0;
  if (y > 0 && days >= 7) {
    let e = 8.5,
      t = Math.round(y / e);
    if (t >= 4) {
      l.push(
        V(
          `Finance`,
          `warning`,
          `Takeaways are adding up`,
          `${formatMoney(y)} went on food out ${now} — roughly ${t} meals at typical prices.`,
          `Cooking two of those at home would save about ${formatMoney(2 * e * (days / 7))} over the same period.`,
        ),
      );
    }
  }
  if (daysToNextIncome > 0) {
    let t = m / days,
      n = t * daysToNextIncome,
      r =
        totalBudget -
        transactions
          .filter((e) => e.type === `expense` && na(e.date, 0, 30))
          .reduce((e, t) => e + Math.abs(t.amount), 0);
    if (t > 0 && n > r && r >= 0) {
      l.push(
        V(
          `Finance`,
          `negative`,
          `You may run short before payday`,
          `At ${formatMoney(t)} a day you'd spend about ${formatMoney(n)} before your next payment in ${daysToNextIncome} days, against ${formatMoney(r)} left.`,
          `Dropping to ${formatMoney(r / daysToNextIncome)} a day closes the gap.`,
        ),
      );
    } else {
      if (t > 0) {
        l.push(
          V(
            `Finance`,
            `positive`,
            `On track to payday`,
            `At your current rate you'll reach your next payment in ${daysToNextIncome} days with money to spare.`,
            `Nothing to change — this is the pattern worth keeping.`,
          ),
        );
      }
    }
  }
  let b = bills
    .filter((e) => {
      let t = daysUntil(e.dueDate);
      return t >= 0 && t <= 7;
    })
    .sort((e, t) => daysUntil(e.dueDate) - daysUntil(t.dueDate));
  if (b.length) {
    let e = b.reduce((e, t) => e + t.amount, 0);
    l.push(
      V(
        `Finance`,
        b.length > 1 ? `warning` : `info`,
        `${b.length} bill${b.length === 1 ? `` : `s`} due this week`,
        `${b.map((e) => `${e.name} (${formatMoney(e.amount)}) in ${daysUntil(e.dueDate)}d`).join(`, `)} — ${formatMoney(e)} in total.`,
        `Set that aside now so it isn't competing with everyday spending.`,
      ),
    );
  }
  if (
    (savingsGoals.forEach((e) => {
      if (!e.target) {
        return;
      }
      let t = Math.round((e.current / e.target) * 100);
      if (t >= 100) {
        l.push(
          V(
            `Goals`,
            `positive`,
            `${e.name} reached`,
            `You've hit ${formatMoney(e.target)} on your ${e.name} goal.`,
            `Worth setting the next one while the habit is live.`,
          ),
        );
      } else {
        if (t >= 75) {
          l.push(
            V(
              `Goals`,
              `positive`,
              `${e.name} nearly there`,
              `${t}% of the way — ${formatMoney(e.target - e.current)} to go.`,
              `At ${formatMoney((e.target - e.current) / 4)} a week you'd finish within a month.`,
            ),
          );
        } else {
          l.push(
            V(
              `Goals`,
              `info`,
              `${e.name} progress`,
              `${formatMoney(e.current)} of ${formatMoney(e.target)} saved, ${t}% of the way.`,
              `${formatMoney(e.target - e.current)} left — a standing transfer on payday is the reliable way there.`,
            ),
          );
        }
      }
    }),
    allocation && totalBudget)
  ) {
    let e = Math.round((allocation.savings / totalBudget) * 100);
    l.push(
      V(
        `Finance`,
        e >= 15 ? `positive` : `warning`,
        `${e}% of your budget goes to savings`,
        `You allocate ${formatMoney(allocation.savings)} of ${formatMoney(totalBudget)} to savings, ${formatMoney(allocation.needs)} to needs and ${formatMoney(allocation.wants)} to wants.`,
        e >= 15
          ? `That's a healthy share for a student budget.`
          : `Even moving 5% from wants to savings compounds over a term.`,
      ),
    );
  }
  return l;
}
function academicInsights({ assignments, moduleDetails, studySessionsThisWeek, progressOf }, i) {
  let a = [],
    { days: o, now: s } = i,
    c = assignments.filter((e) => progressOf(e).status !== `Submitted`),
    l = assignments.filter((e) => progressOf(e).status === `Submitted`),
    u = Math.max(7, o),
    d = c
      .filter((e) => {
        let t = daysUntil(e.dueDate);
        return t >= 0 && t <= u;
      })
      .sort((e, t) => daysUntil(e.dueDate) - daysUntil(t.dueDate)),
    f = c.filter((e) => daysUntil(e.dueDate) < 0);
  if (
    (f.length &&
      a.push(
        V(
          `Academics`,
          `negative`,
          `${f.length} deadline${f.length === 1 ? `` : `s`} passed`,
          `${f.map((e) => e.title).join(`, `)} ${f.length === 1 ? `is` : `are`} past the due date and still unsubmitted.`,
          `Email the module lead today — late penalties are usually smaller than a non-submission.`,
        ),
      ),
    d.length >= 2)
  ) {
    a.push(
      V(
        `Academics`,
        `warning`,
        `${d.length} deadlines in ${u} days`,
        `${d[0].title} is closest, due in ${daysUntil(d[0].dueDate)} days, with ${d.length - 1} more behind it.`,
        `Block time for the nearest one first rather than spreading effort across all of them.`,
      ),
    );
  } else if (d.length === 1) {
    let e = d[0];
    a.push(
      V(
        `Academics`,
        daysUntil(e.dueDate) <= 3 ? `warning` : `info`,
        `${e.title} due in ${daysUntil(e.dueDate)} days`,
        `It's at ${progressOf(e).pct}% complete, on ${e.module}.`,
        progressOf(e).pct < 50
          ? `Under halfway with the deadline close — worth starting the next stage today.`
          : `On track, but the last stage usually takes longer than expected.`,
      ),
    );
  }
  if (l.length) {
    a.push(
      V(
        `Academics`,
        `positive`,
        `${l.length} assignment${l.length === 1 ? `` : `s`} submitted`,
        `${l.length} of ${assignments.length} pieces of coursework are done this term.`,
        `Completion rate is the number that actually moves your average.`,
      ),
    );
  }
  let p = moduleDetails.filter((e) => (e.assessments || []).some((e) => e.grade != null));
  if (p.length) {
    let e =
      p.reduce((e, t) => {
        let n = (t.assessments || []).filter((e) => e.grade != null);
        return e + n.reduce((e, t) => e + t.grade, 0) / n.length;
      }, 0) / p.length;
    a.push(
      V(
        `Academics`,
        e >= 70 ? `positive` : e >= 60 ? `info` : `warning`,
        `Averaging ${ia(e)}% across ${p.length} modules`,
        `That's ${e >= 70 ? `a first` : e >= 60 ? `a 2:1` : e >= 50 ? `a 2:2` : `below a 2:2`} on current marks.`,
        e >= 70
          ? `Hold this and your classification looks after itself.`
          : `${ia(70 - e)} points would move you into first-class territory.`,
      ),
    );
    let n = moduleDetails.filter((e) => {
      let t = (e.assessments || []).filter((e) => e.grade != null);
      return !t.length || !e.targetGrade
        ? false
        : t.reduce((e, t) => e + t.grade, 0) / t.length < e.targetGrade;
    });
    if (n.length) {
      a.push(
        V(
          `Academics`,
          `warning`,
          `${n.length} module${n.length === 1 ? `` : `s`} below target`,
          `${n.map((e) => e.name).join(`, `)} ${n.length === 1 ? `is` : `are`} tracking under the grade you set.`,
          `The remaining assessments carry the weight — worth checking what each is worth before choosing where to spend time.`,
        ),
      );
    }
  }
  if (
    (a.push(
      V(
        `Productivity`,
        studySessionsThisWeek >= 3 ? `positive` : studySessionsThisWeek > 0 ? `info` : `warning`,
        `${studySessionsThisWeek} study session${studySessionsThisWeek === 1 ? `` : `s`} logged this week`,
        studySessionsThisWeek >= 3
          ? `That's a consistent week by most students' standards.`
          : studySessionsThisWeek > 0
            ? `A start, but the weeks that move grades tend to have three or more.`
            : `Nothing logged this week yet.`,
        studySessionsThisWeek >= 3
          ? `Keep the same slots next week rather than trying to add more.`
          : `One scheduled session, same time each day, is easier to keep than an open plan.`,
      ),
    ),
    c.length)
  ) {
    let e = ia(c.reduce((e, t) => e + progressOf(t).pct, 0) / c.length);
    a.push(
      V(
        `Productivity`,
        e >= 50 ? `positive` : `info`,
        `Open coursework is ${e}% complete on average`,
        `Across ${c.length} unsubmitted assignment${c.length === 1 ? `` : `s`}.`,
        e < 30
          ? `Several sitting near the start — finishing one completely beats nudging all of them.`
          : `Steady progress across the board.`,
      ),
    );
  }
  return a;
}
function careerInsights(
  { placements, careerProfile, skillTracker, cvChecklist, experienceItems, readiness },
  o,
) {
  let s = [],
    c = placements.filter(
      (e) => e.interviewDate && !e.interviewCompleted && daysUntil(e.interviewDate) >= 0,
    ),
    l = placements.filter((e) => e.interviewCompleted);
  s.push(
    V(
      `Career`,
      readiness >= 70 ? `positive` : readiness >= 40 ? `info` : `warning`,
      `Career readiness at ${readiness}%`,
      `Built from your profile, CV checklist, skills and interview preparation.`,
      readiness >= 70
        ? `You're in a strong position — keep the momentum into applications.`
        : `The fastest gains are usually the profile and CV checklist, which take minutes each.`,
    ),
  );
  if (c.length) {
    s.push(
      V(
        `Career`,
        `warning`,
        `Interview in ${daysUntil(c[0].interviewDate)} days`,
        `${c[0].company} for ${c[0].role}.`,
        `Run through your STAR examples out loud before then — reading them isn't the same as saying them.`,
      ),
    );
  }
  if (l.length) {
    s.push(
      V(
        `Career`,
        `positive`,
        `${l.length} interview${l.length === 1 ? `` : `s`} completed`,
        `You've been through ${l.length} real interview${l.length === 1 ? `` : `s`} so far.`,
        `Note what came up while it's fresh — the same questions recur across employers.`,
      ),
    );
  }
  if (!placements.length) {
    s.push(
      V(
        `Career`,
        `warning`,
        `No interviews logged yet`,
        `Nothing recorded in your interview tracker.`,
        `Logging them as they happen is what makes your preparation improve between rounds.`,
      ),
    );
  }
  let u = cvChecklist.filter((e) => e.done).length;
  s.push(
    V(
      `Career`,
      u === cvChecklist.length ? `positive` : `warning`,
      `CV checklist ${u}/${cvChecklist.length}`,
      u === cvChecklist.length
        ? `Every section of your CV is marked complete.`
        : `${cvChecklist
            .filter((e) => !e.done)
            .map((e) => e.label.toLowerCase())
            .join(`, `)} still outstanding.`,
      u === cvChecklist.length
        ? `Worth a re-read each term as your experience grows.`
        : `These are usually twenty-minute jobs that unblock every application.`,
    ),
  );
  let d = [...(skillTracker.technical || []), ...(skillTracker.soft || [])],
    f = d.filter((e) => e.status === `Completed`).length;
  if (d.length) {
    s.push(
      V(
        `Career`,
        f > 0 ? `positive` : `info`,
        `${f} of ${d.length} skills completed`,
        `${d.filter((e) => e.status === `Developing`).length} in progress, ${d.filter((e) => e.status === `Learning`).length} just started.`,
        `Employers ask for evidence, so pair each completed skill with something you built using it.`,
      ),
    );
  }
  if (experienceItems.length) {
    s.push(
      V(
        `Career`,
        `positive`,
        `${experienceItems.length} experience${experienceItems.length === 1 ? `` : `s`} recorded`,
        `Covering ${[...new Set(experienceItems.flatMap((e) => e.skills || []))].length} distinct skills.`,
        `Each of these is a ready-made interview answer — worth writing the result down while you remember it.`,
      ),
    );
  }
  if (!careerProfile.goal) {
    s.push(
      V(
        `Career`,
        `warning`,
        `No career goal set`,
        `Your profile has no target role, so nothing else in Career can tailor itself.`,
        `One sentence is enough to start — it can change later.`,
      ),
    );
  }
  return s;
}
function nutritionInsights({ foodLog, healthStats }, n) {
  let r = [],
    { days: i, now: a, prev: o } = n,
    s = foodLog.filter((e) => na(e.date, 0, i)),
    c = foodLog.filter((e) => na(e.date, i, i * 2)),
    l = new Set(s.map((e) => e.date)).size;
  if (!l) {
    r.push(
      V(
        `Nutrition`,
        `warning`,
        `Nothing logged`,
        `No food recorded ${a}, so your ${healthStats.calorieGoal} kcal and ${healthStats.proteinGoal}g targets have nothing to measure against.`,
        `A rough entry beats none — you can correct it later.`,
      ),
    );
    return r;
  }
  let u = fa(s),
    d = ia(u.calories / l),
    f = ia(u.protein / l),
    p = ia(u.carbs / l),
    m = ia(u.fats / l);
  r.push(
    V(
      `Nutrition`,
      l >= i - 1 ? `positive` : `info`,
      `Logged on ${l} of ${i} day${i === 1 ? `` : `s`}`,
      `Averaging ${d.toLocaleString()} kcal a day against a ${healthStats.calorieGoal.toLocaleString()} target.`,
      l >= i - 1
        ? `Consistent tracking is what makes the averages trustworthy.`
        : `The gaps make the averages read lower than reality.`,
    ),
  );
  let h = healthStats.calorieGoal - d;
  if (h > 500) {
    r.push(
      V(
        `Nutrition`,
        `negative`,
        `Well under your calorie target`,
        `You're averaging ${ia(h)} kcal a day below target — about ${ia((h * i) / 1e3)}k over ${i} day${i === 1 ? `` : `s`}.`,
        `Under-eating shows up as flat energy in lectures and the gym before it shows anywhere else.`,
      ),
    );
  } else {
    if (h > 200) {
      r.push(
        V(
          `Nutrition`,
          `warning`,
          `Slightly under target`,
          `Averaging ${ia(h)} kcal below your goal.`,
          `One extra snack a day — nuts, peanut butter on toast, a shake with milk — closes most of that.`,
        ),
      );
    } else {
      if (h < -300) {
        r.push(
          V(
            `Nutrition`,
            `warning`,
            `Above your calorie target`,
            `Averaging ${ia(Math.abs(h))} kcal a day over.`,
            `Worth checking against your goal — if you're building muscle this may be intentional.`,
          ),
        );
      } else {
        r.push(
          V(
            `Nutrition`,
            `positive`,
            `Calories close to target`,
            `Averaging ${d.toLocaleString()} kcal against a ${healthStats.calorieGoal.toLocaleString()} goal.`,
            `This is the range where the goal actually does its job.`,
          ),
        );
      }
    }
  }
  let g = healthStats.proteinGoal - f;
  if (
    (r.push(
      V(
        `Nutrition`,
        g <= 0 ? `positive` : g > 40 ? `negative` : `warning`,
        g <= 0 ? `Protein target met` : `Protein ${ia(g)}g short`,
        `Averaging ${f}g a day against a ${healthStats.proteinGoal}g target.`,
        g <= 0
          ? `The hardest target for most students — worth keeping the meals that got you there.`
          : `Eggs, chicken, Greek yoghurt or a shake each add 20–30g without much effort.`,
      ),
    ),
    r.push(
      V(
        `Nutrition`,
        `info`,
        `Carbs and fats`,
        `Averaging ${p}g carbs against ${healthStats.carbsGoal}g, and ${m}g fats against ${healthStats.fatsGoal}g.`,
        p < healthStats.carbsGoal * 0.7
          ? `Low carbs alongside training usually shows up as poor session quality.`
          : `Both sitting in a reasonable range.`,
      ),
    ),
    c.length)
  ) {
    let e = new Set(c.map((e) => e.date)).size || 1,
      t = ia(fa(c).calories / e),
      n = ra(d, t);
    if (Math.abs(n) >= 15) {
      r.push(
        V(
          `Nutrition`,
          n > 0 ? `info` : `warning`,
          `Intake ${n > 0 ? `up` : `down`} ${Math.abs(n)}% on ${o}`,
          `${d.toLocaleString()} kcal a day now against ${t.toLocaleString()} ${o}.`,
          n > 0
            ? `Worth knowing whether that was deliberate.`
            : `A drop this size usually tracks a busier or more stressful stretch.`,
        ),
      );
    }
  }
  let _ = {};
  s.forEach((e) => {
    _[e.meal] = (_[e.meal] || 0) + e.calories;
  });
  let v = Object.entries(_).sort((e, t) => t[1] - e[1])[0];
  if (v) {
    r.push(
      V(
        `Nutrition`,
        `info`,
        `${v[0]} is your biggest meal`,
        `${ia(v[1] / l).toLocaleString()} kcal a day on average comes from ${v[0].toLowerCase()}.`,
        `Front-loading more of it earlier tends to steady energy across the day.`,
      ),
    );
  }
  let y = l - new Set(s.filter((e) => e.meal === `Breakfast`).map((e) => e.date)).size;
  if (y >= Math.ceil(i / 2) && i > 1) {
    r.push(
      V(
        `Nutrition`,
        `warning`,
        `Breakfast often missed`,
        `No breakfast logged on ${y} of ${l} tracked days.`,
        `Overnight oats made the night before removes the decision entirely.`,
      ),
    );
  }
  return r;
}
function fitnessInsights({ workoutLog }, t) {
  let n = [],
    { days: r, now: i, prev: a } = t,
    o = workoutLog.filter((e) => e.done && na(e.date, 0, r)),
    s = workoutLog.filter((e) => e.done && na(e.date, r, r * 2)),
    c = o.reduce((e, t) => e + (t.duration || 0), 0),
    l = s.reduce((e, t) => e + (t.duration || 0), 0),
    u = Math.max(1, Math.round((3 * r) / 7));
  if (!o.length && !s.length) {
    n.push(
      V(
        `Fitness`,
        `warning`,
        `No training recorded`,
        `Nothing logged ${i} or ${a}.`,
        `One short session on the plan is enough to start the record — it doesn't have to be the gym.`,
      ),
    );
    return n;
  }
  n.push(
    V(
      `Fitness`,
      o.length >= u ? `positive` : o.length ? `info` : `warning`,
      `${o.length} session${o.length === 1 ? `` : `s`} ${i}`,
      `${c} minutes in total${s.length ? `, against ${s.length} session${s.length === 1 ? `` : `s`} and ${l} minutes ${a}` : ``}.`,
      o.length >= u
        ? `That's the consistency that actually shows up in energy levels.`
        : `${u} sessions is the level where most students notice the difference.`,
    ),
  );
  if (s.length && o.length < s.length) {
    n.push(
      V(
        `Fitness`,
        `warning`,
        `Training has dropped`,
        `${s.length - o.length} fewer session${s.length - o.length === 1 ? `` : `s`} than ${a}.`,
        `Energy usually follows training rather than the other way round — worth protecting one fixed slot.`,
      ),
    );
  } else {
    if (s.length && o.length > s.length) {
      n.push(
        V(
          `Fitness`,
          `positive`,
          `Training is up`,
          `${o.length - s.length} more session${o.length - s.length === 1 ? `` : `s`} than ${a}, and ${c - l} more minutes.`,
          `Keep the same slots rather than adding more — that's what makes it stick.`,
        ),
      );
    }
  }
  let d = {};
  o.forEach((e) => {
    let t = (e.type || ``).split(`—`)[0].trim();
    if (t) {
      d[t] = (d[t] || 0) + 1;
    }
  });
  let f = Object.entries(d).sort((e, t) => t[1] - e[1])[0];
  if (f && o.length > 1) {
    n.push(
      V(
        `Fitness`,
        `info`,
        `Mostly ${f[0].toLowerCase()}`,
        `${f[1]} of your ${o.length} sessions ${i}.`,
        Object.keys(d).length === 1
          ? `Variety helps with both injury risk and boredom.`
          : `A reasonable mix across the period.`,
      ),
    );
  }
  if (o.length) {
    n.push(
      V(
        `Fitness`,
        `info`,
        `${ia(c / o.length)} minutes per session`,
        `Average across ${o.length} session${o.length === 1 ? `` : `s`}.`,
        c / o.length < 30
          ? `Short sessions still count, and they're easier to keep than long ones.`
          : `A solid session length to sustain.`,
      ),
    );
  }
  return n;
}
function habitInsights({ habits, journalEntries }, n) {
  let r = [],
    { days: i, now: a, prev: o } = n,
    s = habits.filter((e) => !e.paused),
    c = s.filter((e) => (e.type || `good`) === `good`),
    l = s.filter((e) => e.type === `bad`);
  if (!s.length) {
    r.push(
      V(
        `Habits`,
        `warning`,
        `No habits tracked`,
        `Nothing to measure consistency against.`,
        `One habit you already do is the easiest place to start.`,
      ),
    );
  } else {
    let e = (e) => ia(s.reduce((t, n) => t + ua(n, i, e), 0) / s.length),
      t = e(0),
      n = e(i),
      u = t - n;
    r.push(
      V(
        `Habits`,
        t >= 75 ? `positive` : t >= 50 ? `info` : `warning`,
        `Habit consistency ${t}%`,
        `Across ${s.length} active habit${s.length === 1 ? `` : `s`} ${a}${n > 0 ? `, against ${n}% ${o}` : ``}.`,
        t >= 75
          ? `Hold the routine rather than adding to it.`
          : `Consistency beats ambition — shrink the hardest one until it's easy.`,
      ),
    );
    if (u <= -10) {
      r.push(
        V(
          `Habits`,
          `negative`,
          `Consistency fell ${Math.abs(u)} points`,
          `Down from ${n}% ${o} to ${t}% ${a}.`,
          `Pick one habit to rebuild rather than trying to recover all of them at once.`,
        ),
      );
    } else {
      if (u >= 10) {
        r.push(
          V(
            `Habits`,
            `positive`,
            `Consistency up ${u} points`,
            `From ${n}% ${o} to ${t}% ${a}.`,
            `Whatever changed, that's the thing worth repeating.`,
          ),
        );
      }
    }
    let d = s
      .map((e) => ({
        h: e,
        pct: ua(e, i, 0),
      }))
      .sort((e, t) => t.pct - e.pct);
    if (d[0]) {
      r.push(
        V(
          `Habits`,
          `positive`,
          `${d[0].h.name} is your strongest`,
          `Held at ${d[0].pct}% ${a}.`,
          `This is the one to protect when the week gets busy.`,
        ),
      );
    }
    let f = d[d.length - 1];
    if (f && d.length > 1 && f.pct < 50) {
      r.push(
        V(
          `Habits`,
          `warning`,
          `${f.h.name} is slipping`,
          `Only ${f.pct}% ${a}.`,
          `Halve it — a five-minute version you actually do beats a full one you skip.`,
        ),
      );
    }
    let p = s
      .map((e) => ({
        h: e,
        s: da(e),
      }))
      .sort((e, t) => t.s - e.s);
    if (p[0] && p[0].s >= 5) {
      r.push(
        V(
          `Habits`,
          `positive`,
          `${p[0].s}-day streak running`,
          p[0].h.type === `bad`
            ? `${p[0].s} days without ${p[0].h.name.toLowerCase()}.`
            : `${p[0].h.name}, unbroken for ${p[0].s} days.`,
          `Streaks this long usually survive one missed day — it's two in a row that ends them.`,
        ),
      );
    }
    let m = s.filter((e) => da(e) === 0 && sa(e).length > 3);
    if (m.length) {
      r.push(
        V(
          `Habits`,
          `warning`,
          `${m.length} streak${m.length === 1 ? `` : `s`} reset`,
          `${m.map((e) => e.name).join(`, `)} back to zero.`,
          `The history behind it doesn't disappear — starting again tomorrow is the whole job.`,
        ),
      );
    }
    l.forEach((e) => {
      let t = ua(e, i, 0);
      if (t === 100) {
        r.push(
          V(
            `Habits`,
            `positive`,
            `Clean on ${e.name.toLowerCase()}`,
            `Avoided every day ${a}.`,
            `Genuinely hard to do — worth noticing.`,
          ),
        );
      } else {
        if (t < 60) {
          r.push(
            V(
              `Habits`,
              `negative`,
              `${e.name} is winning`,
              `Avoided on only ${t}% of days ${a}.`,
              `Removing the trigger works better than relying on willpower in the moment.`,
            ),
          );
        }
      }
    });
    if (c.length >= 3) {
      r.push(
        V(
          `Habits`,
          `info`,
          `${c.length} good habits and ${l.length} to break`,
          `You're tracking ${s.length} in total.`,
          c.length > 5
            ? `That's a lot at once — the students who stick with it usually run three or four.`
            : `A manageable number to keep on top of.`,
        ),
      );
    }
  }
  let u = journalEntries.filter((e) => na(e.date, 0, i)).length;
  r.push(
    V(
      `Wellbeing`,
      u > 0 ? `positive` : `info`,
      u > 0 ? `${u} journal ${u === 1 ? `entry` : `entries`}` : `Nothing written down`,
      u > 0 ? `Written ${a}.` : `No journal entries ${a}.`,
      u > 0
        ? `Writing things down is what stops them circling.`
        : `Getting a worry onto paper usually shrinks it — even a couple of lines.`,
    ),
  );
  return r;
}
function crossAreaInsights({ habits: e, workoutLog: t, foodLog: n, transactions: r }) {
  let i = [],
    a = e.filter((e) => !e.paused),
    o = new Set(t.filter((e) => e.done).map((e) => e.date));
  if (o.size >= 3 && a.length) {
    let e = 0,
      t = 0,
      n = 0,
      r = 0;
    for (let i = 0; i < 30; i++) {
      let s = la(i),
        c = a.filter((e) => sa(e).includes(s)).length;
      if (o.has(s)) {
        e += c;
        t += a.length;
      } else {
        n += c;
        r += a.length;
      }
    }
    if (t && r) {
      let a = Math.round((e / t) * 100),
        o = Math.round((n / r) * 100);
      if (Math.abs(a - o) >= 10) {
        i.push(
          V(
            `Habits`,
            a > o ? `positive` : `info`,
            `Training days look different`,
            `You keep ${a}% of your habits on days you train, against ${o}% on days you don't.`,
            a > o
              ? `Training seems to anchor the rest of the day — worth protecting those slots first.`
              : `Worth noticing, though the gap runs the other way here.`,
          ),
        );
      }
    }
  }
  let s = {
    weekday: 0,
    weekdayDays: 0,
    weekend: 0,
    weekendDays: 0,
  };
  for (let e = 0; e < 30; e++) {
    let t = la(e),
      n = new Date(t).getDay(),
      i = r
        .filter((e) => e.type === `expense` && e.date === t)
        .reduce((e, t) => e + Math.abs(t.amount), 0);
    if (n === 0 || n === 6) {
      s.weekend += i;
      s.weekendDays++;
    } else {
      s.weekday += i;
      s.weekdayDays++;
    }
  }
  if (s.weekendDays && s.weekdayDays) {
    let e = s.weekend / s.weekendDays,
      t = s.weekday / s.weekdayDays;
    if (e > t * 1.3) {
      i.push(
        V(
          `Finance`,
          `warning`,
          `Weekends cost more`,
          `You spend ${formatMoney(e)} a day at weekends against ${formatMoney(t)} on weekdays — ${Math.round(((e - t) / t) * 100)}% more.`,
          `Setting a weekend figure in advance is easier than deciding in the moment. Even ${formatMoney((e - t) / 2)} less a weekend day is ${formatMoney(((e - t) / 2) * 8)} a month.`,
        ),
      );
    } else {
      if (t > e * 1.3) {
        i.push(
          V(
            `Finance`,
            `info`,
            `Weekdays cost more`,
            `${formatMoney(t)} a day on weekdays against ${formatMoney(e)} at weekends.`,
            `Usually campus food. A packed lunch two days a week is the cheapest fix there is.`,
          ),
        );
      }
    }
  }
  let c = new Set(n.map((e) => e.date)),
    l = 0;
  for (let e = 0; e < 30; e++) {
    if (c.has(la(e))) {
      l++;
    }
  }
  if (l >= 5) {
    i.push(
      V(
        `Nutrition`,
        `info`,
        `Tracking is patchy in places`,
        `Food was logged on ${l} of the last 30 days.`,
        `The gaps tend to be the busiest days, which are exactly the ones worth seeing.`,
      ),
    );
  }
  return i;
}
export function buildInsights(e, t) {
  let n = aa[t],
    r = [
      ...financeInsights(e, n),
      ...academicInsights(e, n),
      ...careerInsights(e, n),
      ...nutritionInsights(e, n),
      ...fitnessInsights(e, n),
      ...habitInsights(e, n),
      ...(t === `Monthly` ? crossAreaInsights(e) : []),
    ],
    i = {
      negative: 0,
      warning: 1,
      positive: 2,
      info: 3,
    };
  return [...r]
    .sort((e, t) => i[e.status] - i[t.status])
    .map((e, n) => ({
      ...e,
      id: `${t}-${n}`,
    }));
}
export function xa(e) {
  return {
    wins: e.filter((e) => e.status === `positive`).slice(0, 6),
    challenges: e.filter((e) => e.status === `negative` || e.status === `warning`).slice(0, 6),
    recommendations: e
      .filter((e) => e.status === `negative` || e.status === `warning`)
      .slice(0, 4)
      .map((e) => ({
        category: e.category,
        text: e.action,
      })),
  };
}
