export const Sa = [`Finance`, `Academics`, `Career`, `Health`, `Habits`, `Journey`];
const Ca = 864e5;
const wa = (e) => String(e).slice(0, 7);
const Ta = (e) => String(e).slice(0, 10);
const Ea = (e, t) => new Date(new Date(e).getTime() - t * Ca).toISOString().slice(0, 10);
const Da = (e, t, n) => {
  let r = (new Date(t) - new Date(Ta(e))) / Ca;
  return r >= 0 && r < n;
};
const Oa = (e) => [...new Set(e)];
const ka = (e, t = (e) => e) => e.reduce((e, n) => e + t(n), 0);
const Aa = (e, t) => (t > 0 ? Math.round((e / t) * 100) : 0);
const ja = (e, t) => Math.round((new Date(t) - new Date(Ta(e))) / Ca);
function Ma(e, t) {
  let n = wa(t),
    r = {};
  e.filter((e) => e.amount < 0).forEach((e) => {
    let t = wa(e.date);
    if (!(t >= n)) {
      r[t] = (r[t] || 0) + Math.abs(e.amount);
    }
  });
  return Object.entries(r)
    .sort(([e], [t]) => e.localeCompare(t))
    .map(([e, t]) => ({
      month: e,
      spent: t,
    }));
}
function Na(e, t) {
  let n = 0,
    r = 0;
  e.forEach((e) => {
    r = e.spent <= t ? r + 1 : 0;
    n = Math.max(n, r);
  });
  return n;
}
const Pa = (e, t, n, r) =>
  ka(
    e.filter((e) => e.amount < 0 && t.includes(e.category) && Ta(e.date) > n && Ta(e.date) <= r),
    (e) => Math.abs(e.amount),
  );
const Fa = (e) => (Array.isArray(e?.history) ? e.history : []);
const Ia = (e) => (Array.isArray(e?.misses) ? e.misses : []);
function La(e, t) {
  let n = new Set(Fa(e)),
    r = new Set(Ia(e));
  if (r.has(t)) {
    return 0;
  }
  let i = +!n.has(t),
    a = 0;
  for (; n.has(Ea(t, i)) && !r.has(Ea(t, i));) {
    a++;
    i++;
  }
  return a;
}
function Ra(props) {
  let t = Oa(Fa(props)).sort(),
    n = 0,
    r = 0,
    i = null;
  t.forEach((e) => {
    r = i && new Date(e) - new Date(i) === Ca ? r + 1 : 1;
    n = Math.max(n, r);
    i = e;
  });
  return n;
}
const za = (e, t, n) => Aa(Fa(e).filter((e) => Da(e, t, n)).length, n);
const Ba = (e) => !!e.stages?.Submission;
const Va = (e) =>
  e
    .flatMap((e) =>
      (e.assessments || [])
        .filter((e) => e.score != null)
        .map((t) => ({
          ...t,
          module: e.name,
          target: e.targetGrade,
        })),
    )
    .sort((e, t) => String(e.dueDate).localeCompare(String(t.dueDate)));
function Ha(e, t) {
  let n = {};
  Object.entries(e || {}).forEach(([e, t]) => {
    let r = (t || []).filter((e) => e.done).length;
    if (!r) {
      return;
    }
    let i = new Date(e),
      a = new Date(i.getTime() - ((i.getDay() + 6) % 7) * Ca).toISOString().slice(0, 10);
    n[a] = (n[a] || 0) + r;
  });
  return Object.values(n).filter((e) => e >= t).length;
}
const Ua = (e, t, n, r) => {
  let i = 0;
  for (let a = 0; a < n; a++) {
    let n = Ea(t, a * 7);
    if (
      e.filter((e) => {
        let t = (new Date(n) - new Date(Ta(e.date))) / Ca;
        return t >= 0 && t < 7;
      }).length >= r
    ) {
      i++;
    } else {
      break;
    }
  }
  return i;
};
function Wa(e, t) {
  let n = {};
  e.forEach((e) => {
    n[Ta(e.date)] = (n[Ta(e.date)] || 0) + (e.protein || 0);
  });
  return Object.values(n).filter((e) => e >= t).length;
}
const Ga = [
  {
    key: `fin_plan`,
    category: `Finance`,
    title: `Your first real plan`,
    description: `You decided where your money was going before it went anywhere. Most students never do this once.`,
    measure: (e) => {
      let t = [
        e.totalBudget > 0,
        e.allocation?.needs > 0,
        e.allocation?.savings > 0,
        (e.incomeSources || []).length > 0,
      ].filter(Boolean).length;
      return {
        current: t,
        target: 4,
        unit: `steps`,
        evidence: `Budget, needs, savings and income — ${t} of 4 set`,
      };
    },
  },
  {
    key: `fin_month_in_budget`,
    category: `Finance`,
    title: `A month you stayed in control`,
    description: `A full calendar month where your spending stayed inside the budget you set yourself.`,
    measure: (e) => {
      let t = Ma(e.transactions, e.today),
        n = t.filter((t) => t.spent <= e.totalBudget).length;
      return {
        current: n,
        target: 1,
        unit: `months`,
        evidence: t.length
          ? `${n} of ${t.length} completed months within £${e.totalBudget}`
          : `No completed month of spending recorded yet`,
      };
    },
  },
  {
    key: `fin_budget_master`,
    category: `Finance`,
    title: `Budget master`,
    description: `Three months in a row inside your budget. That isn't luck any more — that's how you handle money now.`,
    measure: (e) => {
      let t = Na(Ma(e.transactions, e.today), e.totalBudget);
      return {
        current: t,
        target: 3,
        unit: `consecutive months`,
        evidence: `Longest run inside budget: ${t} ${t === 1 ? `month` : `months`}`,
      };
    },
  },
  {
    key: `fin_tracked_quarter`,
    category: `Finance`,
    title: `Three months, all accounted for`,
    description: `Every pound in and out, recorded across three different months. You know exactly where your money goes.`,
    measure: (e) => {
      let t = Oa(e.transactions.map((e) => wa(e.date))).length;
      return {
        current: t,
        target: 3,
        unit: `months`,
        evidence: `Spending recorded in ${t} ${t === 1 ? `month` : `months`}`,
      };
    },
  },
  {
    key: `fin_goal_reached`,
    category: `Finance`,
    title: `You hit a number you set`,
    description: `You chose a savings target, and then you actually reached it. Nobody set that goal for you.`,
    measure: (e) => {
      let t = (e.savingsGoals || []).filter((e) => e.current >= e.target && e.target > 0);
      return {
        current: t.length,
        target: 1,
        unit: `goals`,
        evidence: t.length
          ? `Reached: ${t.map((e) => e.name).join(`, `)}`
          : `${(e.savingsGoals || []).length} ${(e.savingsGoals || []).length === 1 ? `goal` : `goals`} in progress`,
      };
    },
  },
  {
    key: `fin_two_goals`,
    category: `Finance`,
    title: `Twice over`,
    description: `Two savings goals reached. The first one could have been a good month — the second is a habit.`,
    measure: (e) => {
      let t = (e.savingsGoals || []).filter((e) => e.current >= e.target && e.target > 0).length;
      return {
        current: t,
        target: 2,
        unit: `goals`,
        evidence: `${t} of your own savings goals reached`,
      };
    },
  },
  {
    key: `fin_saved_500`,
    category: `Finance`,
    title: `£500 behind you`,
    description: `Five hundred pounds you didn't spend. That is the difference between a bad month and a crisis.`,
    measure: (e) => {
      let t = Math.round(ka(e.savingsGoals || [], (e) => e.current));
      return {
        current: t,
        target: 500,
        unit: `£`,
        evidence: `£${t} saved across your goals`,
      };
    },
  },
  {
    key: `fin_cut_wants`,
    category: `Finance`,
    title: `You changed the pattern`,
    description: `Your non-essential spending fell by a fifth compared with the month before. Not a one-off good week — a real change.`,
    measure: (e) => {
      let t = Pa(e.transactions, e.wantsCategories, Ea(e.today, 30), e.today),
        n = Pa(e.transactions, e.wantsCategories, Ea(e.today, 60), Ea(e.today, 30)),
        r = n > 0 ? Math.round(((n - t) / n) * 100) : 0;
      return {
        current: Math.max(0, r),
        target: 20,
        unit: `% lower`,
        evidence:
          n > 0
            ? `£${t.toFixed(0)} this month vs £${n.toFixed(0)} last month`
            : `Not enough history to compare months yet`,
      };
    },
  },
  {
    key: `fin_clean_week`,
    category: `Finance`,
    title: `Seven days, nothing wasted`,
    description: `A full week where every pound went on something you actually needed.`,
    measure: (e) => {
      let t = 0;
      for (let n = 0; n <= 60; n++) {
        let r = Pa(e.transactions, e.wantsCategories, Ea(e.today, n + 7), Ea(e.today, n)),
          i = e.transactions.some((t) => Da(t.date, Ea(e.today, n), 7));
        if (r === 0 && i) {
          t = 1;
          break;
        }
      }
      return {
        current: t,
        target: 1,
        unit: `weeks`,
        evidence: t
          ? `Found a full week with no non-essential spending`
          : `No non-essential-free week recorded yet`,
      };
    },
  },
  {
    key: `fin_bills_mapped`,
    category: `Finance`,
    title: `Nothing catches you out`,
    description: `Every recurring payment written down, so no bill has ever arrived as a surprise.`,
    measure: (e) => {
      let t = (e.bills || []).length;
      return {
        current: t,
        target: 4,
        unit: `bills`,
        evidence: `${t} recurring ${t === 1 ? `payment` : `payments`} tracked`,
      };
    },
  },
  {
    key: `acad_submitted_3`,
    category: `Academics`,
    title: `Three pieces, done`,
    description: `Three assignments carried all the way from research to submission. You finish what you start.`,
    measure: (e) => {
      let t = e.assignments.filter(Ba).length;
      return {
        current: t,
        target: 3,
        unit: `assignments`,
        evidence: `${t} of ${e.assignments.length} assignments submitted`,
      };
    },
  },
  {
    key: `acad_submitted_10`,
    category: `Academics`,
    title: `Deadline master`,
    description: `Ten assignments submitted. A whole year of work, delivered.`,
    measure: (e) => {
      let t = e.assignments.filter(Ba).length;
      return {
        current: t,
        target: 10,
        unit: `assignments`,
        evidence: `${t} assignments submitted so far`,
      };
    },
  },
  {
    key: `acad_early`,
    category: `Academics`,
    title: `Ahead of the deadline`,
    description: `Three assignments finished while the deadline was still ahead of you. No all-nighters, no panic.`,
    measure: (e) => {
      let t = e.assignments.filter((t) => Ba(t) && t.dueDate >= e.today).length;
      return {
        current: t,
        target: 3,
        unit: `assignments`,
        evidence: `${t} submitted with time still on the clock`,
      };
    },
  },
  {
    key: `acad_study_weeks`,
    category: `Academics`,
    title: `A routine that held`,
    description: `Four separate weeks where you set your own study tasks and got through them. That is a working routine, not a good mood.`,
    measure: (e) => {
      let t = Ha(e.customStudyTasks, 3);
      return {
        current: t,
        target: 4,
        unit: `weeks`,
        evidence: `${t} ${t === 1 ? `week` : `weeks`} with 3+ study tasks completed`,
      };
    },
  },
  {
    key: `acad_study_term`,
    category: `Academics`,
    title: `A term of consistency`,
    description: `Twelve weeks of planned, completed study. This is the habit that quietly decides your degree.`,
    measure: (e) => {
      let t = Ha(e.customStudyTasks, 3);
      return {
        current: t,
        target: 12,
        unit: `weeks`,
        evidence: `${t} consistent study ${t === 1 ? `week` : `weeks`} recorded`,
      };
    },
  },
  {
    key: `acad_improving`,
    category: `Academics`,
    title: `You got better`,
    description: `Your later marks are ahead of your earlier ones. Whatever you changed, it worked.`,
    measure: (e) => {
      let t = Va(e.moduleDetails);
      if (t.length < 4) {
        return {
          current: 0,
          target: 5,
          unit: `% improvement`,
          evidence: `${t.length} graded assessments — 4 needed to compare`,
        };
      }
      let n = Math.floor(t.length / 2),
        r = ka(t.slice(0, n), (e) => e.score) / n,
        i = ka(t.slice(-n), (e) => e.score) / n,
        a = Math.round(i - r);
      return {
        current: Math.max(0, a),
        target: 5,
        unit: `% improvement`,
        evidence: `Earlier average ${r.toFixed(0)}% → recent average ${i.toFixed(0)}%`,
      };
    },
  },
  {
    key: `acad_target_beaten`,
    category: `Academics`,
    title: `You beat your own target`,
    description: `You set a grade you wanted in a module, and your marks came in above it.`,
    measure: (e) => {
      let t = (e.moduleAverages || []).filter((t) => {
        let n = e.moduleDetails.find((e) => e.id === t.id);
        return t.currentAvg != null && n?.targetGrade != null && t.currentAvg >= n.targetGrade;
      });
      return {
        current: t.length,
        target: 1,
        unit: `modules`,
        evidence: t.length
          ? `Above target in ${t.map((e) => e.name).join(`, `)}`
          : `No module above its target grade yet`,
      };
    },
  },
  {
    key: `acad_all_on_target`,
    category: `Academics`,
    title: `Every module on target`,
    description: `Not one module carrying the others. Across the board, you're where you said you'd be.`,
    measure: (e) => {
      let t = e.moduleDetails.filter((e) => e.targetGrade != null),
        n = t.filter((t) => {
          let n = (e.moduleAverages || []).find((e) => e.id === t.id)?.currentAvg;
          return n != null && n >= t.targetGrade;
        }).length;
      return {
        current: n,
        target: Math.max(1, t.length),
        unit: `modules`,
        evidence: `${n} of ${t.length} modules at or above target`,
      };
    },
  },
  {
    key: `acad_21`,
    category: `Academics`,
    title: `2:1 standard`,
    description: `Your weighted average across every graded module is a 2:1. That is the grade most graduate schemes ask for.`,
    measure: (e) => ({
      current: Math.round(e.classification?.weightedAvg || 0),
      target: 60,
      unit: `%`,
      evidence: e.classification?.gradedCount
        ? `${e.classification.weightedAvg.toFixed(1)}% across ${e.classification.gradedCount} graded modules`
        : `No graded modules yet`,
    }),
  },
  {
    key: `acad_first`,
    category: `Academics`,
    title: `First-class standard`,
    description: `A weighted average of 70% or above. Fewer than a third of students finish here.`,
    measure: (e) => ({
      current: Math.round(e.classification?.weightedAvg || 0),
      target: 70,
      unit: `%`,
      evidence: e.classification?.gradedCount
        ? `${e.classification.weightedAvg.toFixed(1)}% weighted average`
        : `No graded modules yet`,
    }),
  },
  {
    key: `car_cv`,
    category: `Career`,
    title: `A CV you'd actually send`,
    description: `Every section of your CV finished — not a draft you keep meaning to come back to.`,
    measure: (e) => {
      let t = Array.isArray(e.cvChecklist) ? e.cvChecklist : [],
        n = t.filter((e) => e.done).length,
        r = Math.max(8, t.length);
      return {
        current: n,
        target: r,
        unit: `sections`,
        evidence: `${n} of ${r} CV sections complete`,
      };
    },
  },
  {
    key: `car_prep`,
    category: `Career`,
    title: `Prepared, not hopeful`,
    description: `You worked through the full interview preparation checklist before walking into the room.`,
    measure: (e) => ({
      current: e.interviewPrepPct || 0,
      target: 100,
      unit: `%`,
      evidence: `Interview preparation ${e.interviewPrepPct || 0}% complete`,
    }),
  },
  {
    key: `car_first_interview`,
    category: `Career`,
    title: `You put yourself forward`,
    description: `A real interview, logged. The hardest one is always the first.`,
    measure: (e) => {
      let t = e.placements.length;
      return {
        current: t,
        target: 1,
        unit: `interviews`,
        evidence: `${t} ${t === 1 ? `interview` : `interviews`} recorded`,
      };
    },
  },
  {
    key: `car_three_interviews`,
    category: `Career`,
    title: `Interview experience`,
    description: `Three interviews seen through. You've stopped being nervous about the format and started competing on the answers.`,
    measure: (e) => {
      let t = e.placements.filter((e) => e.interviewCompleted).length;
      return {
        current: t,
        target: 3,
        unit: `interviews`,
        evidence: `${t} completed ${t === 1 ? `interview` : `interviews`}`,
      };
    },
  },
  {
    key: `car_experience`,
    category: `Career`,
    title: `Something to talk about`,
    description: `Three pieces of real experience written up with the skills they gave you. This is what fills an interview answer.`,
    measure: (e) => {
      let t = e.experienceItems.filter((e) => (e.skills || []).length >= 3).length;
      return {
        current: t,
        target: 3,
        unit: `entries`,
        evidence: `${t} experience ${t === 1 ? `entry` : `entries`} with 3+ skills evidenced`,
      };
    },
  },
  {
    key: `car_skills`,
    category: `Career`,
    title: `Five skills, finished`,
    description: `Five skills taken all the way from learning to competent. Not listed — actually developed.`,
    measure: (e) => {
      let t = [...(e.skillTracker?.technical || []), ...(e.skillTracker?.soft || [])],
        n = t.filter((e) => e.status === `Completed`).length;
      return {
        current: n,
        target: 5,
        unit: `skills`,
        evidence: `${n} of ${t.length} tracked skills completed`,
      };
    },
  },
  {
    key: `car_roadmap_year`,
    category: `Career`,
    title: `This year's groundwork`,
    description: `Every career step for your year of study, done. You are where you should be, on time.`,
    measure: (e) => {
      let t = (e.roadmapChecks || {})[e.profile?.year] || [],
        n = t.filter(Boolean).length;
      return {
        current: n,
        target: Math.max(1, t.length),
        unit: `steps`,
        evidence: `${n} of ${t.length} ${e.profile?.year || ``} career steps complete`,
      };
    },
  },
  {
    key: `car_ready_75`,
    category: `Career`,
    title: `Genuinely employable`,
    description: `Profile, skills and interview preparation all strong enough that you'd back yourself against the field.`,
    measure: (e) => ({
      current: e.readiness || 0,
      target: 75,
      unit: `% ready`,
      evidence: `Career readiness ${e.readiness || 0}%`,
    }),
  },
  {
    key: `car_ready_90`,
    category: `Career`,
    title: `Ready for anything`,
    description: `There is nothing left on your career checklist that you haven't done.`,
    measure: (e) => ({
      current: e.readiness || 0,
      target: 90,
      unit: `% ready`,
      evidence: `Career readiness ${e.readiness || 0}%`,
    }),
  },
  {
    key: `hea_fitness_month`,
    category: `Health`,
    title: `A month of showing up`,
    description: `Four straight weeks of training three times a week — through the tired weeks as well as the good ones.`,
    measure: (e) => {
      let t = Ua(e.workoutLog, e.today, 4, 3);
      return {
        current: t,
        target: 4,
        unit: `weeks`,
        evidence: `${t} consecutive ${t === 1 ? `week` : `weeks`} with 3+ sessions`,
      };
    },
  },
  {
    key: `hea_fitness_term`,
    category: `Health`,
    title: `Fitness that stuck`,
    description: `Twelve unbroken weeks of training. This stopped being something you were trying a long time ago.`,
    measure: (e) => {
      let t = Ua(e.workoutLog, e.today, 12, 3);
      return {
        current: t,
        target: 12,
        unit: `weeks`,
        evidence: `${t} consecutive ${t === 1 ? `week` : `weeks`} with 3+ sessions`,
      };
    },
  },
  {
    key: `hea_50_sessions`,
    category: `Health`,
    title: `Fifty sessions in`,
    description: `Fifty workouts logged. Whatever shape you were in when you started, you aren't in it now.`,
    measure: (e) => ({
      current: e.workoutLog.length,
      target: 50,
      unit: `sessions`,
      evidence: `${e.workoutLog.length} sessions logged, ${Math.round(ka(e.workoutLog, (e) => e.duration || 0) / 60)} hours of training`,
    }),
  },
  {
    key: `hea_100_hours`,
    category: `Health`,
    title: `A hundred hours`,
    description: `A hundred hours of training. That is a serious investment in yourself, made in twenty-minute pieces.`,
    measure: (e) => {
      let t = Math.round(ka(e.workoutLog, (e) => e.duration || 0) / 60);
      return {
        current: t,
        target: 100,
        unit: `hours`,
        evidence: `${t} hours across ${e.workoutLog.length} sessions`,
      };
    },
  },
  {
    key: `hea_protein`,
    category: `Health`,
    title: `You fed the work`,
    description: `Thirty days where you hit your protein target. Training only counts if you eat like you mean it.`,
    measure: (e) => {
      let t = Wa(e.foodLog, e.healthStats?.proteinGoal || 150);
      return {
        current: t,
        target: 30,
        unit: `days`,
        evidence: `${t} days at or above ${e.healthStats?.proteinGoal || 150}g protein`,
      };
    },
  },
  {
    key: `hea_food_month`,
    category: `Health`,
    title: `An honest month of eating`,
    description: `A month where you wrote down what you actually ate — including the days you'd rather not have.`,
    measure: (e) => {
      let t = Oa(e.foodLog.map((e) => Ta(e.date))).filter((t) => Da(t, e.today, 45)).length;
      return {
        current: t,
        target: 25,
        unit: `days`,
        evidence: `${t} days of food logged in the last 6 weeks`,
      };
    },
  },
  {
    key: `hea_journal`,
    category: `Health`,
    title: `You kept checking in`,
    description: `Journal entries across eight different weeks. Noticing how you're doing is what stops a bad week becoming a bad term.`,
    measure: (e) => {
      let t = Oa(
        (e.journalEntries || []).map((e) => {
          let t = new Date(e.date);
          return new Date(t.getTime() - ((t.getDay() + 6) % 7) * Ca).toISOString().slice(0, 10);
        }),
      ).length;
      return {
        current: t,
        target: 8,
        unit: `weeks`,
        evidence: `${(e.journalEntries || []).length} entries across ${t} ${t === 1 ? `week` : `weeks`}`,
      };
    },
  },
  {
    key: `hea_balanced`,
    category: `Health`,
    title: `You held it all together`,
    description: `A week where you trained three times, got through your study plan, and stayed inside your budget. Most students manage one of the three.`,
    measure: (e) => {
      let t = e.workoutLog.filter((t) => Da(t.date, e.today, 7)).length >= 3,
        n =
          ka(
            Object.entries(e.customStudyTasks || {}).filter(([t]) => Da(t, e.today, 7)),
            ([, e]) => (e || []).filter((e) => e.done).length,
          ) >= 3,
        r = ka(
          e.transactions.filter((t) => t.amount < 0 && Da(t.date, e.today, 7)),
          (e) => Math.abs(e.amount),
        ),
        i = e.weeklyLimit > 0 && r <= e.weeklyLimit;
      return {
        current: [t, n, i].filter(Boolean).length,
        target: 3,
        unit: `this week`,
        evidence: `This week — training ${t ? `✓` : `✗`}, study plan ${n ? `✓` : `✗`}, budget ${i ? `✓` : `✗`}`,
      };
    },
  },
  {
    key: `hab_30`,
    category: `Habits`,
    title: `Thirty days unbroken`,
    description: `A month without missing once. The point where a habit stops taking willpower.`,
    measure: (e) => {
      let t = Math.max(0, ...e.habits.map((t) => Math.max(La(t, e.today), Ra(t)))),
        n = e.habits.find((n) => Math.max(La(n, e.today), Ra(n)) === t);
      return {
        current: t,
        target: 30,
        unit: `days`,
        evidence: t ? `Best run: ${t} days — ${n?.name}` : `No habit streak recorded yet`,
      };
    },
  },
  {
    key: `hab_100`,
    category: `Habits`,
    title: `One hundred days`,
    description: `A hundred consecutive days. Whatever this habit is, it is part of who you are now.`,
    measure: (e) => {
      let t = Math.max(0, ...e.habits.map((t) => Math.max(La(t, e.today), Ra(t))));
      return {
        current: t,
        target: 100,
        unit: `days`,
        evidence: `Longest streak: ${t} days`,
      };
    },
  },
  {
    key: `hab_quit_30`,
    category: `Habits`,
    title: `Thirty days clean`,
    description: `A month without the thing you decided to stop. Quitting is harder than starting, and you did the harder one.`,
    measure: (e) => {
      let t = e.habits.filter((e) => e.type === `bad`),
        n = t.length ? Math.max(...t.map((t) => La(t, e.today))) : 0,
        r = t.find((t) => La(t, e.today) === n);
      return {
        current: n,
        target: 30,
        unit: `days`,
        evidence: t.length
          ? `${n} days without ${r?.name?.toLowerCase()}`
          : `No habit you're trying to break is being tracked`,
      };
    },
  },
  {
    key: `hab_quit_90`,
    category: `Habits`,
    title: `Ninety days clean`,
    description: `Three months. This is the point where people stop calling it quitting and start calling it who you are.`,
    measure: (e) => {
      let t = e.habits.filter((e) => e.type === `bad`),
        n = t.length ? Math.max(...t.map((t) => La(t, e.today))) : 0;
      return {
        current: n,
        target: 90,
        unit: `days`,
        evidence: `${n} days clean`,
      };
    },
  },
  {
    key: `hab_recovery`,
    category: `Habits`,
    title: `You started again`,
    description: `You broke a streak, logged it honestly, and built two weeks back up. Getting back up is worth more than never falling.`,
    measure: (e) => {
      let t = e.habits.filter((t) => Ia(t).length > 0 && La(t, e.today) >= 14).length;
      return {
        current: t,
        target: 1,
        unit: `habits`,
        evidence: t
          ? `${t} ${t === 1 ? `habit` : `habits`} rebuilt past 14 days after a break`
          : `No rebuilt streak past 14 days yet`,
      };
    },
  },
  {
    key: `hab_score_75`,
    category: `Habits`,
    title: `Consistency champion`,
    description: `A habit score of 75 across everything you track. Not one strong habit carrying four weak ones.`,
    measure: (e) => ({
      current: e.habitScore || 0,
      target: 75,
      unit: `score`,
      evidence: `Habit score ${e.habitScore || 0} across ${e.habits.length} habits`,
    }),
  },
  {
    key: `hab_score_90`,
    category: `Habits`,
    title: `Near enough perfect`,
    description: `A habit score of 90. At this level your routine runs you, not the other way round.`,
    measure: (e) => ({
      current: e.habitScore || 0,
      target: 90,
      unit: `score`,
      evidence: `Habit score ${e.habitScore || 0}`,
    }),
  },
  {
    key: `hab_three_strong`,
    category: `Habits`,
    title: `Three habits, all holding`,
    description: `Three separate habits each kept at least 80% of the last month. This is a routine, not a resolution.`,
    measure: (e) => {
      let t = e.habits.filter((t) => za(t, e.today, 30) >= 80).length;
      return {
        current: t,
        target: 3,
        unit: `habits`,
        evidence: `${t} ${t === 1 ? `habit` : `habits`} at 80%+ over 30 days`,
      };
    },
  },
  {
    key: `hab_500`,
    category: `Habits`,
    title: `Five hundred days of effort`,
    description: `Five hundred individual days where you did the thing you said you'd do. Added up, that's most of a year.`,
    measure: (e) => {
      let t = ka(e.habits, (e) => Fa(e).length);
      return {
        current: t,
        target: 500,
        unit: `days`,
        evidence: `${t} habit days completed in total`,
      };
    },
  },
  {
    key: `jou_y1_footing`,
    category: `Journey`,
    title: `Year 1 — you found your footing`,
    description: `A budget you set, a habit that held for three weeks, and your work written down. The first year is about proving you can run your own life.`,
    year: 1,
    measure: (e) => ({
      current: [
        e.totalBudget > 0 && (e.incomeSources || []).length > 0,
        e.habits.some((t) => Math.max(La(t, e.today), Ra(t)) >= 21),
        e.assignments.length >= 3,
      ].filter(Boolean).length,
      target: 3,
      unit: `steps`,
      evidence: `Money planned, a habit held 21 days, coursework tracked`,
    }),
  },
  {
    key: `jou_y1_first_term`,
    category: `Journey`,
    title: `Year 1 — first term, handled`,
    description: `Assignments in and a month inside your budget. You got through the part where most people are still finding the library.`,
    year: 1,
    measure: (e) => {
      let t = e.assignments.filter(Ba).length >= 3,
        n = Ma(e.transactions, e.today).some((t) => t.spent <= e.totalBudget);
      return {
        current: [t, n].filter(Boolean).length,
        target: 2,
        unit: `steps`,
        evidence: `3+ assignments submitted ${t ? `✓` : `✗`}, a month inside budget ${n ? `✓` : `✗`}`,
      };
    },
  },
  {
    key: `jou_y2_organised`,
    category: `Journey`,
    title: `Year 2 — properly organised`,
    description: `Marks that count, a routine that holds, and money that behaves. Second year is when it starts to matter, and you were ready for it.`,
    year: 2,
    measure: (e) => ({
      current: [
        (e.classification?.weightedAvg || 0) >= 60,
        (e.habitScore || 0) >= 60,
        Na(Ma(e.transactions, e.today), e.totalBudget) >= 2,
      ].filter(Boolean).length,
      target: 3,
      unit: `steps`,
      evidence: `Average ${(e.classification?.weightedAvg || 0).toFixed(0)}%, habit score ${e.habitScore || 0}, budget run ${Na(Ma(e.transactions, e.today), e.totalBudget)} months`,
    }),
  },
  {
    key: `jou_y2_career_started`,
    category: `Journey`,
    title: `Year 2 — career work started`,
    description: `A finished CV and a real interview, in the year most students are still telling themselves there's time.`,
    year: 2,
    measure: (e) => ({
      current: [e.cvChecklist.every((e) => e.done), e.placements.length >= 1].filter(Boolean)
        .length,
      target: 2,
      unit: `steps`,
      evidence: `CV ${e.cvChecklist.filter((e) => e.done).length}/${e.cvChecklist.length}, ${e.placements.length} interviews logged`,
    }),
  },
  {
    key: `jou_y3_professional`,
    category: `Journey`,
    title: `Year 3 — on a professional footing`,
    description: `Interviews behind you, experience written up, and a profile that stands on its own. You're not a student applying any more — you're a candidate.`,
    year: 3,
    measure: (e) => ({
      current: [
        e.placements.filter((e) => e.interviewCompleted).length >= 3,
        e.experienceItems.filter((e) => (e.skills || []).length >= 3).length >= 3,
        (e.readiness || 0) >= 75,
      ].filter(Boolean).length,
      target: 3,
      unit: `steps`,
      evidence: `${e.placements.filter((e) => e.interviewCompleted).length} interviews, ${e.experienceItems.length} experience entries, ${e.readiness || 0}% ready`,
    }),
  },
  {
    key: `jou_y3_systems`,
    category: `Journey`,
    title: `Year 3 — systems that run themselves`,
    description: `Study, money and health all holding at once, in the hardest year to hold anything. This is what everything before it was for.`,
    year: 3,
    measure: (e) => ({
      current: [
        Ha(e.customStudyTasks, 3) >= 8,
        Na(Ma(e.transactions, e.today), e.totalBudget) >= 3,
        Ua(e.workoutLog, e.today, 8, 2) >= 8,
      ].filter(Boolean).length,
      target: 3,
      unit: `steps`,
      evidence: `Study weeks, budget months and training weeks all sustained together`,
    }),
  },
  {
    key: `jou_y4_final_stretch`,
    category: `Journey`,
    title: `Year 4 — the final stretch`,
    description: `The heaviest workload of your degree, and you kept it planned rather than survived it.`,
    year: 4,
    measure: (e) => ({
      current: [
        e.assignments.filter((t) => Ba(t) && t.dueDate >= e.today).length >= 3,
        Ha(e.customStudyTasks, 3) >= 12,
      ].filter(Boolean).length,
      target: 2,
      unit: `steps`,
      evidence: `${e.assignments.filter((t) => Ba(t) && t.dueDate >= e.today).length} submitted early, ${Ha(e.customStudyTasks, 3)} consistent study weeks`,
    }),
  },
  {
    key: `jou_y4_graduate`,
    category: `Journey`,
    title: `Year 4 — ready to graduate`,
    description: `A 2:1 or better and a career profile ready to send. You are walking out of here with both halves of it.`,
    year: 4,
    measure: (e) => ({
      current: [(e.classification?.weightedAvg || 0) >= 60, (e.readiness || 0) >= 85].filter(
        Boolean,
      ).length,
      target: 2,
      unit: `steps`,
      evidence: `${(e.classification?.weightedAvg || 0).toFixed(0)}% average, ${e.readiness || 0}% career readiness`,
    }),
  },
  {
    key: `fin_needs_discipline`,
    category: `Finance`,
    title: `Essentials only, for a month`,
    description: `A month where the things you had to buy stayed inside what you'd set aside for them. Rent, food and travel are the hardest part of a budget to hold.`,
    measure: (e) => {
      let t = Ma(e.transactions, e.today).filter((t) => t.spent <= e.totalBudget * 0.8).length;
      return {
        current: t,
        target: 1,
        unit: `months`,
        evidence: `${t} completed ${t === 1 ? `month` : `months`} under 80% of budget`,
      };
    },
  },
  {
    key: `fin_six_months`,
    category: `Finance`,
    title: `Half a year of your own records`,
    description: `Six different months of spending, written down as it happened. This is the record most people wish they had and never kept.`,
    measure: (e) => {
      let t = Oa(e.transactions.map((e) => wa(e.date))).length;
      return {
        current: t,
        target: 6,
        unit: `months`,
        evidence: `${t} months recorded`,
      };
    },
  },
  {
    key: `fin_income_mapped`,
    category: `Finance`,
    title: `You know where the money comes from`,
    description: `Every source of income logged with its own date and amount, so the next payment is never a guess.`,
    measure: (e) => {
      let t = (e.incomeSources || []).length;
      return {
        current: t,
        target: 2,
        unit: `sources`,
        evidence: `${t} income ${t === 1 ? `source` : `sources`} tracked`,
      };
    },
  },
  {
    key: `fin_saved_1000`,
    category: `Finance`,
    title: `A thousand pounds`,
    description: `Four figures saved on a student income. Very few students ever see this number in their own account.`,
    measure: (e) => {
      let t = Math.round(ka(e.savingsGoals || [], (e) => e.current));
      return {
        current: t,
        target: 1e3,
        unit: `£`,
        evidence: `£${t} saved`,
      };
    },
  },
  {
    key: `fin_three_goals`,
    category: `Finance`,
    title: `Three targets, three times`,
    description: `Three savings goals set and reached. At this point saving isn't an effort you make, it's how your money works.`,
    measure: (e) => {
      let t = (e.savingsGoals || []).filter((e) => e.current >= e.target && e.target > 0).length;
      return {
        current: t,
        target: 3,
        unit: `goals`,
        evidence: `${t} goals reached`,
      };
    },
  },
  {
    key: `fin_two_clean_weeks`,
    category: `Finance`,
    title: `A fortnight of nothing wasted`,
    description: `Fourteen days where every pound went on something you actually needed.`,
    measure: (e) => {
      let t = Pa(e.transactions, e.wantsCategories, Ea(e.today, 14), e.today),
        n = e.transactions.some((t) => Da(t.date, e.today, 14));
      return {
        current: n && t === 0 ? 1 : 0,
        target: 1,
        unit: `fortnights`,
        evidence: n
          ? `£${t.toFixed(0)} of non-essential spending in the last 14 days`
          : `Not enough recorded spending yet`,
      };
    },
  },
  {
    key: `fin_halved_wants`,
    category: `Finance`,
    title: `You halved it`,
    description: `Non-essential spending cut in half against the month before. That is not tightening up — that is a different set of habits.`,
    measure: (e) => {
      let t = Pa(e.transactions, e.wantsCategories, Ea(e.today, 30), e.today),
        n = Pa(e.transactions, e.wantsCategories, Ea(e.today, 60), Ea(e.today, 30)),
        r = n > 0 ? Math.round(((n - t) / n) * 100) : 0;
      return {
        current: Math.max(0, r),
        target: 50,
        unit: `% lower`,
        evidence:
          n > 0
            ? `£${t.toFixed(0)} vs £${n.toFixed(0)} the month before`
            : `Not enough history to compare`,
      };
    },
  },
  {
    key: `acad_first_70`,
    category: `Academics`,
    title: `Your first First`,
    description: `A single piece of work marked at 70 or above. Whatever else happens, you know the standard is reachable.`,
    measure: (e) => {
      let t = Va(e.moduleDetails),
        n = t.length ? Math.max(...t.map((e) => e.score)) : 0;
      return {
        current: Math.round(n),
        target: 70,
        unit: `%`,
        evidence: t.length ? `Best mark so far: ${Math.round(n)}%` : `No graded work yet`,
      };
    },
  },
  {
    key: `acad_first_80`,
    category: `Academics`,
    title: `Eighty`,
    description: `A mark in the eighties. In most UK degrees that is close to the ceiling of what's awarded.`,
    measure: (e) => {
      let t = Va(e.moduleDetails),
        n = t.length ? Math.max(...t.map((e) => e.score)) : 0;
      return {
        current: Math.round(n),
        target: 80,
        unit: `%`,
        evidence: t.length ? `Best mark: ${Math.round(n)}%` : `No graded work yet`,
      };
    },
  },
  {
    key: `acad_no_late`,
    category: `Academics`,
    title: `Nothing handed in late`,
    description: `Five or more assignments, none of them past the deadline. Reliability is a grade in itself.`,
    measure: (e) => {
      let t = e.assignments.filter(Ba);
      return {
        current:
          t.filter((t) => t.dueDate < e.today && !t.stages?.Submission).length === 0 ? t.length : 0,
        target: 5,
        unit: `assignments`,
        evidence: `${t.length} submitted, ${e.assignments.filter((t) => !Ba(t) && t.dueDate < e.today).length} overdue`,
      };
    },
  },
  {
    key: `acad_every_assessment`,
    category: `Academics`,
    title: `Every mark, written down`,
    description: `Every assessment across every module recorded with its weight. You always know exactly where you stand.`,
    measure: (e) => {
      let t = e.moduleDetails.filter((e) => (e.assessments || []).length > 0).length;
      return {
        current: t,
        target: Math.max(1, e.moduleDetails.length),
        unit: `modules`,
        evidence: `${t} of ${e.moduleDetails.length} modules have assessments recorded`,
      };
    },
  },
  {
    key: `acad_study_year`,
    category: `Academics`,
    title: `A year of consistency`,
    description: `Thirty separate weeks of planned, completed study. That is an entire academic year of turning up.`,
    measure: (e) => {
      let t = Ha(e.customStudyTasks, 3);
      return {
        current: t,
        target: 30,
        unit: `weeks`,
        evidence: `${t} consistent study weeks`,
      };
    },
  },
  {
    key: `acad_heavy_week`,
    category: `Academics`,
    title: `You got through the pile-up`,
    description: `A week with five or more study tasks completed. Deadline weeks are survived in advance, and this is what that looks like.`,
    measure: (e) => {
      let t = Ha(e.customStudyTasks, 5);
      return {
        current: t,
        target: 1,
        unit: `weeks`,
        evidence: `${t} ${t === 1 ? `week` : `weeks`} with 5+ tasks completed`,
      };
    },
  },
  {
    key: `acad_improving_big`,
    category: `Academics`,
    title: `A grade band better`,
    description: `Your recent marks are ten points above your earlier ones — a whole classification band of improvement.`,
    measure: (e) => {
      let t = Va(e.moduleDetails);
      if (t.length < 4) {
        return {
          current: 0,
          target: 10,
          unit: `% improvement`,
          evidence: `${t.length} graded assessments — 4 needed`,
        };
      }
      let n = Math.floor(t.length / 2),
        r = ka(t.slice(0, n), (e) => e.score) / n,
        i = ka(t.slice(-n), (e) => e.score) / n;
      return {
        current: Math.max(0, Math.round(i - r)),
        target: 10,
        unit: `% improvement`,
        evidence: `${r.toFixed(0)}% → ${i.toFixed(0)}%`,
      };
    },
  },
  {
    key: `car_five_interviews`,
    category: `Career`,
    title: `Five rooms`,
    description: `Five interviews completed. The nerves haven't gone, but they've stopped deciding how you perform.`,
    measure: (e) => {
      let t = e.placements.filter((e) => e.interviewCompleted).length;
      return {
        current: t,
        target: 5,
        unit: `interviews`,
        evidence: `${t} completed`,
      };
    },
  },
  {
    key: `car_skills_ten`,
    category: `Career`,
    title: `Ten skills, finished`,
    description: `Ten skills taken to competent. That's a profile, not a list.`,
    measure: (e) => {
      let t = [...(e.skillTracker?.technical || []), ...(e.skillTracker?.soft || [])],
        n = t.filter((e) => e.status === `Completed`).length;
      return {
        current: n,
        target: 10,
        unit: `skills`,
        evidence: `${n} of ${t.length} completed`,
      };
    },
  },
  {
    key: `car_experience_five`,
    category: `Career`,
    title: `Five things you can talk about`,
    description: `Five pieces of experience written up with evidence. You will never again be stuck for an example.`,
    measure: (e) => {
      let t = e.experienceItems.filter((e) => (e.skills || []).length >= 3).length;
      return {
        current: t,
        target: 5,
        unit: `entries`,
        evidence: `${t} entries with 3+ skills`,
      };
    },
  },
  {
    key: `car_roadmap_ahead`,
    category: `Career`,
    title: `Ahead of your year`,
    description: `Every career step for your year done, and a start made on the next one. You are early, which is where the opportunities are.`,
    measure: (e) => {
      let t = Object.values(e.roadmapChecks || {})
        .flat()
        .filter(Boolean).length;
      return {
        current: t,
        target: 8,
        unit: `steps`,
        evidence: `${t} career roadmap steps complete across all years`,
      };
    },
  },
  {
    key: `car_profile_complete`,
    category: `Career`,
    title: `A profile that stands alone`,
    description: `Skills, projects, interests and a stated goal — enough that someone could understand what you're for without meeting you.`,
    measure: (e) => {
      let t = e.careerProfile || {},
        n = [
          (t.skills || []).length > 0,
          (t.projects || []).length > 0,
          (t.interests || []).length > 0,
          !!t.goal,
        ].filter(Boolean).length;
      return {
        current: n,
        target: 4,
        unit: `sections`,
        evidence: `${n} of 4 profile sections filled in`,
      };
    },
  },
  {
    key: `hea_sleep_week`,
    category: `Health`,
    title: `A week of proper sleep`,
    description: `Seven nights averaging your target. Everything else you do gets easier from here.`,
    measure: (e) => {
      let t = (e.sleepLog || []).filter((t) => Da(t.date, e.today, 7)),
        n = t.length ? ka(t, (e) => e.hours) / t.length : 0;
      return {
        current: t.length >= 5 ? Math.round(n * 10) / 10 : 0,
        target: e.sleepGoal || 8,
        unit: `hours`,
        evidence: t.length
          ? `${n.toFixed(1)}h average across ${t.length} logged nights`
          : `No sleep logged yet`,
      };
    },
  },
  {
    key: `hea_sleep_month`,
    category: `Health`,
    title: `A month of proper sleep`,
    description: `Thirty nights logged and the average holding at target. This is the single biggest thing most students never fix.`,
    measure: (e) => {
      let t = (e.sleepLog || []).filter(
        (t) => Da(t.date, e.today, 30) && t.hours >= (e.sleepGoal || 8) - 0.5,
      );
      return {
        current: t.length,
        target: 20,
        unit: `nights`,
        evidence: `${t.length} nights at or near target in the last month`,
      };
    },
  },
  {
    key: `hea_sleep_logged_100`,
    category: `Health`,
    title: `A hundred nights recorded`,
    description: `A hundred nights of your own sleep data. You can see your patterns instead of guessing at them.`,
    measure: (e) => {
      let t = Oa((e.sleepLog || []).map((e) => e.date)).length;
      return {
        current: t,
        target: 100,
        unit: `nights`,
        evidence: `${t} nights logged`,
      };
    },
  },
  {
    key: `hea_sleep_improved`,
    category: `Health`,
    title: `You fixed your sleep`,
    description: `Your average is up 45 minutes a night on the fortnight before. Small on paper, enormous in practice.`,
    measure: (e) => {
      let t = (e.sleepLog || []).filter((t) => Da(t.date, e.today, 14)),
        n = (e.sleepLog || []).filter((t) => {
          let n = ja(t.date, e.today);
          return n >= 14 && n < 28;
        });
      if (!t.length || !n.length) {
        return {
          current: 0,
          target: 45,
          unit: `min more`,
          evidence: `Not enough nights logged to compare`,
        };
      }
      let r = Math.round(
        (ka(t, (e) => e.hours) / t.length - ka(n, (e) => e.hours) / n.length) * 60,
      );
      return {
        current: Math.max(0, r),
        target: 45,
        unit: `min more`,
        evidence: `${r >= 0 ? `+` : ``}${r} minutes a night vs the fortnight before`,
      };
    },
  },
  {
    key: `hea_no_short_nights`,
    category: `Health`,
    title: `No wrecked nights`,
    description: `Two full weeks without a night under six hours. Not perfect sleep — just no disasters.`,
    measure: (e) => {
      let t = (e.sleepLog || []).filter((t) => Da(t.date, e.today, 14)),
        n = t.filter((e) => e.hours < 6).length;
      return {
        current: +(t.length >= 10 && n === 0),
        target: 1,
        unit: `fortnights`,
        evidence: t.length
          ? `${n} ${n === 1 ? `night` : `nights`} under 6 hours in ${t.length} logged`
          : `No sleep logged yet`,
      };
    },
  },
  {
    key: `hea_200_sessions`,
    category: `Health`,
    title: `Two hundred sessions`,
    description: `Two hundred workouts logged. Across a degree, that is a different body and a different set of standards.`,
    measure: (e) => ({
      current: e.workoutLog.length,
      target: 200,
      unit: `sessions`,
      evidence: `${e.workoutLog.length} sessions logged`,
    }),
  },
  {
    key: `hea_food_100`,
    category: `Health`,
    title: `A hundred days of honest eating`,
    description: `A hundred separate days written down, including the ones you'd rather not have.`,
    measure: (e) => {
      let t = Oa(e.foodLog.map((e) => Ta(e.date))).length;
      return {
        current: t,
        target: 100,
        unit: `days`,
        evidence: `${t} days logged`,
      };
    },
  },
  {
    key: `hea_protein_100`,
    category: `Health`,
    title: `A hundred days on target`,
    description: `A hundred days where you hit your protein goal. That is what makes training show.`,
    measure: (e) => {
      let t = Wa(e.foodLog, e.healthStats?.proteinGoal || 150);
      return {
        current: t,
        target: 100,
        unit: `days`,
        evidence: `${t} days at or above target`,
      };
    },
  },
  {
    key: `hea_journal_term`,
    category: `Health`,
    title: `A term of checking in`,
    description: `Journal entries across twelve different weeks. Noticing early is what keeps a bad week from becoming a bad term.`,
    measure: (e) => {
      let t = Oa(
        (e.journalEntries || []).map((e) => {
          let t = new Date(e.date);
          return new Date(t.getTime() - ((t.getDay() + 6) % 7) * Ca).toISOString().slice(0, 10);
        }),
      ).length;
      return {
        current: t,
        target: 12,
        unit: `weeks`,
        evidence: `${t} weeks with an entry`,
      };
    },
  },
  {
    key: `hea_balanced_month`,
    category: `Health`,
    title: `Four balanced weeks`,
    description: `A month where training, study and money all held at once. Most students manage two of the three.`,
    measure: (e) => {
      let t = Ua(e.workoutLog, e.today, 4, 3),
        n = Ha(e.customStudyTasks, 3);
      return {
        current: Math.min(t, n),
        target: 4,
        unit: `weeks`,
        evidence: `${t} training weeks, ${n} study weeks`,
      };
    },
  },
  {
    key: `hab_14`,
    category: `Habits`,
    title: `Two weeks straight`,
    description: `Fourteen days without missing. This is the point most attempts die, and yours didn't.`,
    measure: (e) => {
      let t = Math.max(0, ...e.habits.map((t) => Math.max(La(t, e.today), Ra(t))));
      return {
        current: t,
        target: 14,
        unit: `days`,
        evidence: `Best run: ${t} days`,
      };
    },
  },
  {
    key: `hab_60`,
    category: `Habits`,
    title: `Two months`,
    description: `Sixty consecutive days. You are past the point where you have to think about it.`,
    measure: (e) => {
      let t = Math.max(0, ...e.habits.map((t) => Math.max(La(t, e.today), Ra(t))));
      return {
        current: t,
        target: 60,
        unit: `days`,
        evidence: `Longest streak: ${t} days`,
      };
    },
  },
  {
    key: `hab_365`,
    category: `Habits`,
    title: `A full year`,
    description: `Three hundred and sixty-five days without breaking. There is nothing left to say about this one.`,
    measure: (e) => {
      let t = Math.max(0, ...e.habits.map((t) => Math.max(La(t, e.today), Ra(t))));
      return {
        current: t,
        target: 365,
        unit: `days`,
        evidence: `Longest streak: ${t} days`,
      };
    },
  },
  {
    key: `hab_quit_180`,
    category: `Habits`,
    title: `Six months clean`,
    description: `Half a year without the thing you decided to stop. That is not quitting any more, that is who you are.`,
    measure: (e) => {
      let t = e.habits.filter((e) => e.type === `bad`),
        n = t.length ? Math.max(...t.map((t) => La(t, e.today))) : 0;
      return {
        current: n,
        target: 180,
        unit: `days`,
        evidence: `${n} days clean`,
      };
    },
  },
  {
    key: `hab_two_quit`,
    category: `Habits`,
    title: `Two things you stopped`,
    description: `Two separate bad habits held at thirty days or more. Breaking one is hard; breaking two says something about you.`,
    measure: (e) => {
      let t = e.habits.filter((t) => t.type === `bad` && La(t, e.today) >= 30).length;
      return {
        current: t,
        target: 2,
        unit: `habits`,
        evidence: `${t} bad ${t === 1 ? `habit` : `habits`} past 30 days clean`,
      };
    },
  },
  {
    key: `hab_1000`,
    category: `Habits`,
    title: `A thousand days of effort`,
    description: `A thousand individual days where you did what you said you would. Counted together, that's most of three years.`,
    measure: (e) => {
      let t = ka(e.habits, (e) => Fa(e).length);
      return {
        current: t,
        target: 1e3,
        unit: `days`,
        evidence: `${t} habit days in total`,
      };
    },
  },
  {
    key: `hab_five_strong`,
    category: `Habits`,
    title: `Five habits, all holding`,
    description: `Five separate habits each kept at 80% of the last month. That is a life with a shape to it.`,
    measure: (e) => {
      let t = e.habits.filter((t) => za(t, e.today, 30) >= 80).length;
      return {
        current: t,
        target: 5,
        unit: `habits`,
        evidence: `${t} habits at 80%+ over 30 days`,
      };
    },
  },
  {
    key: `hab_recovery_twice`,
    category: `Habits`,
    title: `You started again, twice`,
    description: `Two habits broken, logged honestly, and rebuilt past two weeks. Getting back up repeatedly is rarer than never falling.`,
    measure: (e) => {
      let t = e.habits.filter((t) => Ia(t).length > 0 && La(t, e.today) >= 14).length;
      return {
        current: t,
        target: 2,
        unit: `habits`,
        evidence: `${t} rebuilt past 14 days`,
      };
    },
  },
  {
    key: `res_five`,
    category: `Journey`,
    title: `You went looking for answers`,
    description: `Five guides read through. Knowing where to find out is most of being an adult.`,
    measure: (e) => {
      let t = Object.values(e.resourceProgress || {}).filter((e) => e.done).length;
      return {
        current: t,
        target: 5,
        unit: `guides`,
        evidence: `${t} guides completed`,
      };
    },
  },
  {
    key: `res_twenty`,
    category: `Journey`,
    title: `Twenty guides deep`,
    description: `Twenty guides read. Between them they cover most of what nobody tells you about university.`,
    measure: (e) => {
      let t = Object.values(e.resourceProgress || {}).filter((e) => e.done).length;
      return {
        current: t,
        target: 20,
        unit: `guides`,
        evidence: `${t} guides completed`,
      };
    },
  },
  {
    key: `res_checklists`,
    category: `Journey`,
    title: `You acted on what you read`,
    description: `Ten action checklists finished. Reading is easy; the checklist is where it turns into something.`,
    measure: (e) => {
      let t = Object.values(e.resourceProgress || {}).filter(
        (e) => (e.checked || []).length >= 3,
      ).length;
      return {
        current: t,
        target: 10,
        unit: `checklists`,
        evidence: `${t} checklists with 3+ items done`,
      };
    },
  },
  {
    key: `fin_no_spend_20`,
    category: `Finance`,
    title: `Twenty quiet days`,
    description: `Twenty days in the last three months where nothing left your account at all.`,
    measure: (e) => {
      let t = e.transactions.filter((t) => t.amount < 0 && Da(t.date, e.today, 90)),
        n = Oa(t.map((e) => Ta(e.date)));
      if (t.length < 30) {
        return {
          current: 0,
          target: 20,
          unit: `days`,
          evidence: `${t.length} of 30 tracked purchases needed first`,
        };
      }
      let r = Math.max(0, 90 - n.length);
      return {
        current: r,
        target: 20,
        unit: `days`,
        evidence: `${r} no-spend days in the last 90`,
      };
    },
  },
  {
    key: `fin_categories_10`,
    category: `Finance`,
    title: `You know where it all goes`,
    description: `Spending logged across ten different categories. Nothing lumped into "other" because it was easier.`,
    measure: (e) => {
      let t = Oa(e.transactions.filter((e) => e.amount < 0).map((e) => e.category)).length;
      return {
        current: t,
        target: 10,
        unit: `categories`,
        evidence: `${t} categories with real spending in them`,
      };
    },
  },
  {
    key: `fin_student_finance_mapped`,
    category: `Finance`,
    title: `Every instalment accounted for`,
    description: `All three student finance payments written down before they landed, not after.`,
    measure: (e) => {
      let t = (e.studentFinancePayments || []).length;
      return {
        current: t,
        target: 3,
        unit: `payments`,
        evidence: `${t} expected ${t === 1 ? `payment` : `payments`} recorded`,
      };
    },
  },
  {
    key: `fin_year_records`,
    category: `Finance`,
    title: `A full year of your own records`,
    description: `Twelve completed months of spending, all of it entered by you. Most people can't account for last week.`,
    measure: (e) => {
      let t = Ma(e.transactions, e.today).length;
      return {
        current: t,
        target: 12,
        unit: `months`,
        evidence: `${t} completed months on record`,
      };
    },
  },
  {
    key: `fin_month_clean`,
    category: `Finance`,
    title: `A month with nothing wasted`,
    description: `Thirty days without a single impulse purchase from your wants categories.`,
    measure: (e) => {
      let t = e.transactions.filter((t) => t.amount < 0 && Da(t.date, e.today, 30)).length;
      if (t < 15) {
        return {
          current: 0,
          target: 30,
          unit: `days`,
          evidence: `${t} of 15 tracked purchases needed first`,
        };
      }
      let n = Pa(e.transactions, e.wantsCategories || [], Ea(e.today, 30), e.today);
      return {
        current: n === 0 ? 30 : 0,
        target: 30,
        unit: `days`,
        evidence:
          n === 0 ? `30 days, nothing on wants` : `£${n.toFixed(2)} on wants in the last 30 days`,
      };
    },
  },
  {
    key: `fin_two_income`,
    category: `Finance`,
    title: `More than one way in`,
    description: `Two income sources mapped — a job, a bursary or family money alongside the loan.`,
    measure: (e) => {
      let t = (e.incomeSources || []).length;
      return {
        current: t,
        target: 2,
        unit: `sources`,
        evidence: `${t} income ${t === 1 ? `source` : `sources`} tracked`,
      };
    },
  },
  {
    key: `fin_bills_ten`,
    category: `Finance`,
    title: `The whole standing bill`,
    description: `Ten recurring payments written down. The full picture of what leaves before you've decided anything.`,
    measure: (e) => {
      let t = (e.bills || []).length;
      return {
        current: t,
        target: 10,
        unit: `bills`,
        evidence: `${t} recurring payments tracked`,
      };
    },
  },
  {
    key: `fin_goal_five`,
    category: `Finance`,
    title: `Five things saved for`,
    description: `Five savings goals reached. Not luck — the same thing done five times.`,
    measure: (e) => {
      let t = (e.savingsGoals || []).filter((e) => e.target > 0 && e.current >= e.target).length;
      return {
        current: t,
        target: 5,
        unit: `goals`,
        evidence: `${t} goals reached`,
      };
    },
  },
  {
    key: `fin_saved_2500`,
    category: `Finance`,
    title: `Two and a half thousand`,
    description: `£2,500 put aside across your goals. That is a deposit, or a summer, or a very bad month absorbed without panic.`,
    measure: (e) => {
      let t = Math.round(ka(e.savingsGoals || [], (e) => e.current));
      return {
        current: t,
        target: 2500,
        unit: `£`,
        evidence: `£${t} saved across your goals`,
      };
    },
  },
  {
    key: `fin_cheapest_month`,
    category: `Finance`,
    title: `Your best month beat your worst`,
    description: `Your cheapest completed month came in at least a quarter below your dearest. You found the difference and kept it.`,
    measure: (e) => {
      let t = Ma(e.transactions, e.today);
      if (t.length < 3) {
        return {
          current: 0,
          target: 25,
          unit: `%`,
          evidence: `${t.length} of 3 months needed`,
        };
      }
      let n = t.map((e) => e.spent),
        r = Math.min(...n),
        i = Math.max(...n);
      return {
        current: i > 0 ? Math.round(((i - r) / i) * 100) : 0,
        target: 25,
        unit: `%`,
        evidence: `Cheapest month £${r.toFixed(0)} against £${i.toFixed(0)}`,
      };
    },
  },
  {
    key: `acad_submitted_25`,
    category: `Academics`,
    title: `Twenty-five pieces of work`,
    description: `Twenty-five assignments carried to submission. That is most of a degree's worth of finishing.`,
    measure: (e) => {
      let t = e.assignments.filter(Ba).length;
      return {
        current: t,
        target: 25,
        unit: `assignments`,
        evidence: `${t} assignments submitted`,
      };
    },
  },
  {
    key: `acad_submitted_50`,
    category: `Academics`,
    title: `Fifty, start to finish`,
    description: `Fifty assignments submitted. At this point finishing things is simply what you do.`,
    measure: (e) => {
      let t = e.assignments.filter(Ba).length;
      return {
        current: t,
        target: 50,
        unit: `assignments`,
        evidence: `${t} assignments submitted`,
      };
    },
  },
  {
    key: `acad_modules_5`,
    category: `Academics`,
    title: `Five modules mapped`,
    description: `Five modules with their assessments written down, so no weighting has ever taken you by surprise.`,
    measure: (e) => {
      let t = (e.moduleDetails || []).filter((e) => (e.assessments || []).length > 0).length;
      return {
        current: t,
        target: 5,
        unit: `modules`,
        evidence: `${t} modules with assessments recorded`,
      };
    },
  },
  {
    key: `acad_modules_10`,
    category: `Academics`,
    title: `Ten modules mapped`,
    description: `Ten modules fully written up. A complete record of what you studied and what each piece was worth.`,
    measure: (e) => {
      let t = (e.moduleDetails || []).filter((e) => (e.assessments || []).length > 0).length;
      return {
        current: t,
        target: 10,
        unit: `modules`,
        evidence: `${t} modules with assessments recorded`,
      };
    },
  },
  {
    key: `acad_module_full_weight`,
    category: `Academics`,
    title: `A module accounted for to the last percent`,
    description: `One module where the assessments add up to the full 100%. Nothing missing, nothing guessed.`,
    measure: (e) => {
      let t = (e.moduleDetails || []).filter(
        (e) => ka(e.assessments || [], (e) => e.weight || 0) >= 100,
      ).length;
      return {
        current: t,
        target: 1,
        unit: `modules`,
        evidence: t
          ? `${t} ${t === 1 ? `module` : `modules`} fully weighted`
          : `No module reaches 100% yet`,
      };
    },
  },
  {
    key: `acad_every_stage_10`,
    category: `Academics`,
    title: `Ten done properly`,
    description: `Ten assignments where every stage was worked through, not just the submission ticked at the end.`,
    measure: (e) => {
      let t = e.assignments.filter(
        (e) =>
          e.stages && Object.keys(e.stages).length > 0 && Object.values(e.stages).every(Boolean),
      ).length;
      return {
        current: t,
        target: 10,
        unit: `assignments`,
        evidence: `${t} with every stage completed`,
      };
    },
  },
  {
    key: `acad_early_5`,
    category: `Academics`,
    title: `Early five times over`,
    description: `Five assignments finished before the deadline rather than against it.`,
    measure: (e) => {
      let t = e.assignments.filter((t) => Ba(t) && t.dueDate && ja(t.dueDate, e.today) < 0).length;
      return {
        current: t,
        target: 5,
        unit: `assignments`,
        evidence: `${t} submitted ahead of the deadline`,
      };
    },
  },
  {
    key: `acad_avg_60`,
    category: `Academics`,
    title: `A 2:1 average, module by module`,
    description: `Sixty per cent or better averaged across every module you've been graded in.`,
    measure: (e) => {
      let t = (e.moduleAverages || []).map((e) => e.currentAvg).filter((e) => typeof e == `number`),
        n = t.length ? Math.round(ka(t) / t.length) : 0;
      return {
        current: n,
        target: 60,
        unit: `%`,
        evidence: t.length ? `${n}% across ${t.length} graded modules` : `No graded modules yet`,
      };
    },
  },
  {
    key: `acad_avg_70`,
    category: `Academics`,
    title: `A First, averaged`,
    description: `Seventy per cent or better across every module you've been graded in. Sustained, not a single good week.`,
    measure: (e) => {
      let t = (e.moduleAverages || []).map((e) => e.currentAvg).filter((e) => typeof e == `number`),
        n = t.length ? Math.round(ka(t) / t.length) : 0;
      return {
        current: n,
        target: 70,
        unit: `%`,
        evidence: t.length ? `${n}% across ${t.length} graded modules` : `No graded modules yet`,
      };
    },
  },
  {
    key: `acad_study_tasks_100`,
    category: `Academics`,
    title: `A hundred study sessions planned and done`,
    description: `A hundred tasks written into your own study plan and ticked off it.`,
    measure: (e) => {
      let t = ka(
        Object.values(e.customStudyTasks || {}),
        (e) => (e || []).filter((e) => e.done).length,
      );
      return {
        current: t,
        target: 100,
        unit: `tasks`,
        evidence: `${t} planned study tasks completed`,
      };
    },
  },
  {
    key: `car_ten_interviews`,
    category: `Career`,
    title: `Ten rooms`,
    description: `Ten interviews logged. Nerves stop being the main event somewhere around here.`,
    measure: (e) => {
      let t = (e.placements || []).filter((e) => e.interviewDate).length;
      return {
        current: t,
        target: 10,
        unit: `interviews`,
        evidence: `${t} interviews recorded`,
      };
    },
  },
  {
    key: `car_interviews_done_5`,
    category: `Career`,
    title: `Five you actually walked into`,
    description: `Five interviews marked as done — not five booked and dreaded, five sat.`,
    measure: (e) => {
      let t = (e.placements || []).filter((e) => e.interviewCompleted).length;
      return {
        current: t,
        target: 5,
        unit: `interviews`,
        evidence: `${t} interviews completed`,
      };
    },
  },
  {
    key: `car_interview_notes_5`,
    category: `Career`,
    title: `You wrote it down afterwards`,
    description: `Notes kept on five interviews. The questions repeat, and the students who write them down stop being surprised.`,
    measure: (e) => {
      let t = (e.placements || []).filter(
        (e) => (e.interviewNotes || ``).trim().length > 20,
      ).length;
      return {
        current: t,
        target: 5,
        unit: `interviews`,
        evidence: `${t} interviews with real notes`,
      };
    },
  },
  {
    key: `car_experience_ten`,
    category: `Career`,
    title: `Ten things you can talk about`,
    description: `Ten activities written up properly. Enough that you can pick the right one for the question.`,
    measure: (e) => {
      let t = (e.experienceItems || []).length;
      return {
        current: t,
        target: 10,
        unit: `activities`,
        evidence: `${t} experiences written up`,
      };
    },
  },
  {
    key: `car_skills_both_sides`,
    category: `Career`,
    title: `Both halves of the job`,
    description: `Three technical skills and three soft skills finished. Employers ask about both, and most students only work on one.`,
    measure: (e) => {
      let t = (e) => (e || []).filter((e) => e.status === `Completed`).length,
        n = t(e.skillTracker?.technical),
        r = t(e.skillTracker?.soft);
      return {
        current: Math.min(n, r),
        target: 3,
        unit: `of each`,
        evidence: `${n} technical and ${r} soft skills completed`,
      };
    },
  },
  {
    key: `car_prep_full`,
    category: `Career`,
    title: `Nothing left to prepare`,
    description: `Every item on the interview prep list finished. You've done the work the night before is for.`,
    measure: (e) => {
      let t = Math.round(e.interviewPrepPct || 0);
      return {
        current: t,
        target: 100,
        unit: `%`,
        evidence: `${t}% of interview prep complete`,
      };
    },
  },
  {
    key: `car_roadmap_all`,
    category: `Career`,
    title: `The whole roadmap`,
    description: `Every step of the career roadmap ticked, across every year of it.`,
    measure: (e) => {
      let t = Object.values(e.roadmapChecks || {}).filter(Boolean).length;
      return {
        current: t,
        target: 16,
        unit: `steps`,
        evidence: `${t} roadmap steps completed`,
      };
    },
  },
  {
    key: `car_ready_100`,
    category: `Career`,
    title: `Nothing left on the list`,
    description: `Career readiness at 100%. Every part of it — profile, CV, skills, experience, prep — done.`,
    measure: (e) => {
      let t = Math.round(e.readiness || 0);
      return {
        current: t,
        target: 100,
        unit: `%`,
        evidence: `${t}% career readiness`,
      };
    },
  },
  {
    key: `hea_sleep_logged_365`,
    category: `Health`,
    title: `A year of nights`,
    description: `Three hundred and sixty-five nights recorded. You know what your sleep actually looks like, not what you assume.`,
    measure: (e) => {
      let t = (e.sleepLog || []).length;
      return {
        current: t,
        target: 365,
        unit: `nights`,
        evidence: `${t} nights logged`,
      };
    },
  },
  {
    key: `hea_sleep_debt_clear`,
    category: `Health`,
    title: `No sleep debt`,
    description: `Your last seven nights averaged at or above your own target. Rare, and worth noticing.`,
    measure: (e) => {
      let t = (e.sleepLog || []).filter((t) => Da(t.date, e.today, 7)),
        n = t.length ? ka(t, (e) => e.hours) / t.length : 0;
      return {
        current: Math.round(n * 10),
        target: Math.round((e.sleepGoal || 7) * 10),
        unit: `h×10`,
        evidence: t.length
          ? `${n.toFixed(1)}h average against a ${e.sleepGoal || 7}h target`
          : `No nights logged this week`,
      };
    },
  },
  {
    key: `hea_sleep_recovery_20`,
    category: `Health`,
    title: `Twenty proper nights`,
    description: `Twenty nights of eight hours or more. Not luck — twenty separate decisions to stop.`,
    measure: (e) => {
      let t = (e.sleepLog || []).filter((e) => e.hours >= 8).length;
      return {
        current: t,
        target: 20,
        unit: `nights`,
        evidence: `${t} nights of 8 hours or more`,
      };
    },
  },
  {
    key: `hea_early_nights_30`,
    category: `Health`,
    title: `Thirty early nights`,
    description: `Thirty nights in bed before eleven. The single change that moves most student mornings.`,
    measure: (e) => {
      let t = (e.sleepLog || []).filter(
        (e) => e.bedtime && e.bedtime < `23:00` && e.bedtime > `18:00`,
      ).length;
      return {
        current: t,
        target: 30,
        unit: `nights`,
        evidence: `${t} nights with a pre-11pm bedtime`,
      };
    },
  },
  {
    key: `hea_sleep_consistent_30`,
    category: `Health`,
    title: `A bedtime that holds`,
    description: `Thirty nights within an hour of the same bedtime. Consistency matters more than the hour you pick.`,
    measure: (e) => {
      let t = (e.sleepLog || [])
        .filter((e) => e.bedtime)
        .map((e) => {
          let [t, n] = e.bedtime.split(`:`).map(Number);
          return (t < 12 ? t + 24 : t) * 60 + n;
        });
      if (!t.length) {
        return {
          current: 0,
          target: 30,
          unit: `nights`,
          evidence: `No bedtimes recorded yet`,
        };
      }
      let n = [...t].sort((e, t) => e - t)[Math.floor(t.length / 2)],
        r = t.filter((e) => Math.abs(e - n) <= 60).length;
      return {
        current: r,
        target: 30,
        unit: `nights`,
        evidence: `${r} nights within an hour of your usual`,
      };
    },
  },
  {
    key: `hea_workout_variety`,
    category: `Health`,
    title: `More than one way to move`,
    description: `Five different kinds of exercise logged. Variety is what stops training becoming a chore you drop.`,
    measure: (e) => {
      let t = Oa(
        (e.workoutLog || [])
          .map((e) =>
            String(e.type || ``)
              .split(`—`)[0]
              .trim(),
          )
          .filter(Boolean),
      ).length;
      return {
        current: t,
        target: 5,
        unit: `types`,
        evidence: `${t} different kinds of session`,
      };
    },
  },
  {
    key: `hea_500_hours`,
    category: `Health`,
    title: `Five hundred hours`,
    description: `Five hundred hours of training. That is a different body from the one you started with.`,
    measure: (e) => {
      let t = Math.round(ka(e.workoutLog || [], (e) => (e.duration || 0) / 60));
      return {
        current: t,
        target: 500,
        unit: `hours`,
        evidence: `${t} hours trained`,
      };
    },
  },
  {
    key: `hea_train_12_weeks`,
    category: `Health`,
    title: `Twelve weeks without a gap`,
    description: `Twelve consecutive weeks with at least one session in each. The weeks you didn't feel like it are the ones that count.`,
    measure: (e) => {
      let t = Oa(
          (e.workoutLog || []).map((t) =>
            Math.floor((new Date(e.today) - new Date(Ta(t.date))) / (7 * Ca)),
          ),
        ),
        n = 0;
      for (let e = 0; e < 60; e++) {
        if (t.includes(e)) {
          n += 1;
        } else if (e > 0) {
          break;
        }
      }
      return {
        current: n,
        target: 12,
        unit: `weeks`,
        evidence: `${n} consecutive weeks with a session`,
      };
    },
  },
  {
    key: `hea_journal_100`,
    category: `Health`,
    title: `A hundred entries`,
    description: `A hundred journal entries. A record of the year that isn't just grades and money.`,
    measure: (e) => {
      let t = (e.journalEntries || []).length;
      return {
        current: t,
        target: 100,
        unit: `entries`,
        evidence: `${t} journal entries written`,
      };
    },
  },
  {
    key: `hea_food_365`,
    category: `Health`,
    title: `A year of honest eating`,
    description: `Three hundred and sixty-five days with food logged. Nothing skipped because it was a bad day.`,
    measure: (e) => {
      let t = Oa((e.foodLog || []).map((e) => Ta(e.date))).length;
      return {
        current: t,
        target: 365,
        unit: `days`,
        evidence: `${t} days with meals logged`,
      };
    },
  },
  {
    key: `hea_meals_1000`,
    category: `Health`,
    title: `A thousand meals`,
    description: `A thousand individual entries. Whatever else changed, you kept writing it down.`,
    measure: (e) => {
      let t = (e.foodLog || []).length;
      return {
        current: t,
        target: 1e3,
        unit: `entries`,
        evidence: `${t} meals and snacks logged`,
      };
    },
  },
  {
    key: `hea_calorie_goal_30`,
    category: `Health`,
    title: `Thirty days on target`,
    description: `Thirty days where what you ate came within reach of your own calorie goal — over or under, but not miles out.`,
    measure: (e) => {
      let t = e.healthStats?.calorieGoal || 0;
      if (!t) {
        return {
          current: 0,
          target: 30,
          unit: `days`,
          evidence: `No calorie goal set`,
        };
      }
      let n = {};
      (e.foodLog || []).forEach((e) => {
        let t = Ta(e.date);
        n[t] = (n[t] || 0) + (e.calories || 0);
      });
      let r = Object.values(n).filter((e) => Math.abs(e - t) <= t * 0.15).length;
      return {
        current: r,
        target: 30,
        unit: `days`,
        evidence: `${r} days within 15% of your ${t} kcal goal`,
      };
    },
  },
  {
    key: `hab_180`,
    category: `Habits`,
    title: `Six months unbroken`,
    description: `A hundred and eighty days on one habit without missing. At this point it isn't discipline, it's just who you are.`,
    measure: (e) => {
      let t = Math.max(0, ...(e.habits || []).map(Ra));
      return {
        current: t,
        target: 180,
        unit: `days`,
        evidence: `Longest streak: ${t} days`,
      };
    },
  },
  {
    key: `hab_730`,
    category: `Habits`,
    title: `Two thousand days of effort`,
    description: `Two thousand individual ticks across everything you've kept. The number nobody sets out to reach.`,
    measure: (e) => {
      let t = ka(e.habits || [], (e) => Fa(e).length);
      return {
        current: t,
        target: 2e3,
        unit: `days`,
        evidence: `${t} days logged across all habits`,
      };
    },
  },
  {
    key: `hab_quit_365`,
    category: `Habits`,
    title: `A year clean`,
    description: `Three hundred and sixty-five days away from something you decided to stop.`,
    measure: (e) => {
      let t = Math.max(
        0,
        ...(e.habits || []).filter((e) => e.type === `bad`).map((t) => La(t, e.today)),
      );
      return {
        current: t,
        target: 365,
        unit: `days`,
        evidence: `Longest clean run: ${t} days`,
      };
    },
  },
  {
    key: `hab_three_quit`,
    category: `Habits`,
    title: `Three things you stopped`,
    description: `Three habits you decided against, each held for a month or more. Stopping is harder than starting.`,
    measure: (e) => {
      let t = (e.habits || []).filter((t) => t.type === `bad` && La(t, e.today) >= 30).length;
      return {
        current: t,
        target: 3,
        unit: `habits`,
        evidence: `${t} habits broken for 30+ days`,
      };
    },
  },
  {
    key: `hab_ten_strong`,
    category: `Habits`,
    title: `Ten habits, all holding`,
    description: `Ten separate habits each running a week or more at the same time. A whole routine, not one good thing.`,
    measure: (e) => {
      let t = (e.habits || []).filter(
        (t) => !t.paused && t.type !== `bad` && La(t, e.today) >= 7,
      ).length;
      return {
        current: t,
        target: 10,
        unit: `habits`,
        evidence: `${t} habits on a streak right now`,
      };
    },
  },
  {
    key: `hab_score_100`,
    category: `Habits`,
    title: `A perfect week`,
    description: `Every habit, every day, for a full week. Once is enough to know you can.`,
    measure: (e) => {
      let t = Math.round(e.habitScore || 0);
      return {
        current: t,
        target: 100,
        unit: `%`,
        evidence: `${t}% consistency this week`,
      };
    },
  },
  {
    key: `jou_notes_25`,
    category: `Journey`,
    title: `Twenty-five notes`,
    description: `Twenty-five things worth writing down, written down. The thoughts you'd otherwise have lost.`,
    measure: (e) => {
      let t = (e.notes || []).filter((e) => (e.title || ``).trim() || (e.body || ``).trim()).length;
      return {
        current: t,
        target: 25,
        unit: `notes`,
        evidence: `${t} notes with something in them`,
      };
    },
  },
  {
    key: `jou_notes_100`,
    category: `Journey`,
    title: `A hundred notes`,
    description: `A hundred notes kept. This is a notebook you actually use, not one you meant to.`,
    measure: (e) => {
      let t = (e.notes || []).filter((e) => (e.title || ``).trim() || (e.body || ``).trim()).length;
      return {
        current: t,
        target: 100,
        unit: `notes`,
        evidence: `${t} notes written`,
      };
    },
  },
  {
    key: `jou_note_folders`,
    category: `Journey`,
    title: `Your own filing system`,
    description: `Three folders you made yourself. You stopped using the app the way it arrived and made it yours.`,
    measure: (e) => {
      let t = (e.noteFolders || []).length;
      return {
        current: t,
        target: 3,
        unit: `folders`,
        evidence: `${t} folders of your own`,
      };
    },
  },
  {
    key: `jou_events_20`,
    category: `Journey`,
    title: `Twenty things planned for`,
    description: `Twenty events written into your own calendar. A university life, not just a timetable.`,
    measure: (e) => {
      let t = (e.events || []).length;
      return {
        current: t,
        target: 20,
        unit: `events`,
        evidence: `${t} events recorded`,
      };
    },
  },
  {
    key: `jou_res_all`,
    category: `Journey`,
    title: `Every guide read`,
    description: `All twenty-nine guides opened and read. There is nothing left in the library you haven't been through.`,
    measure: (e) => {
      let t = Object.keys(e.resourceProgress || {}).filter(
        (t) => (e.resourceProgress[t] || {}).read,
      ).length;
      return {
        current: t,
        target: 29,
        unit: `guides`,
        evidence: `${t} of 29 guides read`,
      };
    },
  },
  {
    key: `jou_toolkit_10`,
    category: `Journey`,
    title: `Ten calculations you didn't guess`,
    description: `Ten different tools used. Ten questions answered with arithmetic instead of a feeling.`,
    measure: (e) => {
      let t = Oa(e.toolkit?.recent || []).length;
      return {
        current: t,
        target: 10,
        unit: `tools`,
        evidence: `${t} different calculators used`,
      };
    },
  },
  {
    key: `jou_toolkit_favourites`,
    category: `Journey`,
    title: `The ones you keep coming back to`,
    description: `Five calculators saved as favourites. You've found the handful that actually fit your life.`,
    measure: (e) => {
      let t = (e.toolkit?.favourites || []).length;
      return {
        current: t,
        target: 5,
        unit: `tools`,
        evidence: `${t} favourites saved`,
      };
    },
  },
  {
    key: `jou_advice_saved`,
    category: `Journey`,
    title: `Ten answers kept`,
    description: `Ten pieces of advice saved to come back to. The ones that landed, kept where you can find them.`,
    measure: (e) => {
      let t = (e.savedAdvice || []).length;
      return {
        current: t,
        target: 10,
        unit: `answers`,
        evidence: `${t} pieces of advice saved`,
      };
    },
  },
  {
    key: `jou_backup`,
    category: `Journey`,
    title: `You made a copy`,
    description: `Your data downloaded at least once. Everything here lives on one device — this is the only thing standing between you and losing it.`,
    measure: (e) => {
      let t = +!!e.lastExport;
      return {
        current: t,
        target: 1,
        unit: `backups`,
        evidence: t ? `Data exported` : `No backup taken yet`,
      };
    },
  },
  {
    key: `jou_full_picture`,
    category: `Journey`,
    title: `The whole picture`,
    description: `Real records in all four areas at once — money, coursework, career and health. Very few students can see all four.`,
    measure: (e) => {
      let t = [
        e.transactions.filter((e) => e.amount < 0).length >= 20,
        e.assignments.length >= 3,
        (e.experienceItems || []).length >= 2 || (e.placements || []).length >= 1,
        (e.workoutLog || []).length + (e.sleepLog || []).length >= 20,
      ].filter(Boolean).length;
      return {
        current: t,
        target: 4,
        unit: `areas`,
        evidence: `${t} of 4 areas with a real record`,
      };
    },
  },
];
const Ka = (e) => {
  let t = parseInt(String(e), 10);
  return Number.isFinite(t) ? t : 1;
};
export function qa(e) {
  let t = Ka(e.profile?.year);
  return Ga.map((n) => {
    let r = n.measure(e),
      i = n.year != null && t < n.year,
      a = !i && r.current >= r.target;
    return {
      key: n.key,
      category: n.category,
      title: n.title,
      description: n.description,
      year: n.year || null,
      yearLocked: i,
      unlocked: a,
      current: r.current,
      target: r.target,
      unit: r.unit,
      evidence: r.evidence,
      progressPct: Math.min(100, Aa(r.current, r.target)),
    };
  });
}
export function Ja(props) {
  let t = props.filter((e) => e.unlocked),
    n = Sa.map((n) => ({
      category: n,
      earned: t.filter((e) => e.category === n).length,
      total: props.filter((e) => e.category === n).length,
    })),
    r =
      props
        .filter((e) => !e.unlocked && !e.yearLocked && e.progressPct > 0)
        .sort((e, t) => t.progressPct - e.progressPct)[0] || null;
  return {
    earned: t.length,
    total: props.length,
    byCategory: n,
    next: r,
  };
}
