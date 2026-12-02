import { _c, bc, yc } from "./mentorContent.js";
function xc(e, t, n) {
  let r = 0;
  e.patterns.forEach((e) => {
    let i = yc(e);
    if (i) {
      if (t.includes(i)) {
        r += i.includes(` `) ? 12 : 6;
      } else {
        if (i.length > 5 && n.some((e) => e.startsWith(i.slice(0, 5)))) {
          r += 2;
        }
      }
    }
  });
  e.path.forEach((e) => {
    if (t.includes(yc(e))) {
      r += 1;
    }
  });
  return r;
}
const Sc = [
  {
    intent: `endchat`,
    patterns: [
      `end chat`,
      `end the chat`,
      `close chat`,
      `finish chat`,
      `end conversation`,
      `im done`,
      `i'm done`,
      `that's all`,
      `thats all`,
      `no more questions`,
      `stop chat`,
    ],
  },
  {
    intent: `greeting`,
    patterns: [
      `hi`,
      `hey`,
      `hello`,
      `yo`,
      `hiya`,
      `morning`,
      `afternoon`,
      `evening`,
      `good morning`,
      `good afternoon`,
      `good evening`,
      `sup`,
      `hi there`,
      `hello there`,
    ],
  },
  {
    intent: `farewell`,
    patterns: [
      `bye`,
      `goodbye`,
      `see you`,
      `cya`,
      `later`,
      `night`,
      `goodnight`,
      `gtg`,
      `got to go`,
      `speak soon`,
    ],
  },
  {
    intent: `thanks`,
    patterns: [
      `thanks`,
      `thank you`,
      `cheers`,
      `ta`,
      `appreciate it`,
      `helpful`,
      `that helps`,
      `thats helpful`,
      `that's helpful`,
      `nice one`,
      `legend`,
    ],
  },
  {
    intent: `affirm`,
    patterns: [
      `ok`,
      `okay`,
      `yes`,
      `yeah`,
      `yep`,
      `sure`,
      `alright`,
      `cool`,
      `fine`,
      `got it`,
      `makes sense`,
    ],
  },
  {
    intent: `help`,
    patterns: [
      `help`,
      `what can you do`,
      `what do you do`,
      `how does this work`,
      `what can i ask`,
      `options`,
      `menu`,
    ],
  },
  {
    intent: `howareyou`,
    patterns: [`how are you`, `you alright`, `how's it going`, `hows it going`, `you ok`],
  },
  {
    intent: `confused`,
    patterns: [
      `i dont know`,
      `i don't know`,
      `not sure`,
      `no idea`,
      `dunno`,
      `idk`,
      `im lost`,
      `i'm lost`,
    ],
  },
];
export function Cc(props) {
  let t = yc(props);
  if (!t) {
    return null;
  }
  for (let { intent, patterns } of Sc) {
    if (
      patterns.some((e) => t === yc(e)) ||
      (intent === `endchat` && patterns.some((e) => t.includes(yc(e))))
    ) {
      return intent;
    }
  }
  let n = t.split(` `);
  if (n.length <= 3 && Sc.some(({ patterns: e }) => e.includes(n[0]))) {
    let e = Sc.find(({ patterns: e }) => e.includes(n[0]));
    if (n.length === 1 || n.every((t) => bc.has(t) || e.patterns.includes(t))) {
      return e.intent;
    }
  }
  return null;
}
export const wc = {
  greeting: (e, t) => `Hello${t ? `, ${t}` : ``} — good to see you. What's going on?`,
  farewell: () => `Take care. I'll be here whenever you need me.`,
  thanks: () => `Glad it helped. Anything else while you're here?`,
  affirm: () => `Anything else you want to work through?`,
  howareyou: () =>
    `I'm fine — more usefully, how are you doing? Pick anything below or just tell me what's on your mind.`,
  confused: (e) =>
    `That's completely normal. Start with whichever of these sounds closest to your week — you don't have to know the right question.`,
  help: (e) =>
    `${e.tagline} Tell me what's actually going on rather than trying to phrase a perfect question — I'll work from your own figures.`,
};
export function Tc(e, t) {
  let n = yc(e),
    r = n.split(` `).filter((e) => e && !bc.has(e));
  if (!r.length) {
    return {
      situation: null,
      score: 0,
      alternatives: [],
    };
  }
  let i = _c
    .filter((e) => !t || e.mentor === t)
    .map((e) => ({
      situation: e,
      score: xc(e, n, r),
    }))
    .filter((e) => e.score > 0)
    .sort((e, t) => t.score - e.score);
  if (!i.length) {
    return {
      situation: null,
      score: 0,
      alternatives: [],
    };
  }
  let [a, o] = i;
  return o && o.score >= a.score * 0.8 && a.situation.path[1] !== o.situation.path[1]
    ? {
        needsClarifying: true,
        options: i.slice(0, 3).map((e) => e.situation),
      }
    : {
        situation: a.situation,
        score: a.score,
        alternatives: i.slice(1, 3).map((e) => e.situation),
      };
}
export function Ec(e, t) {
  let n = yc(e),
    r = n.split(` `).filter((e) => e && !bc.has(e));
  if (!r.length) {
    return null;
  }
  let i = ((e) =>
      _c
        .filter((t) => t.mentor === e)
        .map((e) => ({
          situation: e,
          score: xc(e, n, r),
        }))
        .sort((e, t) => t.score - e.score)[0] || {
        score: 0,
      })(t),
    a = _c
      .filter((e) => e.mentor !== t)
      .map((e) => ({
        situation: e,
        score: xc(e, n, r),
      }))
      .sort((e, t) => t.score - e.score)[0];
  return !a || a.score <= 0
    ? null
    : i.score === 0 || a.score >= i.score + 6
      ? {
          mentor: a.situation.mentor,
          situation: a.situation,
        }
      : null;
}
export function Dc(e, t, n) {
  let r = [],
    i = (e, t) => {
      if (_c.some((t) => t.id === e) && !r.some((t) => t.id === e)) {
        r.push({
          id: e,
          label: t,
        });
      }
    };
  if (e === `financial`) {
    if (t.remaining <= 0) {
      i(`fin-broke-now`, `My budget's gone and there's still weeks left`);
    } else {
      if (t.perDay < 8) {
        i(`fin-loan-last`, `How do I make what's left stretch?`);
      }
    }
    if (!t.goals.length) {
      i(`fin-save-money`, `I haven't set any savings goal`);
    }
    if (t.topCategory) {
      i(`fin-overspending`, `Why is ${t.topCategory.name.toLowerCase()} taking so much?`);
    }
    if (!t.bills.length) {
      i(`fin-rent-bills`, `I haven't got my bills written down`);
    }
    if (t.billsSoon) {
      i(`fin-rent-bills`, `I've got bills landing before my next payment`);
    }
  }
  if (e === `academic`) {
    if (t.overdue > 0) {
      i(
        `aca-behind`,
        `I've got ${t.overdue} assignment${t.overdue === 1 ? `` : `s`} past the deadline`,
      );
    }
    if (t.topAssignment && t.topAssignmentDays <= 10) {
      i(`aca-procrastination`, `I keep putting off ${t.topAssignment.title}`);
    }
    if (t.studyWeeks < 2) {
      i(`aca-time`, `I don't have any study routine`);
    }
    if (t.avg && t.avg < 60) {
      i(`aca-low-grades`, `My grades aren't where I want them`);
    }
    if (t.weakest) {
      i(`aca-low-grades`, `${t.weakest.name} is dragging my average down`);
    }
  }
  if (e === `career`) {
    if (t.cvLeft > 0) {
      i(`car-cv`, `My CV still has ${t.cvLeft} section${t.cvLeft === 1 ? `` : `s`} unfinished`);
    }
    if (t.readiness < 60) {
      i(`car-placement`, `How do I get a placement from here?`);
    }
    if (!t.interviews) {
      i(`car-interview`, `I've never done a graduate interview`);
    }
    if (t.experienceCount < 3) {
      i(`car-experience`, `I don't feel like I have any experience`);
    }
  }
  if (e === `wellbeing`) {
    if (t.sleepAvg && t.sleepAvg < t.sleepGoal - 1) {
      i(`wel-sleep`, `I'm only averaging ${t.sleepAvg.toFixed(1)} hours a night`);
    }
    if (!t.sleepAvg) {
      i(`wel-sleep`, `My sleep is all over the place`);
    }
    if (t.sessions14 < 3) {
      i(`wel-gym`, `I've stopped training`);
    }
    if (t.proteinAvg && t.proteinAvg < t.proteinGoal * 0.8) {
      i(`wel-eating`, `I don't think I'm eating properly`);
    }
    if (!t.habits.length || t.bestStreak < 7) {
      i(`wel-routine`, `I can't stick to any routine`);
    }
    i(`wel-stress`, `I'm feeling stressed`);
  }
  let a = (n || [])
    .filter((e) => !r.some((t) => t.label === e))
    .map((e) => ({
      id: null,
      label: e,
    }));
  return [...r, ...a].slice(0, 4);
}
export function Oc(props) {
  let t = props.today,
    n = (e) => Math.round((new Date(t) - new Date(String(e).slice(0, 10))) / 864e5),
    r = props.transactions.filter((e) => e.amount < 0),
    i = {};
  r.forEach((e) => {
    i[e.category] = (i[e.category] || 0) + Math.abs(e.amount);
  });
  let a = Object.values(i).reduce((e, t) => e + t, 0),
    o = Object.entries(i).sort(([, e], [, t]) => t - e)[0],
    s = props.assignments.filter((e) => !e.stages?.Submission),
    c = [...s].sort((e, t) => (t.weighting || 0) - (e.weighting || 0))[0] || null,
    l = (props.sleepLog || []).filter((e) => n(e.date) >= 0 && n(e.date) < 7),
    u = {};
  (props.foodLog || []).forEach((e) => {
    u[String(e.date).slice(0, 10)] = (u[String(e.date).slice(0, 10)] || 0) + (e.protein || 0);
  });
  let d = Object.values(u),
    f = (props.bills || []).filter(
      (t) => t.dueDate && n(t.dueDate) <= 0 && -n(t.dueDate) <= props.daysToNextIncome,
    );
  return {
    remaining: props.remaining,
    totalBudget: props.totalBudget,
    daysToNextIncome: props.daysToNextIncome,
    perDay:
      props.daysToNextIncome > 0
        ? Math.max(0, props.remaining) / props.daysToNextIncome
        : Math.max(0, props.remaining),
    incomeName: props.nextIncome?.label || `your next payment`,
    hasAllocation: (props.allocation?.needs || 0) > 0,
    topCategory: o
      ? {
          name: o[0],
          total: o[1],
        }
      : null,
    topCategoryPct: o && a > 0 ? Math.round((o[1] / a) * 100) : 0,
    foodSpend: i.Food || 0,
    goals: props.savingsGoals || [],
    goalsHit: (props.savingsGoals || []).filter((e) => e.target > 0 && e.current >= e.target)
      .length,
    saved: Math.round((props.savingsGoals || []).reduce((e, t) => e + t.current, 0)),
    bills: props.bills || [],
    billTotal: (props.bills || []).reduce((e, t) => e + (t.amount || 0), 0),
    billsSoon: f.length > 0,
    billsSoonTotal: f.reduce((e, t) => e + (t.amount || 0), 0),
    avg: props.classification?.weightedAvg || null,
    band:
      (props.classification?.weightedAvg || 0) >= 70
        ? `First`
        : (props.classification?.weightedAvg || 0) >= 60
          ? `2:1`
          : (props.classification?.weightedAvg || 0) >= 50
            ? `2:2`
            : `Third`,
    gradedCount: props.classification?.gradedCount || 0,
    overdue: s.filter((e) => n(e.dueDate) > 0).length,
    topAssignment: c,
    topAssignmentDays: c ? Math.max(0, -n(c.dueDate)) : 0,
    studyWeeks: props.studyWeeks || 0,
    weakest:
      (props.moduleAverages || [])
        .filter((e) => e.currentAvg != null)
        .sort((e, t) => e.currentAvg - t.currentAvg)[0] || null,
    year: props.profile?.year || `your year`,
    readiness: props.readiness || 0,
    cvDone: (props.cvChecklist || []).filter((e) => e.done).length,
    cvLeft: (props.cvChecklist || []).filter((e) => !e.done).length,
    interviews: (props.placements || []).length,
    interviewPrepPct: props.interviewPrepPct || 0,
    experienceCount: (props.experienceItems || []).length,
    sleepAvg: l.length ? l.reduce((e, t) => e + t.hours, 0) / l.length : null,
    sleepGoal: props.sleepGoal || 8,
    sessions14: (props.workoutLog || []).filter((e) => n(e.date) >= 0 && n(e.date) < 14).length,
    proteinAvg: d.length ? d.reduce((e, t) => e + t, 0) / d.length : null,
    proteinGoal: props.healthStats?.proteinGoal || 150,
    habits: (props.habits || []).filter((e) => !e.paused),
    bestStreak: Math.max(0, ...(props.habits || []).map((e) => e.streak || 0)),
    weakestArea: props.weakestArea || null,
    milestonesEarned: props.milestonesEarned || 0,
  };
}
export function kc(e, t) {
  return {
    id: e.id,
    title: e.title,
    path: e.path,
    emotions: e.emotions,
    text: e.respond(t),
    steps: typeof e.steps == `function` ? e.steps(t) : e.steps,
    followUps: e.followUps,
    tools: e.tools,
  };
}
