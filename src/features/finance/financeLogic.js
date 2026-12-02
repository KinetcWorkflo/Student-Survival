import { CheckIcon, SparklesIcon, TriangleAlertIcon } from "lucide-react";
import { Tr, wr } from "../year/academicPhase.js";
import { daysUntil } from "../../lib/dates.js";
export function tu(e, t = []) {
  return wr.includes(e) || t.includes(e) ? `needs` : `wants`;
}
export const nu = (e) => -daysUntil(e);
function ru(e, t, n, r) {
  return e
    .filter(
      (e) => e.type === `expense` && (!t || e.category === t) && nu(e.date) >= n && nu(e.date) < r,
    )
    .reduce((e, t) => e + Math.abs(t.amount), 0);
}
export function iu({
  bills,
  needsSpent,
  needsBudget,
  wantsSpent,
  wantsBudget,
  remaining,
  totalBudget,
  daysToNextIncome,
  avgDailySpend,
  dailyLimit,
  statusKey,
  transactions,
  savingsGoals,
  weeklyLeft,
  daysSinceReview,
}) {
  let h = [],
    g = [...bills]
      .filter((e) => daysUntil(e.dueDate) >= 0 && daysUntil(e.dueDate) <= 5)
      .sort((e, t) => daysUntil(e.dueDate) - daysUntil(t.dueDate))[0];
  if (g) {
    h.push({
      tone: `warning`,
      text: `Your ${g.name} payment (£${g.amount.toFixed(2)}) is due in ${daysUntil(g.dueDate)}d — make sure it's covered.`,
    });
  }
  if (statusKey === `risk`) {
    h.push({
      tone: `critical`,
      text: `You're at risk of running out before your next payment — cut back on Wants spending now.`,
    });
  } else {
    if (statusKey !== `onTrack`) {
      h.push({
        tone: `warning`,
        text: `You're spending faster than planned — worth reviewing your flexible (Wants) spending.`,
      });
    }
  }
  let _ = ru(transactions, `Entertainment`, 0, 7),
    v = ru(transactions, `Entertainment`, 7, 14);
  if (v > 0 && _ > v * 1.5) {
    h.push({
      tone: `warning`,
      text: `Entertainment spending has jumped compared to last week — worth a quick review.`,
    });
  }
  let y = ru(transactions, `Food`, 0, 7),
    b = ru(transactions, `Food`, 7, 14);
  if (y > 0 && b > 0 && y > b * 1.4) {
    h.push({
      tone: `warning`,
      text: `Food spending increased this week compared to last — worth a quick check.`,
    });
  }
  if (b > 0 && y < b * 0.4) {
    h.push({
      tone: `warning`,
      text: `Your food spending looks unusually low this week — worth checking you've budgeted enough, not just that you're saving.`,
    });
  }
  let x = savingsGoals.find(
    (e) => e.target > 0 && e.current < e.target && e.current / e.target >= 0.9,
  );
  if (x) {
    h.push({
      tone: `positive`,
      text: `You're almost at your "${x.name}" goal — just £${(x.target - x.current).toFixed(2)} to go!`,
    });
  } else {
    let e = savingsGoals.find((e) => e.target > 0 && e.current / e.target >= 0.5);
    if (e) {
      h.push({
        tone: `positive`,
        text: `You're ahead of your "${e.name}" savings goal — keep it up.`,
      });
    }
  }
  let S = savingsGoals.find((e) => e.target > 0 && e.current >= e.target);
  if (S) {
    h.push({
      tone: `positive`,
      text: `You hit your "${S.name}" savings goal! Worth setting your next one.`,
    });
  }
  if (daysSinceReview >= 7) {
    h.push({
      tone: `warning`,
      text: `You haven't checked your budget in ${daysSinceReview} days — a 30-second check-in keeps you on track.`,
    });
  }
  if (weeklyLeft > 0) {
    h.push({
      tone: `positive`,
      text: `You're £${weeklyLeft.toFixed(2)} under budget this week — nice work.`,
    });
  }
  let C = ru(transactions, null, 0, 7),
    w = ru(transactions, null, 7, 14);
  if (w > 0 && C < w) {
    h.push({
      tone: `positive`,
      text: `You're spending less than last week — keep it up.`,
    });
  }
  if (statusKey === `onTrack`) {
    h.push({
      tone: `positive`,
      text: `Staying within budget this week keeps you on track for your next payment.`,
    });
  }
  let T = {};
  transactions
    .filter((e) => e.type === `expense` && Tr.includes(e.category))
    .forEach((e) => {
      T[e.category] = (T[e.category] || 0) + Math.abs(e.amount);
    });
  let ee = Object.entries(T).sort((e, t) => t[1] - e[1])[0];
  if (ee) {
    h.push({
      tone: `info`,
      text: `${ee[0]} is your biggest Wants category so far — £${ee[1].toFixed(2)} spent.`,
    });
  }
  if (h.length === 0) {
    h.push({
      tone: `info`,
      text: `Everything looks steady — no action needed right now.`,
    });
  }
  return h;
}
export const Q = `linear-gradient(135deg, var(--cobalt-soft), transparent)`;
export const au = {
  critical: {
    icon: TriangleAlertIcon,
    color: `coral`,
  },
  warning: {
    icon: TriangleAlertIcon,
    color: `amber`,
  },
  positive: {
    icon: CheckIcon,
    color: `mint`,
  },
  info: {
    icon: SparklesIcon,
    color: `cobalt`,
  },
};
export const hu = {
  Rent: `Rent is usually fixed, but check whether a bill-inclusive tenancy, a different room, or an extra housemate could bring it down next term.`,
  Food: `Batch-cook, buy own-brand at Aldi/Lidl, and plan meals around what's on offer — most students can trim food spending by 10-15%.`,
  Utilities: `Split bills evenly and check whether a fixed-rate tariff or bill-inclusive tenancy would be cheaper than pay-as-you-go.`,
  Transport: `Compare a weekly travel pass, a 16-25 Railcard, or cycling for short trips against what you're paying per journey.`,
  "Study Materials": `Check second-hand marketplaces and your library before buying course materials new.`,
  Phone: `Compare SIM-only student plans — most students pay more than they need to for data they don't use.`,
  Internet: `If it's not already split with housemates, check that everyone's contributing their share.`,
  Healthcare: `Register with a GP near university (it's free) to avoid paying for care you're already entitled to.`,
  Takeaways: `Set a weekly takeaway cap and swap one order a week for a home-cooked version — usually the fastest place to save.`,
  Coffee: `A reusable cup plus home-brewing on weekdays can cut a daily coffee habit by more than half.`,
  Gym: `Check if your university gym or a student-rate alternative undercuts your current membership.`,
  Entertainment: `Look for student nights and off-peak tickets before paying full price.`,
  Shopping: `Try a 24-hour rule for anything over £15 that isn't planned — it cuts impulse spending fast.`,
  Streaming: `Audit what you're actually still using — cancelling one unused subscription often covers this category's overspend alone.`,
  "Social Activities": `Suggest lower-cost meetups (a walk, a house dinner) in the group chat sometimes instead of always going out.`,
  Gaming: `Watch for seasonal sales and check if a game is worth buying vs. borrowing or trying a free trial first.`,
  Other: `Review this category's transactions individually — "other" spending is the easiest to lose track of.`,
};
export const gu = [
  `Lock in rent and bills the moment income lands so your needs are never at risk.`,
  `Batch-cook meals for the week — it's usually the fastest way to trim your biggest needs category.`,
  `Compare transport passes (railcard, bus pass) — small recurring discounts add up fast over a term.`,
];
export const _u = [
  `Set a weekly cap for takeaways and coffee — it's usually where budgets leak fastest.`,
  `Use student discounts (UNiDAYS, Student Beans) before every non-essential purchase.`,
  `Try a 24-hour rule for anything over £15 that isn't planned — it cuts impulse spending fast.`,
];
export const vu = [
  `Automate a small transfer the day income lands, before you have a chance to spend it.`,
  `Even £10 a week builds a buffer of £130+ by the end of a term.`,
  `Keep savings in a separate account so it's out of sight and harder to dip into.`,
];
export const yu = {
  onTrack: {
    emoji: `🟢`,
    label: `On Track`,
    color: `var(--mint)`,
    bg: `var(--mint-soft)`,
  },
  faster: {
    emoji: `🟡`,
    label: `Spending Faster Than Planned`,
    color: `var(--amber)`,
    bg: `var(--amber-soft)`,
  },
  risk: {
    emoji: `🔴`,
    label: `At Risk of Running Out`,
    color: `var(--coral)`,
    bg: `var(--coral-soft)`,
  },
};
export const bu = {
  needs: `Needs`,
  wants: `Wants`,
  savings: `Savings`,
};
