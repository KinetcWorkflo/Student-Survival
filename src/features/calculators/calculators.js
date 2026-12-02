import { $o, G, Jo, Qo, U, W, Yo, Zo, es } from "../resources/resources.js";
const ts = (e) =>
  Math.max(0, Math.min(e, Zo.upper) - Zo.threshold) * Zo.main +
  Math.max(0, e - Zo.upper) * Zo.upperRate;
const ns = {
  Length: {
    m: 1,
    km: 1e3,
    cm: 0.01,
    mm: 0.001,
    mi: 1609.34,
    yd: 0.9144,
    ft: 0.3048,
    in: 0.0254,
  },
  Weight: {
    kg: 1,
    g: 0.001,
    lb: 0.453592,
    oz: 0.0283495,
    st: 6.35029,
    t: 1e3,
  },
  Volume: {
    l: 1,
    ml: 0.001,
    pt: 0.568261,
    gal: 4.54609,
    cup: 0.284131,
  },
  Speed: {
    "km/h": 1,
    mph: 1.60934,
    "m/s": 3.6,
  },
  Data: {
    MB: 1,
    KB: 0.001,
    GB: 1e3,
    TB: 1e6,
  },
  Area: {
    "m²": 1,
    "cm²": 1e-4,
    "km²": 1e6,
    "ft²": 0.092903,
    acre: 4046.86,
  },
};
export const rs = [
  {
    id: `budget-planner`,
    name: `Budget Planner`,
    category: `Finance`,
    icon: `wallet`,
    time: `2 min`,
    description: `Split your income into needs, wants and savings, and set it as your real budget.`,
    inputs: [
      {
        key: `income`,
        label: `Money for this period`,
        type: `number`,
        unit: `£`,
        prefill: (e) => e.totalBudget || 650,
      },
      {
        key: `needs`,
        label: `Needs`,
        type: `slider`,
        unit: `%`,
        min: 30,
        max: 80,
        step: 1,
        prefill: () => 50,
      },
      {
        key: `savings`,
        label: `Savings`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 40,
        step: 1,
        prefill: () => 20,
      },
    ],
    compute: (e, t) => {
      let n = Jo(e.needs, 0, 100),
        r = Jo(e.savings, 0, 100 - n),
        i = 100 - n - r,
        a = (e.income * n) / 100,
        o = (e.income * r) / 100,
        s = (e.income * i) / 100;
      return {
        headline: {
          value: G(s),
          label: `Free to spend on wants`,
          sub: `${i}% of ${G(e.income)}`,
        },
        bars: [
          {
            label: `Needs`,
            value: W(a),
            pct: n,
            color: `var(--cobalt)`,
          },
          {
            label: `Wants`,
            value: W(s),
            pct: i,
            color: `var(--amber)`,
          },
          {
            label: `Savings`,
            value: W(o),
            pct: r,
            color: `var(--mint)`,
          },
        ],
        rows: [
          {
            label: `Per week`,
            value: W(e.income / 4.33),
          },
          {
            label: `Per day`,
            value: W(e.income / 30),
          },
        ],
        explanation: `A 50/30/20 split is the usual starting point, but it has to bend around your rent. Yours is ${n}/${i}/${r}.`,
        recommendation:
          r < 10
            ? `Saving ${r}% leaves nothing between you and an unexpected bill. Even 10% here is ${W(e.income * 0.1)} a period — enough to cover a broken laptop within a term.`
            : i < 15
              ? `Only ${i}% for wants is a budget most people abandon by week three. Nudging it to 20% costs ${W(e.income * 0.05)} of savings and makes the whole thing survivable.`
              : `This split works. ${W(s)} of genuinely free money is enough to have a social life without it wrecking the period.`,
        action: {
          label: `Set this as my budget`,
          apply: (e) =>
            e.setAllocationAll({
              needs: U(a, 2),
              wants: U(s, 2),
              savings: U(o, 2),
            }),
        },
      };
    },
    related: [`safe-daily`, `savings-goal`, `emergency-fund`],
  },
  {
    id: `safe-daily`,
    name: `Safe Daily Spending`,
    category: `Finance`,
    icon: `wallet`,
    time: `30 sec`,
    description: `What you can spend today without running out before your next payment.`,
    inputs: [
      {
        key: `left`,
        label: `Money left`,
        type: `number`,
        unit: `£`,
        prefill: (e) => U(Math.max(0, e.remaining), 2),
      },
      {
        key: `days`,
        label: `Days until next payment`,
        type: `number`,
        prefill: (e) => e.daysToNextIncome || 30,
      },
      {
        key: `bills`,
        label: `Bills still to come out`,
        type: `number`,
        unit: `£`,
        prefill: (e) => U(e.upcomingBillTotal || 0, 2),
      },
    ],
    compute: (e) => {
      let t = e.left - e.bills,
        n = e.days > 0 ? t / e.days : t;
      return {
        headline: {
          value: W(Math.max(0, n)),
          label: `Safe to spend per day`,
          sub: `${W(Math.max(0, t))} across ${e.days} days`,
        },
        rows: [
          {
            label: `Per week`,
            value: W(n * 7),
          },
          {
            label: `After bills`,
            value: W(t),
          },
        ],
        explanation:
          t < 0
            ? `Your bills come to more than you have left. This isn't a spending problem to manage, it's a shortfall of ${W(Math.abs(t))} to solve.`
            : `${W(e.bills)} of bills come out first, leaving ${W(t)} to actually live on.`,
        recommendation:
          n < 5
            ? `Under £5 a day is below what most students can eat on. Look at what can be paused, and check whether your university has a hardship fund — they're grants, not loans, and they're badly underclaimed.`
            : `Carry ${W(n)} around in your head rather than the total. A daily number is something you can hold in a shop; a monthly one isn't.`,
      };
    },
    related: [`loan-survival`, `budget-planner`, `weekly-food`],
  },
  {
    id: `loan-survival`,
    name: `Loan Survival`,
    category: `Finance`,
    icon: `wallet`,
    time: `1 min`,
    description: `Will your loan actually last the term? Find out before it doesn't.`,
    inputs: [
      {
        key: `loan`,
        label: `Loan instalment`,
        type: `number`,
        unit: `£`,
        prefill: (e) => e.nextIncome?.amount || 1850,
      },
      {
        key: `weeks`,
        label: `Weeks it has to cover`,
        type: `slider`,
        min: 4,
        max: 20,
        step: 1,
        prefill: () => 12,
      },
      {
        key: `rent`,
        label: `Rent per week`,
        type: `number`,
        unit: `£`,
        prefill: () => 120,
      },
      {
        key: `other`,
        label: `Other weekly costs`,
        type: `number`,
        unit: `£`,
        prefill: () => 60,
      },
    ],
    compute: (e) => {
      let t = e.rent + e.other,
        n = t * e.weeks,
        r = e.loan - n,
        i = t > 0 ? Math.floor(e.loan / t) : e.weeks;
      return {
        headline: {
          value: r >= 0 ? W(r) : `${W(Math.abs(r))} short`,
          label: r >= 0 ? `Left at the end of term` : `Shortfall`,
          sub: `${W(t)} a week for ${e.weeks} weeks`,
        },
        ring: {
          pct: Jo((i / e.weeks) * 100, 0, 100),
          label: `Lasts ${i} of ${e.weeks} weeks`,
        },
        rows: [
          {
            label: `Rent for the term`,
            value: W(e.rent * e.weeks),
          },
          {
            label: `Everything else`,
            value: W(e.other * e.weeks),
          },
          {
            label: `Total needed`,
            value: W(n),
          },
        ],
        explanation:
          r >= 0
            ? `Your instalment covers all ${e.weeks} weeks with ${W(r)} spare — about ${W(r / e.weeks)} a week of slack.`
            : `At ${W(t)} a week this runs out in week ${i}, leaving ${e.weeks - i} weeks unfunded.`,
        recommendation:
          r >= 0
            ? `Move the rent for the whole term somewhere you won't touch on the day it lands. What's left is then genuinely yours and the number stops being frightening.`
            : `Closing this needs about ${W(Math.abs(r) / e.weeks)} a week — roughly ${Math.ceil(Math.abs(r) / e.weeks / 12)} hours of part-time work, or the same cut from your weekly spending. Deciding now beats discovering it in week ${i}.`,
      };
    },
    related: [`safe-daily`, `wage`, `emergency-fund`],
  },
  {
    id: `savings-goal`,
    name: `Savings Goal`,
    category: `Finance`,
    icon: `piggy`,
    time: `1 min`,
    description: `What you need to put aside each month to hit a target by a date.`,
    inputs: [
      {
        key: `target`,
        label: `Target amount`,
        type: `number`,
        unit: `£`,
        prefill: (e) => e.savingsGoals?.[0]?.target || 500,
      },
      {
        key: `current`,
        label: `Saved so far`,
        type: `number`,
        unit: `£`,
        prefill: (e) => e.savingsGoals?.[0]?.current || 0,
      },
      {
        key: `months`,
        label: `Months to get there`,
        type: `slider`,
        min: 1,
        max: 36,
        step: 1,
        prefill: () => 6,
      },
    ],
    compute: (e, t) => {
      let n = Math.max(0, e.target - e.current),
        r = n / Math.max(1, e.months),
        i = e.target > 0 ? Jo((e.current / e.target) * 100, 0, 100) : 0;
      return {
        headline: {
          value: W(r),
          label: `Per month`,
          sub: `${W(n)} to go over ${e.months} months`,
        },
        ring: {
          pct: i,
          label: `${Math.round(i)}% of the way there`,
        },
        rows: [
          {
            label: `Per week`,
            value: W(r / 4.33),
          },
          {
            label: `Per day`,
            value: W(r / 30),
          },
        ],
        explanation:
          n === 0
            ? `You're already there.`
            : `Getting from ${W(e.current)} to ${W(e.target)} in ${e.months} months means ${W(r)} a month, or ${W(r / 4.33)} a week.`,
        recommendation:
          r > (t.totalBudget || 650) * 0.25
            ? `${W(r)} a month is over a quarter of your budget, which usually means the deadline is wrong rather than the target. Stretching to ${e.months + 6} months brings it to ${W(n / (e.months + 6))}.`
            : `Move ${W(r)} out on the day your money lands rather than trying to have it left over. Saving what's left at the end almost never works.`,
        action: {
          label: `Add this as a savings goal`,
          apply: (t) =>
            t.addSavingsGoal({
              name: `${G(e.target)} goal`,
              target: e.target,
              current: e.current,
            }),
        },
      };
    },
    related: [`emergency-fund`, `compound`, `budget-planner`],
  },
  {
    id: `emergency-fund`,
    name: `Emergency Fund`,
    category: `Finance`,
    icon: `shield`,
    time: `1 min`,
    description: `How much of a buffer you actually need, and how long it takes to build.`,
    inputs: [
      {
        key: `monthly`,
        label: `Essential costs per month`,
        type: `number`,
        unit: `£`,
        prefill: (e) => U(e.allocation?.needs || 325, 0),
      },
      {
        key: `months`,
        label: `Months of cover`,
        type: `slider`,
        min: 0.5,
        max: 6,
        step: 0.5,
        prefill: () => 1,
      },
      {
        key: `save`,
        label: `You can save per month`,
        type: `number`,
        unit: `£`,
        prefill: () => 50,
      },
    ],
    compute: (e) => {
      let t = e.monthly * e.months,
        n = e.save > 0 ? Math.ceil(t / e.save) : 1 / 0;
      return {
        headline: {
          value: G(t),
          label: `Buffer to aim for`,
          sub: `${e.months} ${e.months === 1 ? `month` : `months`} of essentials`,
        },
        rows: [
          {
            label: `At your savings rate`,
            value: Number.isFinite(n) ? `${n} months` : `—`,
          },
          {
            label: `First £100 in`,
            value: e.save > 0 ? `${Math.ceil(100 / e.save)} months` : `—`,
          },
        ],
        explanation: `${G(t)} covers ${e.months} ${e.months === 1 ? `month` : `months`} of your essential costs. At ${W(e.save)} a month that takes about ${Number.isFinite(n) ? n : `—`} months to build.`,
        recommendation: `The standard three-to-six months of expenses isn't realistic on a maintenance loan and mostly stops people starting. £100 covers a phone screen or a train home in an emergency — that's the difference between an annoyance and a spiral. Build to £300, then £500.`,
        improve: [
          `Keep it in a separate pot you don't have a card for`,
          `Top it up on the day your loan lands, not at the end of the month`,
          `Check your university's hardship fund — it's a grant, not a loan`,
        ],
      };
    },
    related: [`savings-goal`, `safe-daily`, `budget-planner`],
  },
  {
    id: `compound`,
    name: `Compound Interest`,
    category: `Finance`,
    icon: `trend`,
    time: `1 min`,
    description: `What regular saving actually turns into over time.`,
    inputs: [
      {
        key: `start`,
        label: `Starting amount`,
        type: `number`,
        unit: `£`,
        prefill: () => 0,
      },
      {
        key: `monthly`,
        label: `Added per month`,
        type: `number`,
        unit: `£`,
        prefill: () => 50,
      },
      {
        key: `rate`,
        label: `Interest rate`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 10,
        step: 0.1,
        prefill: () => 4,
      },
      {
        key: `years`,
        label: `Years`,
        type: `slider`,
        min: 1,
        max: 40,
        step: 1,
        prefill: () => 5,
      },
    ],
    compute: (e) => {
      let t = e.rate / 100 / 12,
        n = e.years * 12,
        r =
          t === 0
            ? e.start + e.monthly * n
            : e.start * (1 + t) ** n + e.monthly * (((1 + t) ** n - 1) / t),
        i = e.start + e.monthly * n;
      return {
        headline: {
          value: G(r),
          label: `After ${e.years} ${e.years === 1 ? `year` : `years`}`,
          sub: `${G(i)} of it is yours, ${G(r - i)} is interest`,
        },
        bars: [
          {
            label: `What you put in`,
            value: G(i),
            pct: r > 0 ? (i / r) * 100 : 0,
            color: `var(--cobalt)`,
          },
          {
            label: `Interest earned`,
            value: G(r - i),
            pct: r > 0 ? ((r - i) / r) * 100 : 0,
            color: `var(--mint)`,
          },
        ],
        explanation: `${W(e.monthly)} a month at ${e.rate}% becomes ${G(r)} after ${e.years} years. Interest accounts for ${Math.round(r > 0 ? ((r - i) / r) * 100 : 0)}% of that.`,
        recommendation:
          e.years < 5
            ? `Compounding barely shows up under five years — over short periods what matters is simply how much you put in. The rate only starts to matter over a decade.`
            : `Adding another ${W(10)} a month would end up as ${G(t === 0 ? 10 * n : 10 * (((1 + t) ** n - 1) / t))} more. Small increases early beat large ones later.`,
      };
    },
    related: [`savings-goal`, `emergency-fund`],
  },
  {
    id: `bill-split`,
    name: `Bill Split`,
    category: `Finance`,
    icon: `users`,
    time: `30 sec`,
    description: `Split a bill or a house cost fairly, including uneven shares.`,
    inputs: [
      {
        key: `total`,
        label: `Total amount`,
        type: `number`,
        unit: `£`,
        prefill: () => 120,
      },
      {
        key: `people`,
        label: `People`,
        type: `slider`,
        min: 2,
        max: 12,
        step: 1,
        prefill: () => 4,
      },
      {
        key: `yourShare`,
        label: `Your share weighting`,
        type: `slider`,
        unit: `×`,
        min: 0.5,
        max: 2,
        step: 0.1,
        prefill: () => 1,
      },
    ],
    compute: (e) => {
      let t = e.people - 1,
        n = e.total / (t + e.yourShare),
        r = n * e.yourShare;
      return {
        headline: {
          value: W(r),
          label: `Your share`,
          sub: `${t} others at ${W(n)} each`,
        },
        rows: [
          {
            label: `Even split`,
            value: W(e.total / e.people),
          },
          {
            label: `Difference`,
            value: W(r - e.total / e.people),
          },
        ],
        explanation:
          e.yourShare === 1
            ? `${W(e.total)} between ${e.people} people is ${W(n)} each.`
            : `Weighting your share at ${e.yourShare}× puts you on ${W(r)} and everyone else on ${W(n)}.`,
        recommendation: `Set up a shared account or a splitting app with one named person per bill. Informal reimbursement is where housemate resentment collects, and it's always about more than the money by the time it surfaces.`,
      };
    },
    related: [`rent-afford`, `household-cost`],
  },
  {
    id: `rent-afford`,
    name: `Rent Affordability`,
    category: `Finance`,
    icon: `home`,
    time: `1 min`,
    description: `What rent you can actually carry across a full academic year.`,
    inputs: [
      {
        key: `income`,
        label: `Total income for the year`,
        type: `number`,
        unit: `£`,
        prefill: (e) => U(e.totalExpectedIncome || 6e3),
      },
      {
        key: `weeks`,
        label: `Tenancy length`,
        type: `slider`,
        unit: ` weeks`,
        min: 30,
        max: 52,
        step: 1,
        prefill: () => 44,
      },
      {
        key: `rent`,
        label: `Rent per week`,
        type: `number`,
        unit: `£`,
        prefill: () => 130,
      },
    ],
    compute: (e) => {
      let t = e.rent * e.weeks,
        n = e.income > 0 ? (t / e.income) * 100 : 0,
        r = e.income - t;
      return {
        headline: {
          value: `${Math.round(n)}%`,
          label: `Of your income goes on rent`,
          sub: `${G(t)} over ${e.weeks} weeks`,
        },
        ring: {
          pct: Jo(n, 0, 100),
          label: `${G(r)} left for everything else`,
        },
        rows: [
          {
            label: `Rent for the year`,
            value: G(t),
          },
          {
            label: `Left per week`,
            value: W(r / e.weeks),
          },
        ],
        explanation: `${W(e.rent)} a week over ${e.weeks} weeks is ${G(t)}, leaving ${G(r)} — about ${W(r / e.weeks)} a week for food, travel and everything else.`,
        recommendation:
          n > 70
            ? `At ${Math.round(n)}% of income there is almost nothing left to live on. This is the point where a part-time job stops being optional.`
            : n > 55
              ? `${Math.round(n)}% is tight but common. It works only if the rest of your spending is genuinely planned — ${W(r / e.weeks)} a week doesn't survive an unplanned month.`
              : `${Math.round(n)}% leaves real room. That's a comfortable position for a student.`,
      };
    },
    related: [`bill-split`, `household-cost`, `loan-survival`],
  },
  {
    id: `household-cost`,
    name: `Household Costs`,
    category: `Finance`,
    icon: `home`,
    time: `1 min`,
    description: `What a shared house actually costs each person per month.`,
    inputs: [
      {
        key: `people`,
        label: `People in the house`,
        type: `slider`,
        min: 2,
        max: 8,
        step: 1,
        prefill: () => 4,
      },
      {
        key: `energy`,
        label: `Energy per month`,
        type: `number`,
        unit: `£`,
        prefill: () => 150,
      },
      {
        key: `water`,
        label: `Water per month`,
        type: `number`,
        unit: `£`,
        prefill: () => 35,
      },
      {
        key: `internet`,
        label: `Internet per month`,
        type: `number`,
        unit: `£`,
        prefill: () => 30,
      },
      {
        key: `other`,
        label: `Other shared costs`,
        type: `number`,
        unit: `£`,
        prefill: () => 20,
      },
    ],
    compute: (e) => {
      let t = e.energy + e.water + e.internet + e.other,
        n = t / e.people;
      return {
        headline: {
          value: W(n),
          label: `Each per month`,
          sub: `${W(t)} across ${e.people} people`,
        },
        bars: [
          {
            label: `Energy`,
            value: W(e.energy / e.people),
            pct: (e.energy / t) * 100,
            color: `var(--amber)`,
          },
          {
            label: `Water`,
            value: W(e.water / e.people),
            pct: (e.water / t) * 100,
            color: `var(--cobalt)`,
          },
          {
            label: `Internet`,
            value: W(e.internet / e.people),
            pct: (e.internet / t) * 100,
            color: `var(--mint)`,
          },
          {
            label: `Other`,
            value: W(e.other / e.people),
            pct: (e.other / t) * 100,
            color: `var(--coral)`,
          },
        ],
        explanation: `${W(n)} each per month, or ${W(n * 12)} over a year. Energy is usually the one that moves — it can double between summer and winter.`,
        recommendation: `Budget on a winter month rather than an average one. Houses that split the annual figure evenly across the year avoid the January argument entirely.`,
      };
    },
    related: [`bill-split`, `rent-afford`],
  },
  {
    id: `weekly-food`,
    name: `Weekly Food Budget`,
    category: `Finance`,
    icon: `food`,
    time: `1 min`,
    description: `A realistic food budget, and what it works out at per meal.`,
    inputs: [
      {
        key: `weekly`,
        label: `Food budget per week`,
        type: `slider`,
        unit: `£`,
        min: 15,
        max: 100,
        step: 1,
        prefill: () => 40,
      },
      {
        key: `meals`,
        label: `Meals you cook per day`,
        type: `slider`,
        min: 1,
        max: 4,
        step: 1,
        prefill: () => 3,
      },
      {
        key: `eatOut`,
        label: `Meals out per week`,
        type: `slider`,
        min: 0,
        max: 14,
        step: 1,
        prefill: () => 2,
      },
      {
        key: `outCost`,
        label: `Average cost eating out`,
        type: `number`,
        unit: `£`,
        prefill: () => 9,
      },
    ],
    compute: (e) => {
      let t = Math.max(0, e.meals * 7 - e.eatOut),
        n = e.eatOut * e.outCost,
        r = Math.max(0, e.weekly - n),
        i = t > 0 ? r / t : 0;
      return {
        headline: {
          value: W(i),
          label: `Per home-cooked meal`,
          sub: `${t} cooked meals, ${e.eatOut} out`,
        },
        bars: [
          {
            label: `Cooking at home`,
            value: W(r),
            pct: e.weekly > 0 ? (r / e.weekly) * 100 : 0,
            color: `var(--mint)`,
          },
          {
            label: `Eating out`,
            value: W(n),
            pct: e.weekly > 0 ? (n / e.weekly) * 100 : 0,
            color: `var(--amber)`,
          },
        ],
        rows: [
          {
            label: `Per month`,
            value: W(e.weekly * 4.33),
          },
          {
            label: `Over a term`,
            value: W(e.weekly * 12),
          },
        ],
        explanation:
          n > e.weekly
            ? `Eating out alone costs ${W(n)}, which is more than your entire ${W(e.weekly)} budget.`
            : `${W(n)} of your ${W(e.weekly)} goes on ${e.eatOut} meals out, leaving ${W(i)} per meal you cook.`,
        recommendation:
          i < 1.5
            ? `Under £1.50 a meal is achievable on rice, eggs, frozen veg and tinned fish, but it needs planning — unplanned shopping is what breaks it.`
            : `Dropping one meal out a week frees ${W(e.outCost)}, which is ${W(e.outCost * 12)} a term. That's usually the single easiest cut in a student budget.`,
      };
    },
    related: [`price-unit`, `meal-cost`, `safe-daily`],
  },
  {
    id: `price-unit`,
    name: `Price Per Unit`,
    category: `Finance`,
    icon: `tag`,
    time: `20 sec`,
    description: `Which size is actually cheaper — the answer supermarkets bury.`,
    inputs: [
      {
        key: `priceA`,
        label: `Option A price`,
        type: `number`,
        unit: `£`,
        prefill: () => 1.5,
      },
      {
        key: `sizeA`,
        label: `Option A size`,
        type: `number`,
        unit: `g/ml`,
        prefill: () => 500,
      },
      {
        key: `priceB`,
        label: `Option B price`,
        type: `number`,
        unit: `£`,
        prefill: () => 2.6,
      },
      {
        key: `sizeB`,
        label: `Option B size`,
        type: `number`,
        unit: `g/ml`,
        prefill: () => 1e3,
      },
    ],
    compute: (e) => {
      let t = e.sizeA > 0 ? (e.priceA / e.sizeA) * 100 : 0,
        n = e.sizeB > 0 ? (e.priceB / e.sizeB) * 100 : 0,
        r = t <= n ? `A` : `B`,
        i = Math.abs(t - n);
      return {
        headline: {
          value: `Option ${r}`,
          label: `Better value`,
          sub: `${W(Math.min(t, n))} vs ${W(Math.max(t, n))} per 100`,
        },
        rows: [
          {
            label: `Option A per 100`,
            value: W(t),
          },
          {
            label: `Option B per 100`,
            value: W(n),
          },
        ],
        explanation: `Option ${r} costs ${W(i)} less per 100${i === 0 ? `` : ` units`}, which is ${t && n ? Math.round((i / Math.max(t, n)) * 100) : 0}% cheaper.`,
        recommendation:
          r === `B` && e.sizeB > e.sizeA * 2
            ? `The bigger pack is cheaper per unit, but only if you use it. Bulk buying fresh food you then throw away is the most common way students lose money while feeling frugal.`
            : `Supermarket shelf labels show price per unit in small print — this is the number to compare, not the headline price.`,
      };
    },
    related: [`weekly-food`, `cost-compare`],
  },
  {
    id: `discount`,
    name: `Discount & Sale Price`,
    category: `Finance`,
    icon: `tag`,
    time: `15 sec`,
    description: `What it actually costs after the discount, and what you save.`,
    inputs: [
      {
        key: `price`,
        label: `Original price`,
        type: `number`,
        unit: `£`,
        prefill: () => 60,
      },
      {
        key: `off`,
        label: `Discount`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 90,
        step: 1,
        prefill: () => 20,
      },
      {
        key: `extra`,
        label: `Extra student discount`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 30,
        step: 1,
        prefill: () => 10,
      },
    ],
    compute: (e) => {
      let t = e.price * (1 - e.off / 100),
        n = t * (1 - e.extra / 100),
        r = e.price - n;
      return {
        headline: {
          value: W(n),
          label: `You pay`,
          sub: `${W(r)} off (${Math.round((r / (e.price || 1)) * 100)}%)`,
        },
        rows: [
          {
            label: `After ${e.off}% off`,
            value: W(t),
          },
          {
            label: `After ${e.extra}% student`,
            value: W(n),
          },
        ],
        explanation:
          e.extra > 0
            ? `Stacked discounts multiply rather than add — ${e.off}% then ${e.extra}% is ${Math.round((r / (e.price || 1)) * 100)}% off in total, not ${e.off + e.extra}%.`
            : `${e.off}% off ${W(e.price)} saves you ${W(r)}.`,
        recommendation: `A discount only saves money on something you were going to buy anyway. £60 down to £43 is still £43 out of a budget that had other plans for it.`,
      };
    },
    related: [`percentage`, `cost-compare`],
  },
  {
    id: `tip`,
    name: `Tip & Split`,
    category: `Finance`,
    icon: `users`,
    time: `15 sec`,
    description: `Tip, total and per-person share in one go.`,
    inputs: [
      {
        key: `bill`,
        label: `Bill`,
        type: `number`,
        unit: `£`,
        prefill: () => 48,
      },
      {
        key: `tip`,
        label: `Tip`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 25,
        step: 1,
        prefill: () => 10,
      },
      {
        key: `people`,
        label: `People`,
        type: `slider`,
        min: 1,
        max: 12,
        step: 1,
        prefill: () => 4,
      },
    ],
    compute: (e) => {
      let t = (e.bill * e.tip) / 100,
        n = e.bill + t;
      return {
        headline: {
          value: W(n / e.people),
          label: `Each`,
          sub: `${W(n)} total including ${W(t)} tip`,
        },
        rows: [
          {
            label: `Tip`,
            value: W(t),
          },
          {
            label: `Total`,
            value: W(n),
          },
        ],
        explanation: `A ${e.tip}% tip on ${W(e.bill)} is ${W(t)}, making ${W(n / e.people)} each between ${e.people}.`,
        recommendation: `Check the bill before adding anything — a service charge is often already on it, and paying twice is the most common restaurant mistake.`,
      };
    },
    related: [`bill-split`, `percentage`],
  },
  {
    id: `subscriptions`,
    name: `Subscription Audit`,
    category: `Finance`,
    icon: `tag`,
    time: `1 min`,
    description: `What your subscriptions really cost over a year.`,
    inputs: [
      {
        key: `count`,
        label: `Number of subscriptions`,
        type: `slider`,
        min: 1,
        max: 15,
        step: 1,
        prefill: (e) => Math.max(1, (e.bills || []).length),
      },
      {
        key: `average`,
        label: `Average monthly cost`,
        type: `number`,
        unit: `£`,
        prefill: () => 8,
      },
      {
        key: `unused`,
        label: `How many you barely use`,
        type: `slider`,
        min: 0,
        max: 15,
        step: 1,
        prefill: () => 2,
      },
    ],
    compute: (e) => {
      let t = e.count * e.average,
        n = t * 12,
        r = Math.min(e.unused, e.count) * e.average * 12;
      return {
        headline: {
          value: G(n),
          label: `Per year`,
          sub: `${W(t)} a month across ${e.count}`,
        },
        bars: [
          {
            label: `Used`,
            value: G(n - r),
            pct: n > 0 ? ((n - r) / n) * 100 : 0,
            color: `var(--mint)`,
          },
          {
            label: `Barely used`,
            value: G(r),
            pct: n > 0 ? (r / n) * 100 : 0,
            color: `var(--coral)`,
          },
        ],
        explanation: `${e.count} subscriptions at ${W(e.average)} average is ${G(n)} a year. ${G(r)} of that is on ones you said you barely use.`,
        recommendation:
          r > 0
            ? `Cancelling the ${e.unused} you don't use frees ${W(r / 12)} a month — ${G(r)} a year, which is most of an emergency fund.`
            : `Worth re-checking each term. Subscriptions are designed to be invisible, and student discounts frequently expire without a warning email.`,
      };
    },
    related: [`budget-planner`, `emergency-fund`],
  },
  {
    id: `wage`,
    name: `Part-Time Wage`,
    category: `Finance`,
    icon: `wallet`,
    time: `30 sec`,
    description: `What your shifts actually add up to, per week, month and term.`,
    inputs: [
      {
        key: `rate`,
        label: `Hourly rate`,
        type: `number`,
        unit: `£`,
        prefill: () => 11.44,
      },
      {
        key: `hours`,
        label: `Hours per week`,
        type: `slider`,
        min: 0,
        max: 40,
        step: 1,
        prefill: () => 12,
      },
      {
        key: `weeks`,
        label: `Weeks worked per term`,
        type: `slider`,
        min: 1,
        max: 20,
        step: 1,
        prefill: () => 12,
      },
    ],
    compute: (e) => {
      let t = e.rate * e.hours;
      return {
        headline: {
          value: W(t),
          label: `Per week`,
          sub: `${W(t * 4.33)} a month`,
        },
        rows: [
          {
            label: `Per term`,
            value: G(t * e.weeks),
          },
          {
            label: `Over a year (term-time only)`,
            value: G(t * e.weeks * 3),
          },
        ],
        explanation: `${e.hours} hours at ${W(e.rate)} is ${W(t)} a week, or ${G(t * e.weeks)} across a ${e.weeks}-week term.`,
        recommendation:
          e.hours > 20
            ? `Over 20 hours a week alongside a full-time degree is where grades usually start paying for the income. ${W(t)} is real money, but so is a classification band.`
            : `Ten to fifteen hours is generally manageable. At ${e.hours} you're within that, and ${G(t * e.weeks)} a term meaningfully changes your position.`,
      };
    },
    related: [`takehome`, `loan-survival`, `safe-daily`],
  },
  {
    id: `weighted-grade`,
    name: `Weighted Grade`,
    category: `Academics`,
    icon: `book`,
    time: `1 min`,
    description: `Your real module mark, with each assessment counted by its weight.`,
    inputs: [
      {
        key: `s1`,
        label: `Assessment 1 score`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 1,
        prefill: (e) => e.firstScores?.[0] ?? 65,
      },
      {
        key: `w1`,
        label: `Assessment 1 weight`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 5,
        prefill: () => 30,
      },
      {
        key: `s2`,
        label: `Assessment 2 score`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 1,
        prefill: (e) => e.firstScores?.[1] ?? 70,
      },
      {
        key: `w2`,
        label: `Assessment 2 weight`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 5,
        prefill: () => 30,
      },
      {
        key: `s3`,
        label: `Assessment 3 score`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 1,
        prefill: (e) => e.firstScores?.[2] ?? 60,
      },
      {
        key: `w3`,
        label: `Assessment 3 weight`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 5,
        prefill: () => 40,
      },
    ],
    compute: (e) => {
      let t = e.w1 + e.w2 + e.w3,
        n = t > 0 ? (e.s1 * e.w1 + e.s2 * e.w2 + e.s3 * e.w3) / t : 0,
        r =
          n >= 70 ? `First` : n >= 60 ? `2:1` : n >= 50 ? `2:2` : n >= 40 ? `Third` : `Below pass`;
      return {
        headline: {
          value: `${U(n, 1)}%`,
          label: r,
          sub: t === 100 ? `Full module` : `${t}% of the module weighted`,
        },
        ring: {
          pct: Jo(n, 0, 100),
          label: r,
        },
        bars: [
          {
            label: `Assessment 1 (${e.w1}%)`,
            value: `${e.s1}%`,
            pct: e.s1,
            color: `var(--cobalt)`,
          },
          {
            label: `Assessment 2 (${e.w2}%)`,
            value: `${e.s2}%`,
            pct: e.s2,
            color: `var(--mint)`,
          },
          {
            label: `Assessment 3 (${e.w3}%)`,
            value: `${e.s3}%`,
            pct: e.s3,
            color: `var(--amber)`,
          },
        ],
        explanation:
          t === 100
            ? `Weighted across all three, your module mark is ${U(n, 1)}%, a ${r}.`
            : `Your weights add up to ${t}%, not 100% — the result is scaled to what you've entered.`,
        recommendation: (() => {
          let n = Math.max(e.w1, e.w2, e.w3);
          return `Assessment ${n === e.w1 ? 1 : n === e.w2 ? 2 : 3} carries ${n}% — a ten-point improvement there moves your module mark by ${U((n * 10) / (t || 100), 1)} points, more than the other two combined in most cases.`;
        })(),
      };
    },
    related: [`required-grade`, `classification`, `module-average`],
  },
  {
    id: `required-grade`,
    name: `What Do I Need?`,
    category: `Academics`,
    icon: `target`,
    time: `30 sec`,
    description: `The mark you need in what's left to hit the grade you want.`,
    inputs: [
      {
        key: `current`,
        label: `Mark so far`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 1,
        prefill: (e) => Math.round(e.currentAvg || 65),
      },
      {
        key: `done`,
        label: `Module completed so far`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 95,
        step: 5,
        prefill: () => 60,
      },
      {
        key: `want`,
        label: `Grade you want`,
        type: `slider`,
        unit: `%`,
        min: 40,
        max: 90,
        step: 1,
        prefill: () => 70,
      },
    ],
    compute: (e) => {
      let t = 100 - e.done,
        n = t > 0 ? (e.want * 100 - e.current * e.done) / t : 0,
        r = n <= 100;
      return {
        headline: {
          value: r ? `${U(n, 1)}%` : `Not reachable`,
          label: r ? `Needed in the final ${t}%` : `${e.want}% is out of reach`,
          sub: `Currently ${e.current}% across ${e.done}% of the module`,
        },
        ring: {
          pct: Jo(n, 0, 100),
          label: r ? `${U(n, 1)}% required` : `Above 100%`,
        },
        rows: [
          {
            label: `Max possible overall`,
            value: `${U((e.current * e.done + 100 * t) / 100, 1)}%`,
          },
          {
            label: `If you get 70%`,
            value: `${U((e.current * e.done + 70 * t) / 100, 1)}%`,
          },
        ],
        explanation: r
          ? `With ${e.current}% banked across ${e.done}% of the module, you need ${U(n, 1)}% in the remaining ${t}%.`
          : `Even a perfect ${t}% only gets you to ${U((e.current * e.done + 100 * t) / 100, 1)}%. ${e.want}% isn't reachable in this module any more.`,
        recommendation: r
          ? n > 85
            ? `${U(n, 1)}% is a very high bar for a single piece of work. Plan for it properly — start early, use the marking criteria as a specification, and get feedback before you submit.`
            : n < 40
              ? `You only need ${U(n, 1)}% to secure this. It's effectively banked — don't spend more time here than a module still in play.`
              : `${U(n, 1)}% is around your current standard, so this is achievable without heroics. Keep doing what you've been doing.`
          : `Aim at the band you can still reach and put the effort into a module where it's not yet decided. Chasing an impossible target is where students lose two modules instead of one.`,
      };
    },
    related: [`weighted-grade`, `classification`, `study-hours`],
  },
  {
    id: `classification`,
    name: `Degree Classification`,
    category: `Academics`,
    icon: `award`,
    time: `1 min`,
    description: `Where your degree lands, and what the final year has to do.`,
    inputs: [
      {
        key: `y2`,
        label: `Year 2 average`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 1,
        prefill: (e) => Math.round(e.currentAvg || 65),
      },
      {
        key: `y3`,
        label: `Expected final year average`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 1,
        prefill: (e) => Math.round(e.currentAvg || 65),
      },
      {
        key: `weight`,
        label: `Final year weighting`,
        type: `slider`,
        unit: `%`,
        min: 50,
        max: 100,
        step: 5,
        prefill: () => 70,
      },
    ],
    compute: (e) => {
      let t = (e.y2 * (100 - e.weight) + e.y3 * e.weight) / 100,
        n =
          t >= 70 ? `First` : t >= 60 ? `2:1` : t >= 50 ? `2:2` : t >= 40 ? `Third` : `Below pass`,
        r = t >= 70 ? null : t >= 60 ? 70 : t >= 50 ? 60 : 50,
        i = r ? (r * 100 - e.y2 * (100 - e.weight)) / e.weight : null;
      return {
        headline: {
          value: `${U(t, 1)}%`,
          label: n,
          sub: `Final year weighted at ${e.weight}%`,
        },
        ring: {
          pct: Jo(t, 0, 100),
          label: n,
        },
        rows: [
          {
            label: `Year 2 contributes`,
            value: `${U((e.y2 * (100 - e.weight)) / 100, 1)} points`,
          },
          {
            label: `Final year contributes`,
            value: `${U((e.y3 * e.weight) / 100, 1)} points`,
          },
        ],
        explanation: `A ${e.y2}% second year and a ${e.y3}% final year, weighted ${100 - e.weight}/${e.weight}, comes out at ${U(t, 1)}% — a ${n}.`,
        recommendation:
          r && i <= 100
            ? `A ${r === 70 ? `First` : r === 60 ? `2:1` : `2:2`} needs ${U(i, 1)}% in your final year. That's ${U(i - e.y3, 1)} points above your current expectation — a real gap but not an unusual one.`
            : r
              ? `A ${r === 70 ? `First` : `2:1`} would need over 100% in your final year, so it isn't reachable. ${n} is your realistic target — protect it rather than chasing what's gone.`
              : `You're in First-class territory. The job now is holding it — final year is where students most often drop a band through workload rather than ability.`,
      };
    },
    related: [`required-grade`, `weighted-grade`, `module-average`],
  },
  {
    id: `module-average`,
    name: `Module Average`,
    category: `Academics`,
    icon: `book`,
    time: `30 sec`,
    description: `Your credit-weighted average across every module.`,
    inputs: [
      {
        key: `count`,
        label: `Modules`,
        type: `slider`,
        min: 1,
        max: 8,
        step: 1,
        prefill: (e) => (e.moduleAverages || []).length || 5,
      },
      {
        key: `avg`,
        label: `Average mark`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 1,
        prefill: (e) => Math.round(e.currentAvg || 65),
      },
      {
        key: `worst`,
        label: `Weakest module`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 100,
        step: 1,
        prefill: () => 52,
      },
    ],
    compute: (e) => {
      let t = e.count > 1 ? (e.avg * e.count - e.worst) / (e.count - 1) : e.avg,
        n = e.avg >= 70 ? `First` : e.avg >= 60 ? `2:1` : e.avg >= 50 ? `2:2` : `Third`;
      return {
        headline: {
          value: `${U(e.avg, 1)}%`,
          label: n,
          sub: `Across ${e.count} modules`,
        },
        rows: [
          {
            label: `Without your weakest`,
            value: `${U(t, 1)}%`,
          },
          {
            label: `Weakest module costs you`,
            value: `${U(t - e.avg, 1)} points`,
          },
        ],
        explanation: `Your weakest module pulls the average down by ${U(t - e.avg, 1)} points. Without it you'd be at ${U(t, 1)}%.`,
        recommendation:
          t - e.avg > 2
            ? `One weak module is doing a lot of damage. Ten points there is worth more than five points across everything else, and it's usually easier to get.`
            : `Your marks are even across modules, which means gains have to come from raising the whole standard rather than rescuing one.`,
      };
    },
    related: [`weighted-grade`, `classification`],
  },
  {
    id: `study-hours`,
    name: `Study Hours Planner`,
    category: `Academics`,
    icon: `clock`,
    time: `1 min`,
    description: `How much independent study your week actually needs.`,
    inputs: [
      {
        key: `modules`,
        label: `Modules this term`,
        type: `slider`,
        min: 1,
        max: 8,
        step: 1,
        prefill: (e) => (e.moduleAverages || []).length || 5,
      },
      {
        key: `contact`,
        label: `Contact hours per week`,
        type: `slider`,
        min: 0,
        max: 30,
        step: 1,
        prefill: (e) => e.contactHours || 12,
      },
      {
        key: `target`,
        label: `Total study week`,
        type: `slider`,
        unit: ` hrs`,
        min: 20,
        max: 50,
        step: 1,
        prefill: () => 35,
      },
    ],
    compute: (e) => {
      let t = Math.max(0, e.target - e.contact),
        n = t / Math.max(1, e.modules);
      return {
        headline: {
          value: `${U(t, 1)} hrs`,
          label: `Independent study per week`,
          sub: `${U(n, 1)} hrs per module`,
        },
        bars: [
          {
            label: `Contact hours`,
            value: `${e.contact} hrs`,
            pct: (e.contact / e.target) * 100,
            color: `var(--cobalt)`,
          },
          {
            label: `Independent study`,
            value: `${U(t, 1)} hrs`,
            pct: (t / e.target) * 100,
            color: `var(--mint)`,
          },
        ],
        rows: [
          {
            label: `Per day (5-day week)`,
            value: `${U(t / 5, 1)} hrs`,
          },
          {
            label: `Blocks of 2 hours`,
            value: `${Math.round(t / 2)} a week`,
          },
        ],
        explanation: `A ${e.target}-hour study week with ${e.contact} contact hours leaves ${U(t, 1)} hours of independent work — ${U(n, 1)} per module.`,
        recommendation:
          t / 5 > 5
            ? `${U(t / 5, 1)} hours a day of independent study is a lot to sustain. Two protected two-hour blocks that actually happen beat a plan that assumes six.`
            : `Book ${Math.round(t / 2)} two-hour blocks into your calendar like lectures. Scheduled study happens; intended study doesn't.`,
      };
    },
    related: [`pomodoro`, `attendance`, `reading-time`],
  },
  {
    id: `attendance`,
    name: `Attendance`,
    category: `Academics`,
    icon: `clock`,
    time: `20 sec`,
    description: `Where your attendance stands and how many you can afford to miss.`,
    inputs: [
      {
        key: `total`,
        label: `Sessions this term`,
        type: `number`,
        prefill: () => 60,
      },
      {
        key: `attended`,
        label: `Attended so far`,
        type: `number`,
        prefill: () => 48,
      },
      {
        key: `required`,
        label: `Required attendance`,
        type: `slider`,
        unit: `%`,
        min: 50,
        max: 100,
        step: 5,
        prefill: () => 80,
      },
    ],
    compute: (e) => {
      let t = e.total > 0 ? (e.attended / e.total) * 100 : 0,
        n = Math.floor(e.total - (e.required / 100) * e.total - (e.total - e.attended));
      return {
        headline: {
          value: `${U(t, 1)}%`,
          label: `Attendance`,
          sub: `${e.attended} of ${e.total} sessions`,
        },
        ring: {
          pct: Jo(t, 0, 100),
          label: t >= e.required ? `Above requirement` : `Below requirement`,
        },
        rows: [
          {
            label: `Requirement`,
            value: `${e.required}%`,
          },
          {
            label: n >= 0 ? `You can still miss` : `Sessions to make up`,
            value: `${Math.abs(n)}`,
          },
        ],
        explanation:
          t >= e.required
            ? `You're ${U(t - e.required, 1)} points above the ${e.required}% requirement and can miss ${Math.max(0, n)} more without dropping below it.`
            : `You're ${U(e.required - t, 1)} points below requirement. Attending everything from here gets you to ${U(((e.attended + (e.total - e.attended)) / e.total) * 100, 1)}%.`,
        recommendation:
          t < e.required
            ? `Low attendance is usually flagged automatically, and it's a common trigger for visa and funding checks as well as academic ones. Talk to your personal tutor before it becomes a formal process — a known reason is treated very differently from silence.`
            : `Attendance correlates with marks more strongly than almost anything else students control. Being in the room is a cheap way to protect a grade.`,
      };
    },
    related: [`study-hours`, `workload`],
  },
  {
    id: `pomodoro`,
    name: `Pomodoro Planner`,
    category: `Academics`,
    icon: `clock`,
    time: `20 sec`,
    description: `How many focused blocks a task needs, and how long that really takes.`,
    inputs: [
      {
        key: `hours`,
        label: `Work to do`,
        type: `slider`,
        unit: ` hrs`,
        min: 1,
        max: 40,
        step: 1,
        prefill: () => 8,
      },
      {
        key: `focus`,
        label: `Focus block`,
        type: `slider`,
        unit: ` min`,
        min: 15,
        max: 90,
        step: 5,
        prefill: () => 25,
      },
      {
        key: `brk`,
        label: `Break`,
        type: `slider`,
        unit: ` min`,
        min: 3,
        max: 20,
        step: 1,
        prefill: () => 5,
      },
    ],
    compute: (e) => {
      let t = Math.ceil((e.hours * 60) / e.focus),
        n = (t * (e.focus + e.brk)) / 60;
      return {
        headline: {
          value: `${t} blocks`,
          label: `of ${e.focus} minutes`,
          sub: `${U(n, 1)} hours including breaks`,
        },
        rows: [
          {
            label: `Total break time`,
            value: `${U((t * e.brk) / 60, 1)} hrs`,
          },
          {
            label: `Blocks per day over a week`,
            value: `${Math.ceil(t / 5)}`,
          },
        ],
        explanation: `${e.hours} hours of work in ${e.focus}-minute blocks is ${t} sessions, taking ${U(n, 1)} hours of real time once breaks are counted.`,
        recommendation:
          e.focus > 60
            ? `Blocks over an hour tend to decay in the second half. Most people do their best work in 45 to 90 minutes, but only if the break is real — a break spent scrolling doesn't restore much.`
            : `Spread over a week that's ${Math.ceil(t / 5)} blocks a day, which is a manageable ask. Doing it all in one sitting is where plans like this usually fail.`,
      };
    },
    related: [`study-hours`, `workload`],
  },
  {
    id: `workload`,
    name: `Deadline Workload`,
    category: `Academics`,
    icon: `target`,
    time: `1 min`,
    description: `Whether the work left actually fits in the days left.`,
    inputs: [
      {
        key: `hours`,
        label: `Hours of work remaining`,
        type: `slider`,
        unit: ` hrs`,
        min: 1,
        max: 100,
        step: 1,
        prefill: () => 20,
      },
      {
        key: `days`,
        label: `Days until deadline`,
        type: `slider`,
        min: 1,
        max: 60,
        step: 1,
        prefill: (e) => e.daysToNextDeadline || 7,
      },
      {
        key: `available`,
        label: `Hours you can work per day`,
        type: `slider`,
        unit: ` hrs`,
        min: 1,
        max: 12,
        step: 0.5,
        prefill: () => 3,
      },
    ],
    compute: (e) => {
      let t = e.days * e.available,
        n = e.hours / e.days,
        r = t >= e.hours;
      return {
        headline: {
          value: `${U(n, 1)} hrs`,
          label: `Needed per day`,
          sub: r
            ? `You have ${U(t - e.hours, 1)} hours of slack`
            : `${U(e.hours - t, 1)} hours short`,
        },
        ring: {
          pct: Jo((t / Math.max(1, e.hours)) * 100, 0, 100),
          label: r ? `Fits` : `Doesn't fit`,
        },
        rows: [
          {
            label: `Your capacity`,
            value: `${U(t, 1)} hrs`,
          },
          {
            label: `Work remaining`,
            value: `${e.hours} hrs`,
          },
        ],
        explanation: r
          ? `${U(n, 1)} hours a day for ${e.days} days covers it, with ${U(t - e.hours, 1)} hours spare for the things that will go wrong.`
          : `At ${e.available} hours a day you can do ${U(t, 1)} of the ${e.hours} hours needed. This does not fit.`,
        recommendation: r
          ? n > e.available * 0.8
            ? `This fits but with almost no slack. A single bad day breaks it, so start today rather than tomorrow.`
            : `Comfortable. Start with the hardest section while the pressure is low — that's the part that expands if you leave it.`
          : `You need either ${U(e.hours / e.days, 1)} hours a day instead of ${e.available}, or an extension. Ask now — universities are far more sympathetic to a request made a week out than one made an hour before.`,
      };
    },
    related: [`study-hours`, `pomodoro`, `required-grade`],
  },
  {
    id: `reading-time`,
    name: `Reading Time`,
    category: `Academics`,
    icon: `book`,
    time: `20 sec`,
    description: `How long a reading list actually takes.`,
    inputs: [
      {
        key: `pages`,
        label: `Pages to read`,
        type: `number`,
        prefill: () => 60,
      },
      {
        key: `wpm`,
        label: `Your reading speed`,
        type: `slider`,
        unit: ` wpm`,
        min: 100,
        max: 400,
        step: 10,
        prefill: () => 200,
      },
      {
        key: `density`,
        label: `Difficulty`,
        type: `select`,
        options: [`Light`, `Standard`, `Dense academic`],
        prefill: () => `Dense academic`,
      },
    ],
    compute: (e) => {
      let t =
          {
            Light: 250,
            Standard: 400,
            "Dense academic": 550,
          }[e.density] || 400,
        n =
          {
            Light: 1,
            Standard: 1.2,
            "Dense academic": 1.8,
          }[e.density] || 1.2,
        r = ((e.pages * t) / e.wpm) * n;
      return {
        headline: {
          value: `${U(r / 60, 1)} hrs`,
          label: `To read it properly`,
          sub: `${e.pages} pages at ${e.wpm} wpm`,
        },
        rows: [
          {
            label: `Per page`,
            value: `${U(r / Math.max(1, e.pages), 1)} min`,
          },
          {
            label: `Split over a week`,
            value: `${U(r / 60 / 5, 1)} hrs a day`,
          },
        ],
        explanation: `Dense academic text reads far slower than the raw word count suggests — this applies a ${n}× factor for note-taking and re-reading, which is where the time actually goes.`,
        recommendation:
          r / 60 > 6
            ? `This is more reading than most weeks have room for. Read the introduction and conclusion of each piece first, then decide which three deserve the full treatment. Reading everything badly is worse than reading half of it properly.`
            : `Book it as ${Math.ceil(r / 60 / 1.5)} sessions of 90 minutes rather than trying to do it in one.`,
      };
    },
    related: [`study-hours`, `pomodoro`],
  },
  {
    id: `takehome`,
    name: `Take-Home Pay`,
    category: `Career`,
    icon: `briefcase`,
    time: `1 min`,
    description: `What actually reaches your account after tax, NI and student loan.`,
    inputs: [
      {
        key: `salary`,
        label: `Gross salary`,
        type: `number`,
        unit: `£`,
        prefill: () => 28e3,
      },
      {
        key: `plan`,
        label: `Student loan plan`,
        type: `select`,
        options: [`None`, `Plan 1`, `Plan 2`, `Plan 4`, `Plan 5`, `Postgraduate`],
        prefill: () => `Plan 5`,
      },
      {
        key: `pension`,
        label: `Pension contribution`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 15,
        step: 1,
        prefill: () => 5,
      },
    ],
    compute: (e) => {
      let t = (e.salary * e.pension) / 100,
        n = e.salary - t,
        r = es(n),
        i = ts(n),
        a = Qo[e.plan] ?? 1 / 0,
        o = $o[e.plan] || 0.09,
        s = Number.isFinite(a) ? Math.max(0, e.salary - a) * o : 0,
        c = e.salary - t - r - i - s;
      return {
        headline: {
          value: G(c / 12),
          label: `Per month`,
          sub: `${G(c)} a year take-home`,
        },
        bars: [
          {
            label: `Take-home`,
            value: G(c),
            pct: (c / e.salary) * 100,
            color: `var(--mint)`,
          },
          {
            label: `Income tax`,
            value: G(r),
            pct: (r / e.salary) * 100,
            color: `var(--coral)`,
          },
          {
            label: `National Insurance`,
            value: G(i),
            pct: (i / e.salary) * 100,
            color: `var(--amber)`,
          },
          {
            label: `Student loan`,
            value: G(s),
            pct: (s / e.salary) * 100,
            color: `var(--cobalt)`,
          },
          {
            label: `Pension`,
            value: G(t),
            pct: (t / e.salary) * 100,
            color: `var(--skyblue)`,
          },
        ],
        rows: [
          {
            label: `Per week`,
            value: W(c / 52),
          },
          {
            label: `Effective deduction rate`,
            value: `${U(((e.salary - c) / e.salary) * 100, 1)}%`,
          },
        ],
        explanation: `On ${G(e.salary)} you keep ${G(c)} — ${U((c / e.salary) * 100)}% of it. Student loan repayments are ${o * 100}% of everything above ${Number.isFinite(a) ? G(a) : `—`}, not of your whole salary.`,
        recommendation:
          e.pension === 0
            ? `A pension contribution comes out before tax, so 5% costs you less than 5% of your take-home. Most graduate employers match it, and declining the match is turning down part of the salary.`
            : `Your ${e.pension}% pension costs ${G(t)} gross but only about ${G(t * 0.8)} of take-home, because it's deducted before tax.`,
        improve: [
          `Figures use 2025/26 UK thresholds — these change every April`,
          `Scotland has different income tax bands`,
          `Assumes a standard tax code with no other income`,
        ],
      };
    },
    related: [`hourly-annual`, `commute`, `grad-savings`],
  },
  {
    id: `hourly-annual`,
    name: `Hourly ↔ Annual`,
    category: `Career`,
    icon: `briefcase`,
    time: `20 sec`,
    description: `Convert between an hourly rate and a salary, properly.`,
    inputs: [
      {
        key: `rate`,
        label: `Hourly rate`,
        type: `number`,
        unit: `£`,
        prefill: () => 14,
      },
      {
        key: `hours`,
        label: `Hours per week`,
        type: `slider`,
        min: 1,
        max: 60,
        step: 1,
        prefill: () => 37.5,
      },
      {
        key: `holiday`,
        label: `Paid holiday`,
        type: `slider`,
        unit: ` weeks`,
        min: 0,
        max: 8,
        step: 1,
        prefill: () => 5.6,
      },
    ],
    compute: (e) => {
      let t = e.rate * e.hours * 52,
        n = 52 - e.holiday;
      return {
        headline: {
          value: G(t),
          label: `Annual equivalent`,
          sub: `${W(e.rate)}/hr × ${e.hours} hrs`,
        },
        rows: [
          {
            label: `Per month`,
            value: G(t / 12),
          },
          {
            label: `Per week`,
            value: W(e.rate * e.hours),
          },
          {
            label: `Effective rate over worked weeks`,
            value: W(t / (n * e.hours)),
          },
        ],
        explanation: `${W(e.rate)} an hour over ${e.hours} hours is ${G(t)} a year. With ${e.holiday} weeks of paid holiday, your effective rate across weeks actually worked is ${W(t / (n * e.hours))}.`,
        recommendation: `When comparing a salaried job against hourly work, compare the effective rate rather than the headline — paid holiday, sick pay and pension are worth several pounds an hour that never appear in the rate.`,
      };
    },
    related: [`takehome`, `wage`],
  },
  {
    id: `commute`,
    name: `Commute Cost`,
    category: `Career`,
    icon: `briefcase`,
    time: `30 sec`,
    description: `What getting to work costs you a year, in money and hours.`,
    inputs: [
      {
        key: `cost`,
        label: `Cost per day`,
        type: `number`,
        unit: `£`,
        prefill: () => 6.5,
      },
      {
        key: `days`,
        label: `Days per week`,
        type: `slider`,
        min: 1,
        max: 7,
        step: 1,
        prefill: () => 3,
      },
      {
        key: `minutes`,
        label: `Minutes each way`,
        type: `slider`,
        min: 5,
        max: 120,
        step: 5,
        prefill: () => 40,
      },
      {
        key: `weeks`,
        label: `Weeks per year`,
        type: `slider`,
        min: 20,
        max: 52,
        step: 1,
        prefill: () => 46,
      },
    ],
    compute: (e) => {
      let t = e.cost * e.days * e.weeks,
        n = (e.minutes * 2 * e.days * e.weeks) / 60;
      return {
        headline: {
          value: G(t),
          label: `Per year`,
          sub: `${U(n)} hours of your life`,
        },
        rows: [
          {
            label: `Per month`,
            value: W(t / 12),
          },
          {
            label: `Working days spent travelling`,
            value: `${U(n / 7.5, 1)}`,
          },
        ],
        explanation: `${W(e.cost)} a day, ${e.days} days a week is ${G(t)} a year — and ${U(n)} hours, which is ${U(n / 7.5, 1)} working days of unpaid time.`,
        recommendation: `A job paying ${G(2e3)} more but costing ${G(t)} to reach is worth ${G(2e3 - t)}. Always compare offers after commuting, and count the hours as well as the money — they're the part you can't get back.`,
      };
    },
    related: [`takehome`, `hourly-annual`],
  },
  {
    id: `placement-salary`,
    name: `Placement Salary`,
    category: `Career`,
    icon: `briefcase`,
    time: `1 min`,
    description: `What a placement year leaves you with once rent and travel come out.`,
    inputs: [
      {
        key: `salary`,
        label: `Placement salary (annual)`,
        type: `number`,
        unit: `£`,
        prefill: () => 21e3,
      },
      {
        key: `months`,
        label: `Placement length`,
        type: `slider`,
        unit: ` months`,
        min: 3,
        max: 15,
        step: 1,
        prefill: () => 12,
      },
      {
        key: `rent`,
        label: `Rent per month`,
        type: `number`,
        unit: `£`,
        prefill: () => 600,
      },
      {
        key: `living`,
        label: `Other costs per month`,
        type: `number`,
        unit: `£`,
        prefill: () => 450,
      },
    ],
    compute: (e) => {
      let t = (e.salary / 12) * e.months,
        n = es(e.salary) * (e.months / 12),
        r = ts(e.salary) * (e.months / 12),
        i = t - n - r,
        a = (e.rent + e.living) * e.months,
        o = i - a;
      return {
        headline: {
          value: o >= 0 ? G(o) : `${G(Math.abs(o))} short`,
          label: o >= 0 ? `Left at the end` : `Shortfall`,
          sub: `${G(i)} take-home over ${e.months} months`,
        },
        bars: [
          {
            label: `Rent`,
            value: G(e.rent * e.months),
            pct: i > 0 ? ((e.rent * e.months) / i) * 100 : 0,
            color: `var(--coral)`,
          },
          {
            label: `Living costs`,
            value: G(e.living * e.months),
            pct: i > 0 ? ((e.living * e.months) / i) * 100 : 0,
            color: `var(--amber)`,
          },
          {
            label: `Left over`,
            value: G(Math.max(0, o)),
            pct: i > 0 ? (Math.max(0, o) / i) * 100 : 0,
            color: `var(--mint)`,
          },
        ],
        rows: [
          {
            label: `Take-home per month`,
            value: G(i / e.months),
          },
          {
            label: `Saved per month`,
            value: G(o / e.months),
          },
        ],
        explanation: `${G(e.salary)} pro-rated over ${e.months} months is ${G(t)} gross, ${G(i)} after tax and NI. Rent and living take ${G(a)}.`,
        recommendation:
          o < 0
            ? `This placement costs you money to do. That can still be the right call for the experience, but go in knowing the number and having the gap funded rather than discovering it in month three.`
            : `Saving ${G(o)} across the year is a genuinely strong position to start final year in. Budget for the first month separately — deposit, travel and setup all land before you're paid.`,
      };
    },
    related: [`takehome`, `rent-afford`, `grad-savings`],
  },
  {
    id: `grad-savings`,
    name: `Savings After Graduation`,
    category: `Career`,
    icon: `trend`,
    time: `1 min`,
    description: `What a graduate salary leaves you to save each month.`,
    inputs: [
      {
        key: `salary`,
        label: `Graduate salary`,
        type: `number`,
        unit: `£`,
        prefill: () => 3e4,
      },
      {
        key: `rent`,
        label: `Rent per month`,
        type: `number`,
        unit: `£`,
        prefill: () => 800,
      },
      {
        key: `living`,
        label: `Living costs per month`,
        type: `number`,
        unit: `£`,
        prefill: () => 600,
      },
      {
        key: `plan`,
        label: `Student loan plan`,
        type: `select`,
        options: [`None`, `Plan 1`, `Plan 2`, `Plan 4`, `Plan 5`],
        prefill: () => `Plan 5`,
      },
    ],
    compute: (e) => {
      let t = Qo[e.plan] ?? 1 / 0,
        n = Number.isFinite(t) ? Math.max(0, e.salary - t) * 0.09 : 0,
        r = (e.salary - es(e.salary) - ts(e.salary) - n) / 12,
        i = r - e.rent - e.living;
      return {
        headline: {
          value: G(Math.max(0, i)),
          label: `Spare per month`,
          sub: `${G(r)} take-home`,
        },
        bars: [
          {
            label: `Rent`,
            value: G(e.rent),
            pct: (e.rent / r) * 100,
            color: `var(--coral)`,
          },
          {
            label: `Living`,
            value: G(e.living),
            pct: (e.living / r) * 100,
            color: `var(--amber)`,
          },
          {
            label: `Spare`,
            value: G(Math.max(0, i)),
            pct: (Math.max(0, i) / r) * 100,
            color: `var(--mint)`,
          },
        ],
        rows: [
          {
            label: `Saved in a year`,
            value: G(i * 12),
          },
          {
            label: `Student loan repaid`,
            value: `${G(n)} a year`,
          },
        ],
        explanation: `On ${G(e.salary)} you take home ${G(r)} a month. Rent and living leave ${G(i)} spare — ${U((i / r) * 100)}% of your pay.`,
        recommendation:
          i < r * 0.1
            ? `Under 10% spare is fragile — one broken boiler and it's a credit card. If rent is over 35% of take-home, that's the number to attack rather than the small stuff.`
            : `Saving even half of ${G(i)} is ${G(i * 6)} a year. Set it to move automatically on payday; saving what's left at month end almost never works.`,
      };
    },
    related: [`takehome`, `compound`, `commute`],
  },
  {
    id: `calories`,
    name: `Calorie Target`,
    category: `Health`,
    icon: `flame`,
    time: `1 min`,
    description: `Your maintenance calories and a target for your goal.`,
    inputs: [
      {
        key: `weight`,
        label: `Weight`,
        type: `number`,
        unit: `kg`,
        prefill: () => 75,
      },
      {
        key: `height`,
        label: `Height`,
        type: `number`,
        unit: `cm`,
        prefill: () => 178,
      },
      {
        key: `age`,
        label: `Age`,
        type: `number`,
        prefill: () => 20,
      },
      {
        key: `sex`,
        label: `Sex`,
        type: `select`,
        options: [`Male`, `Female`],
        prefill: () => `Male`,
      },
      {
        key: `activity`,
        label: `Activity`,
        type: `select`,
        options: [
          `Sedentary`,
          `Light (1-2 sessions)`,
          `Moderate (3-4)`,
          `Active (5-6)`,
          `Very active`,
        ],
        prefill: () => `Moderate (3-4)`,
      },
      {
        key: `goal`,
        label: `Goal`,
        type: `select`,
        options: [`Lose fat`, `Maintain`, `Build muscle`],
        prefill: (e) => (e.healthStats?.goal === `Build muscle` ? `Build muscle` : `Maintain`),
      },
    ],
    compute: (e, t) => {
      let n =
          e.sex === `Male`
            ? 10 * e.weight + 6.25 * e.height - 5 * e.age + 5
            : 10 * e.weight + 6.25 * e.height - 5 * e.age - 161,
        r =
          n *
          ({
            Sedentary: 1.2,
            "Light (1-2 sessions)": 1.375,
            "Moderate (3-4)": 1.55,
            "Active (5-6)": 1.725,
            "Very active": 1.9,
          }[e.activity] || 1.55),
        i =
          {
            "Lose fat": -0.15,
            Maintain: 0,
            "Build muscle": 0.12,
          }[e.goal] || 0,
        a = r * (1 + i);
      return {
        headline: {
          value: `${U(a)} kcal`,
          label: `To ${e.goal.toLowerCase()}`,
          sub: `Maintenance is ${U(r)} kcal`,
        },
        rows: [
          {
            label: `BMR (at rest)`,
            value: `${U(n)} kcal`,
          },
          {
            label: `Maintenance`,
            value: `${U(r)} kcal`,
          },
          {
            label: `Weekly change`,
            value: `${U(((a - r) * 7) / 7700, 2)} kg`,
          },
        ],
        explanation: `Mifflin-St Jeor puts your resting burn at ${U(n)} kcal. Multiplied for ${e.activity.toLowerCase()} activity that's ${U(r)}, and ${i === 0 ? `maintenance is that figure` : `a ${Math.abs(i * 100)}% ${i > 0 ? `surplus` : `deficit`} gives ${U(a)}`}.`,
        recommendation:
          e.goal === `Build muscle`
            ? `A modest surplus of ${U(a - r)} kcal is enough — bigger surpluses add fat rather than muscle. Expect roughly ${U(((a - r) * 7) / 7700, 2)}kg a week, which is slow on purpose.`
            : e.goal === `Lose fat`
              ? `A ${U(r - a)} kcal deficit is about ${U(((r - a) * 7) / 7700, 2)}kg a week. Faster than 1% of bodyweight a week costs you muscle and is very hard to sustain through a term.`
              : `Maintenance is the right target more often than students think — especially in a deadline week, when a deficit costs you focus you can't spare.`,
        action: {
          label: `Set as my calorie goal`,
          apply: (e) => e.setHealthGoal(`calorieGoal`, U(a)),
        },
      };
    },
    related: [`protein`, `macros`, `bmi`],
  },
  {
    id: `protein`,
    name: `Protein Target`,
    category: `Health`,
    icon: `flame`,
    time: `30 sec`,
    description: `How much protein you actually need for your goal.`,
    inputs: [
      {
        key: `weight`,
        label: `Weight`,
        type: `number`,
        unit: `kg`,
        prefill: () => 75,
      },
      {
        key: `goal`,
        label: `Goal`,
        type: `select`,
        options: [`General health`, `Lose fat`, `Build muscle`],
        prefill: (e) =>
          e.healthStats?.goal === `Build muscle` ? `Build muscle` : `General health`,
      },
      {
        key: `training`,
        label: `Training days per week`,
        type: `slider`,
        min: 0,
        max: 7,
        step: 1,
        prefill: (e) => e.weeklySessions ?? 3,
      },
    ],
    compute: (e) => {
      let t =
          ({
            "General health": 1.2,
            "Lose fat": 2,
            "Build muscle": 1.8,
          }[e.goal] || 1.4) + (e.training >= 5 ? 0.2 : e.training >= 3 ? 0.1 : 0),
        n = e.weight * t;
      return {
        headline: {
          value: `${U(n)}g`,
          label: `Protein per day`,
          sub: `${t.toFixed(1)}g per kg of bodyweight`,
        },
        rows: [
          {
            label: `Per meal (3 meals)`,
            value: `${U(n / 3)}g`,
          },
          {
            label: `Roughly`,
            value: `${U(n / 25)} palm-sized portions`,
          },
        ],
        explanation: `At ${e.weight}kg with ${e.training} training days, ${t.toFixed(1)}g per kg gives ${U(n)}g a day — about ${U(n / 3)}g per meal.`,
        recommendation:
          e.goal === `Lose fat`
            ? `Protein matters most in a deficit, because it's what stops you losing muscle alongside fat. ${U(n)}g is a high target — eggs, Greek yoghurt, tinned fish and frozen chicken are the cheap ways to hit it.`
            : `${U(n / 3)}g per meal is roughly a palm-sized portion of meat or fish, a tin of tuna, or 200g of Greek yoghurt. Spreading it across meals works better than one large hit.`,
        action: {
          label: `Set as my protein goal`,
          apply: (e) => e.setHealthGoal(`proteinGoal`, U(n)),
        },
      };
    },
    related: [`calories`, `macros`, `meal-cost`],
  },
  {
    id: `macros`,
    name: `Macro Split`,
    category: `Health`,
    icon: `flame`,
    time: `1 min`,
    description: `Turn a calorie target into grams of protein, carbs and fat.`,
    inputs: [
      {
        key: `calories`,
        label: `Daily calories`,
        type: `number`,
        unit: `kcal`,
        prefill: (e) => e.healthStats?.calorieGoal || 2600,
      },
      {
        key: `protein`,
        label: `Protein`,
        type: `slider`,
        unit: `%`,
        min: 15,
        max: 45,
        step: 1,
        prefill: () => 30,
      },
      {
        key: `fat`,
        label: `Fat`,
        type: `slider`,
        unit: `%`,
        min: 15,
        max: 45,
        step: 1,
        prefill: () => 25,
      },
    ],
    compute: (e) => {
      let t = Jo(e.protein, 0, 100),
        n = Jo(e.fat, 0, 100 - t),
        r = 100 - t - n,
        i = (e.calories * t) / 100 / 4,
        a = (e.calories * n) / 100 / 9,
        o = (e.calories * r) / 100 / 4;
      return {
        headline: {
          value: `${U(i)}g`,
          label: `Protein per day`,
          sub: `${U(o)}g carbs · ${U(a)}g fat`,
        },
        bars: [
          {
            label: `Protein (${t}%)`,
            value: `${U(i)}g`,
            pct: t,
            color: `var(--mint)`,
          },
          {
            label: `Carbs (${r}%)`,
            value: `${U(o)}g`,
            pct: r,
            color: `var(--amber)`,
          },
          {
            label: `Fat (${n}%)`,
            value: `${U(a)}g`,
            pct: n,
            color: `var(--cobalt)`,
          },
        ],
        explanation: `Protein and carbs are 4 kcal per gram, fat is 9 — which is why a 25% fat share is far fewer grams than a 25% carb share.`,
        recommendation:
          r < 30
            ? `Carbs at ${r}% is low for anyone training or revising hard. Carbohydrate is what fuels both, and cutting it is the fastest route to flat sessions and flat afternoons.`
            : `This split is sensible. Hit protein first, let carbs fill the gap around training, and don't drive fat below about 20% — it matters for hormones and for feeling full.`,
        action: {
          label: `Set these as my goals`,
          apply: (t) =>
            t.setHealthGoals({
              calorieGoal: U(e.calories),
              proteinGoal: U(i),
              carbsGoal: U(o),
              fatsGoal: U(a),
            }),
        },
      };
    },
    related: [`calories`, `protein`],
  },
  {
    id: `bmi`,
    name: `BMI & Healthy Range`,
    category: `Health`,
    icon: `heart`,
    time: `20 sec`,
    description: `Your BMI, what it means, and the weight range it corresponds to.`,
    inputs: [
      {
        key: `weight`,
        label: `Weight`,
        type: `number`,
        unit: `kg`,
        prefill: () => 75,
      },
      {
        key: `height`,
        label: `Height`,
        type: `number`,
        unit: `cm`,
        prefill: () => 178,
      },
    ],
    compute: (e) => {
      let t = e.height / 100,
        n = t > 0 ? e.weight / (t * t) : 0,
        r = n < 18.5 ? `Underweight` : n < 25 ? `Healthy range` : n < 30 ? `Overweight` : `Obese`,
        i = 18.5 * t * t,
        a = 24.9 * t * t;
      return {
        headline: {
          value: U(n, 1),
          label: r,
          sub: `Healthy range: ${U(i, 1)}–${U(a, 1)} kg`,
        },
        ring: {
          pct: Jo(((n - 15) / 20) * 100, 0, 100),
          label: r,
        },
        rows: [
          {
            label: `Healthy weight range`,
            value: `${U(i, 1)}–${U(a, 1)} kg`,
          },
          {
            label: n < 18.5 || n >= 25 ? `To reach healthy range` : `You are`,
            value:
              n < 18.5
                ? `+${U(i - e.weight, 1)} kg`
                : n >= 25
                  ? `−${U(e.weight - a, 1)} kg`
                  : `in range`,
          },
        ],
        explanation: `BMI ignores muscle mass entirely, so it reads high for anyone who lifts and can read normal for someone carrying very little muscle. It's a population screening tool, not a verdict on an individual.`,
        recommendation:
          r === `Healthy range`
            ? `Nothing to act on here. If you're training, waist measurement and how your clothes fit tell you more than this number will.`
            : `Treat this as one data point rather than a target. A ${U(Math.abs(n < 18.5 ? i - e.weight : e.weight - a), 1)}kg change at a sustainable rate takes a few months — and if you're training regularly, BMI is the wrong measure for you.`,
      };
    },
    related: [`calories`, `weight-plan`, `protein`],
  },
  {
    id: `weight-plan`,
    name: `Weight Change Planner`,
    category: `Health`,
    icon: `trend`,
    time: `1 min`,
    description: `How long a weight goal takes at a sustainable rate.`,
    inputs: [
      {
        key: `current`,
        label: `Current weight`,
        type: `number`,
        unit: `kg`,
        prefill: () => 75,
      },
      {
        key: `target`,
        label: `Target weight`,
        type: `number`,
        unit: `kg`,
        prefill: () => 82,
      },
      {
        key: `rate`,
        label: `Change per week`,
        type: `slider`,
        unit: ` kg`,
        min: 0.1,
        max: 1,
        step: 0.05,
        prefill: () => 0.25,
      },
    ],
    compute: (e) => {
      let t = e.target - e.current,
        n = Math.abs(t) / e.rate,
        r = ((t > 0 ? 1 : -1) * (e.rate * 7700)) / 7;
      return {
        headline: {
          value: `${U(n)} weeks`,
          label: t > 0 ? `To gain ${U(Math.abs(t), 1)}kg` : `To lose ${U(Math.abs(t), 1)}kg`,
          sub: `${U(Math.abs(r))} kcal ${t > 0 ? `surplus` : `deficit`} a day`,
        },
        rows: [
          {
            label: `In months`,
            value: `${U(n / 4.33, 1)}`,
          },
          {
            label: `Daily calorie change`,
            value: `${r > 0 ? `+` : ``}${U(r)} kcal`,
          },
        ],
        explanation: `A kilo of body mass is roughly 7,700 kcal, so ${e.rate}kg a week needs about ${U(Math.abs(r))} kcal a day ${t > 0 ? `above` : `below`} maintenance.`,
        recommendation:
          e.rate > 0.5
            ? `${e.rate}kg a week is aggressive. Losing that fast costs muscle; gaining that fast is mostly fat. Halving the rate doubles the time and roughly doubles the quality of the result.`
            : `${e.rate}kg a week is sustainable and largely invisible day to day — which is exactly why people abandon it. Track weekly averages rather than daily weights; daily fluctuation is water, not progress.`,
      };
    },
    related: [`calories`, `protein`, `bmi`],
  },
  {
    id: `water`,
    name: `Water Intake`,
    category: `Health`,
    icon: `droplet`,
    time: `20 sec`,
    description: `How much you should be drinking, adjusted for training.`,
    inputs: [
      {
        key: `weight`,
        label: `Weight`,
        type: `number`,
        unit: `kg`,
        prefill: () => 75,
      },
      {
        key: `training`,
        label: `Training today`,
        type: `slider`,
        unit: ` min`,
        min: 0,
        max: 180,
        step: 15,
        prefill: () => 45,
      },
      {
        key: `hot`,
        label: `Hot weather or heated rooms`,
        type: `select`,
        options: [`No`, `Yes`],
        prefill: () => `No`,
      },
    ],
    compute: (e) => {
      let t = e.weight * 0.033,
        n = (e.training / 60) * 0.6 + (e.hot === `Yes` ? 0.5 : 0),
        r = t + n;
      return {
        headline: {
          value: `${U(r, 1)} L`,
          label: `Today`,
          sub: `${U(r * 4)} glasses of 250ml`,
        },
        rows: [
          {
            label: `Baseline`,
            value: `${U(t, 1)} L`,
          },
          {
            label: `For training`,
            value: `${U(n, 1)} L`,
          },
        ],
        explanation: `About 33ml per kg of bodyweight is the usual baseline, plus roughly 600ml per hour of training${e.hot === `Yes` ? ` and more in heat` : ``}.`,
        recommendation: `Thirst is a late signal, and mild dehydration shows up as a headache and poor concentration long before you notice being thirsty — which in a library is easy to mistake for tiredness. A bottle on the desk does most of the work.`,
      };
    },
    related: [`calories`, `sleep-cycle`],
  },
  {
    id: `sleep-cycle`,
    name: `Sleep Cycle & Bedtime`,
    category: `Health`,
    icon: `moon`,
    time: `20 sec`,
    description: `When to go to bed to wake up between cycles rather than mid-cycle.`,
    inputs: [
      {
        key: `wake`,
        label: `Wake up at`,
        type: `time`,
        prefill: () => `07:30`,
      },
      {
        key: `cycles`,
        label: `Cycles`,
        type: `slider`,
        min: 3,
        max: 7,
        step: 1,
        prefill: () => 5,
      },
      {
        key: `fallAsleep`,
        label: `Minutes to fall asleep`,
        type: `slider`,
        min: 5,
        max: 45,
        step: 5,
        prefill: () => 15,
      },
    ],
    compute: (e) => {
      let [t, n] = String(e.wake || `07:30`)
          .split(`:`)
          .map(Number),
        r = t * 60 + n,
        i = (((r - e.cycles * 90 - e.fallAsleep) % 1440) + 1440) % 1440,
        a = (e) =>
          `${String(Math.floor(e / 60)).padStart(2, `0`)}:${String(e % 60).padStart(2, `0`)}`,
        o = (e.cycles * 90) / 60;
      return {
        headline: {
          value: a(i),
          label: `Go to bed at`,
          sub: `${o} hours of sleep, ${e.cycles} cycles`,
        },
        rows: [
          {
            label: `${e.cycles - 1} cycles instead`,
            value: a((((r - (e.cycles - 1) * 90 - e.fallAsleep) % 1440) + 1440) % 1440),
          },
          {
            label: `${e.cycles + 1} cycles instead`,
            value: a((((r - (e.cycles + 1) * 90 - e.fallAsleep) % 1440) + 1440) % 1440),
          },
        ],
        explanation: `A sleep cycle averages about 90 minutes. Waking at the end of one rather than in the middle is why six hours can sometimes feel better than seven.`,
        recommendation:
          o < 7
            ? `${o} hours is below what most adults need. Cycle timing helps at the margins, but it doesn't substitute for the hours — five well-timed cycles still isn't eight hours.`
            : `A consistent wake time matters more than a consistent bedtime. Fix ${a(r)} first and your body will move bedtime towards ${a(i)} on its own within a week.`,
      };
    },
    related: [`sleep-debt`, `water`],
  },
  {
    id: `sleep-debt`,
    name: `Sleep Debt`,
    category: `Health`,
    icon: `moon`,
    time: `20 sec`,
    description: `How far behind you are, and what it actually takes to recover.`,
    inputs: [
      {
        key: `target`,
        label: `Your target`,
        type: `slider`,
        unit: ` hrs`,
        min: 6,
        max: 10,
        step: 0.5,
        prefill: (e) => e.sleepGoal || 8,
      },
      {
        key: `actual`,
        label: `Average this week`,
        type: `slider`,
        unit: ` hrs`,
        min: 3,
        max: 10,
        step: 0.1,
        prefill: (e) => U(e.sleepAvg7 || 6.5, 1),
      },
      {
        key: `weeks`,
        label: `Weeks like this`,
        type: `slider`,
        min: 1,
        max: 12,
        step: 1,
        prefill: () => 2,
      },
    ],
    compute: (e) => {
      let t = Math.max(0, (e.target - e.actual) * 7),
        n = t * e.weeks;
      return {
        headline: {
          value: `${U(n, 1)} hrs`,
          label: `Sleep debt`,
          sub: `${U(t, 1)} hrs a week for ${e.weeks} weeks`,
        },
        ring: {
          pct: Jo((e.actual / e.target) * 100, 0, 100),
          label: `${U(e.actual, 1)}h of a ${e.target}h target`,
        },
        rows: [
          {
            label: `Extra per night to clear in a fortnight`,
            value: `${U(n / 14, 1)} hrs`,
          },
          {
            label: `Nights of full sleep to break even`,
            value: `${U(n / Math.max(0.5, e.target - e.actual))}`,
          },
        ],
        explanation: `Averaging ${U(e.actual, 1)} hours against a ${e.target}-hour target loses ${U(t, 1)} hours a week. Over ${e.weeks} weeks that's ${U(n, 1)} hours.`,
        recommendation:
          n > 10
            ? `Recovery sleep restores some function but not all of it — the cost of those weeks has largely been paid already, in worse revision and shorter temper. Adding ${U(n / 14, 1)} hours a night for a fortnight is the realistic route back, not one enormous weekend.`
            : `You're close enough that a couple of earlier nights clears it. The trap is a long weekend lie-in, which shifts your body clock and makes Monday night worse.`,
      };
    },
    related: [`sleep-cycle`, `calories`],
  },
  {
    id: `calories-burned`,
    name: `Calories Burned`,
    category: `Health`,
    icon: `flame`,
    time: `20 sec`,
    description: `Roughly what a session burns, by activity and duration.`,
    inputs: [
      {
        key: `weight`,
        label: `Weight`,
        type: `number`,
        unit: `kg`,
        prefill: () => 75,
      },
      {
        key: `activity`,
        label: `Activity`,
        type: `select`,
        options: [
          `Walking`,
          `Running (10 km/h)`,
          `Cycling`,
          `Weights`,
          `Football`,
          `Swimming`,
          `Gym class`,
        ],
        prefill: () => `Weights`,
      },
      {
        key: `minutes`,
        label: `Duration`,
        type: `slider`,
        unit: ` min`,
        min: 10,
        max: 180,
        step: 5,
        prefill: () => 45,
      },
    ],
    compute: (e) => {
      let t =
        ((({
          Walking: 3.5,
          "Running (10 km/h)": 10,
          Cycling: 7.5,
          Weights: 5,
          Football: 8,
          Swimming: 7,
          "Gym class": 6.5,
        }[e.activity] || 5) *
          3.5 *
          e.weight) /
          200) *
        e.minutes;
      return {
        headline: {
          value: `${U(t)} kcal`,
          label: `${e.minutes} min of ${e.activity.toLowerCase()}`,
          sub: `${U(t / e.minutes, 1)} kcal a minute`,
        },
        rows: [
          {
            label: `Three times a week`,
            value: `${U(t * 3)} kcal`,
          },
          {
            label: `Roughly`,
            value: `${U(t / 250, 1)} meals' worth`,
          },
        ],
        explanation: `Based on MET values, which are population averages — real burn varies with fitness, intensity and body composition by a wide margin.`,
        recommendation: `Don't eat back exercise calories precisely; these estimates run high, and doing so is the most common reason a deficit quietly stops working. Train for what it does to your strength, sleep and mood — the calorie number is the least interesting part.`,
      };
    },
    related: [`calories`, `running-pace`, `weight-plan`],
  },
  {
    id: `running-pace`,
    name: `Running Pace`,
    category: `Health`,
    icon: `heart`,
    time: `20 sec`,
    description: `Pace, finish time and split for any distance.`,
    inputs: [
      {
        key: `distance`,
        label: `Distance`,
        type: `number`,
        unit: `km`,
        prefill: () => 5,
      },
      {
        key: `minutes`,
        label: `Target time`,
        type: `slider`,
        unit: ` min`,
        min: 10,
        max: 300,
        step: 1,
        prefill: () => 28,
      },
    ],
    compute: (e) => {
      let t = e.distance > 0 ? e.minutes / e.distance : 0,
        n = Math.floor(t),
        r = Math.round((t - n) * 60),
        i = e.minutes > 0 ? (e.distance / e.minutes) * 60 : 0;
      return {
        headline: {
          value: `${n}:${String(r).padStart(2, `0`)}/km`,
          label: `Pace`,
          sub: `${U(i, 1)} km/h`,
        },
        rows: [
          {
            label: `5k at this pace`,
            value: `${U(t * 5, 1)} min`,
          },
          {
            label: `10k at this pace`,
            value: `${U(t * 10, 1)} min`,
          },
          {
            label: `Half marathon`,
            value: `${U((t * 21.1) / 60, 2)} hrs`,
          },
        ],
        explanation: `${e.distance}km in ${e.minutes} minutes is ${n}:${String(r).padStart(2, `0`)} per kilometre.`,
        recommendation: `Most improvement comes from running the easy runs genuinely easy — conversational pace, roughly 60–90 seconds slower than this. Running every session at target pace is the most common way people stop improving.`,
      };
    },
    related: [`calories-burned`, `heart-rate`],
  },
  {
    id: `heart-rate`,
    name: `Heart Rate Zones`,
    category: `Health`,
    icon: `heart`,
    time: `20 sec`,
    description: `Your training zones, and what each one is actually for.`,
    inputs: [
      {
        key: `age`,
        label: `Age`,
        type: `number`,
        prefill: () => 20,
      },
      {
        key: `resting`,
        label: `Resting heart rate`,
        type: `slider`,
        unit: ` bpm`,
        min: 40,
        max: 90,
        step: 1,
        prefill: () => 62,
      },
    ],
    compute: (e) => {
      let t = 208 - 0.7 * e.age,
        n = t - e.resting,
        r = (t, r) => `${U(e.resting + n * t)}–${U(e.resting + n * r)}`;
      return {
        headline: {
          value: `${U(t)} bpm`,
          label: `Estimated max heart rate`,
          sub: `Resting ${e.resting} bpm`,
        },
        rows: [
          {
            label: `Zone 1 · Recovery`,
            value: `${r(0.5, 0.6)} bpm`,
          },
          {
            label: `Zone 2 · Endurance`,
            value: `${r(0.6, 0.7)} bpm`,
          },
          {
            label: `Zone 3 · Tempo`,
            value: `${r(0.7, 0.8)} bpm`,
          },
          {
            label: `Zone 4 · Threshold`,
            value: `${r(0.8, 0.9)} bpm`,
          },
          {
            label: `Zone 5 · Max`,
            value: `${r(0.9, 1)} bpm`,
          },
        ],
        explanation: `Uses the Karvonen method, which factors in your resting rate rather than age alone — it's meaningfully more accurate for anyone reasonably fit.`,
        recommendation: `Most people train too hard on easy days and too easy on hard days. Zone 2 should feel almost boringly comfortable; if you can't hold a conversation, you're not in it.`,
      };
    },
    related: [`running-pace`, `calories-burned`],
  },
  {
    id: `meal-cost`,
    name: `Cost Per Meal`,
    category: `Health`,
    icon: `food`,
    time: `30 sec`,
    description: `What a batch-cooked meal actually costs per portion.`,
    inputs: [
      {
        key: `cost`,
        label: `Total ingredient cost`,
        type: `number`,
        unit: `£`,
        prefill: () => 7.5,
      },
      {
        key: `portions`,
        label: `Portions it makes`,
        type: `slider`,
        min: 1,
        max: 12,
        step: 1,
        prefill: () => 4,
      },
      {
        key: `protein`,
        label: `Protein per portion`,
        type: `number`,
        unit: `g`,
        prefill: () => 35,
      },
    ],
    compute: (e) => {
      let t = e.cost / Math.max(1, e.portions),
        n = e.protein > 0 ? (t / e.protein) * 100 : 0;
      return {
        headline: {
          value: W(t),
          label: `Per portion`,
          sub: `${e.protein}g protein each`,
        },
        rows: [
          {
            label: `Cost per 100g protein`,
            value: W(n),
          },
          {
            label: `A week of this`,
            value: W(t * 7),
          },
          {
            label: `vs one meal out (£9)`,
            value: t > 0 ? `${U(9 / t, 1)}× cheaper` : `Free`,
          },
        ],
        explanation:
          t > 0
            ? `${W(e.cost)} across ${e.portions} portions is ${W(t)} each — ${U(9 / t, 1)} times cheaper than a ${W(9)} meal out.`
            : `No ingredient cost entered, so there's nothing to compare yet.`,
        recommendation:
          t > 2.5
            ? `Over £2.50 a portion is high for home cooking. The usual culprits are fresh meat and pre-prepared ingredients; frozen chicken, lentils and tinned fish bring it down without changing the meal much.`
            : `${W(t)} a portion is genuinely good. Cooking one of these a week replaces ${U(e.portions)} decisions with one and saves roughly ${W((9 - t) * e.portions)} against eating out.`,
      };
    },
    related: [`weekly-food`, `protein`, `price-unit`],
  },
  {
    id: `goal-progress`,
    name: `Time Until Goal`,
    category: `Lifestyle`,
    icon: `target`,
    time: `30 sec`,
    description: `Whether your current rate actually gets you there in time.`,
    inputs: [
      {
        key: `target`,
        label: `Target`,
        type: `number`,
        prefill: () => 100,
      },
      {
        key: `current`,
        label: `Where you are now`,
        type: `number`,
        prefill: () => 32,
      },
      {
        key: `rate`,
        label: `Progress per week`,
        type: `number`,
        prefill: () => 4,
      },
      {
        key: `deadlineWeeks`,
        label: `Weeks you have`,
        type: `slider`,
        min: 1,
        max: 52,
        step: 1,
        prefill: () => 12,
      },
    ],
    compute: (e) => {
      let t = Math.max(0, e.target - e.current),
        n = e.rate > 0 ? t / e.rate : 1 / 0,
        r = e.target > 0 ? Jo((e.current / e.target) * 100, 0, 100) : 0,
        i = n <= e.deadlineWeeks,
        a = t / Math.max(1, e.deadlineWeeks);
      return {
        headline: {
          value: Number.isFinite(n) ? `${U(n, 1)} weeks` : `Never at this rate`,
          label: i ? `On track` : `Behind`,
          sub: `${U(r)}% complete`,
        },
        ring: {
          pct: r,
          label: `${e.current} of ${e.target}`,
        },
        rows: [
          {
            label: `Needed per week`,
            value: U(a, 2),
          },
          {
            label: `Your current rate`,
            value: U(e.rate, 2),
          },
        ],
        explanation: i
          ? `At ${e.rate} a week you finish in ${U(n, 1)} weeks, ${U(e.deadlineWeeks - n, 1)} weeks inside your deadline.`
          : `At ${e.rate} a week you'd need ${U(n, 1)} weeks, but you have ${e.deadlineWeeks}. You need ${U(a, 2)} a week instead.`,
        recommendation: i
          ? `You have slack. Protect it rather than slowing down — the weeks that go wrong are the ones you can't predict.`
          : `Closing the gap means raising your rate from ${U(e.rate, 2)} to ${U(a, 2)} a week, a ${U(((a - e.rate) / Math.max(0.01, e.rate)) * 100)}% increase. If that isn't realistic, moving the deadline is the honest fix.`,
      };
    },
    related: [`savings-goal`, `habit-progress`],
  },
  {
    id: `habit-progress`,
    name: `Habit Consistency`,
    category: `Lifestyle`,
    icon: `flame`,
    time: `20 sec`,
    description: `What your hit rate really is, and what it takes to move it.`,
    inputs: [
      {
        key: `days`,
        label: `Days tracked`,
        type: `number`,
        prefill: () => 30,
      },
      {
        key: `done`,
        label: `Days completed`,
        type: `number`,
        prefill: () => 22,
      },
      {
        key: `goal`,
        label: `Consistency goal`,
        type: `slider`,
        unit: `%`,
        min: 50,
        max: 100,
        step: 5,
        prefill: () => 80,
      },
    ],
    compute: (e) => {
      let t = e.days > 0 ? (e.done / e.days) * 100 : 0;
      Math.max(0, Math.ceil((e.goal / 100) * e.days) - e.done);
      let n = Math.ceil(Math.max(0, ((e.goal / 100) * e.days - e.done) / (1 - e.goal / 100 || 1)));
      return {
        headline: {
          value: `${U(t)}%`,
          label: `Consistency`,
          sub: `${e.done} of ${e.days} days`,
        },
        ring: {
          pct: Jo(t, 0, 100),
          label: t >= e.goal ? `Above your goal` : `${U(e.goal - t)} points to go`,
        },
        rows: [
          {
            label: `Missed days`,
            value: `${e.days - e.done}`,
          },
          {
            label: `To reach your goal`,
            value: t >= e.goal ? `Already there` : `${Math.max(0, n)} more days in a row`,
          },
        ],
        explanation: `${e.done} out of ${e.days} is ${U(t)}%. Your goal of ${e.goal}% would mean missing no more than ${Math.floor(e.days * (1 - e.goal / 100))} days in a period this long.`,
        recommendation:
          t >= e.goal
            ? `You're above target. The thing to protect now is never missing twice in a row — one miss is nothing, two is how habits end.`
            : `Getting to ${e.goal}% needs roughly ${Math.max(0, n)} consecutive days from here. Don't try to fix everything — pick the single easiest day of the week you keep missing and solve that one.`,
      };
    },
    related: [`goal-progress`, `time-audit`],
  },
  {
    id: `time-audit`,
    name: `Time Audit`,
    category: `Lifestyle`,
    icon: `clock`,
    time: `1 min`,
    description: `Where your week actually goes, and what's genuinely left.`,
    inputs: [
      {
        key: `sleep`,
        label: `Sleep per night`,
        type: `slider`,
        unit: ` hrs`,
        min: 4,
        max: 10,
        step: 0.5,
        prefill: (e) => U(e.sleepAvg7 || 7, 1),
      },
      {
        key: `study`,
        label: `Study per week`,
        type: `slider`,
        unit: ` hrs`,
        min: 0,
        max: 60,
        step: 1,
        prefill: () => 25,
      },
      {
        key: `work`,
        label: `Paid work per week`,
        type: `slider`,
        unit: ` hrs`,
        min: 0,
        max: 40,
        step: 1,
        prefill: () => 12,
      },
      {
        key: `commute`,
        label: `Travel per week`,
        type: `slider`,
        unit: ` hrs`,
        min: 0,
        max: 20,
        step: 0.5,
        prefill: () => 4,
      },
      {
        key: `screen`,
        label: `Screen time per day`,
        type: `slider`,
        unit: ` hrs`,
        min: 0,
        max: 10,
        step: 0.5,
        prefill: () => 3,
      },
    ],
    compute: (e) => {
      let t = e.sleep * 7,
        n = e.screen * 7,
        r = t + e.study + e.work + e.commute,
        i = 168 - r,
        a = i - n;
      return {
        headline: {
          value: `${U(Math.max(0, a), 1)} hrs`,
          label: `Genuinely free per week`,
          sub: `after sleep, study, work and screens`,
        },
        bars: [
          {
            label: `Sleep`,
            value: `${U(t)} hrs`,
            pct: (t / 168) * 100,
            color: `var(--cobalt)`,
          },
          {
            label: `Study`,
            value: `${e.study} hrs`,
            pct: (e.study / 168) * 100,
            color: `var(--mint)`,
          },
          {
            label: `Work`,
            value: `${e.work} hrs`,
            pct: (e.work / 168) * 100,
            color: `var(--amber)`,
          },
          {
            label: `Screens`,
            value: `${U(n)} hrs`,
            pct: (n / 168) * 100,
            color: `var(--coral)`,
          },
          {
            label: `Free`,
            value: `${U(Math.max(0, a))} hrs`,
            pct: (Math.max(0, a) / 168) * 100,
            color: `var(--skyblue)`,
          },
        ],
        rows: [
          {
            label: `Screen time a year`,
            value: `${U((n * 52) / 24)} days`,
          },
          {
            label: `Free time per day`,
            value: `${U(Math.max(0, a) / 7, 1)} hrs`,
          },
        ],
        explanation: `A week is 168 hours. Yours has ${U(r)} committed, leaving ${U(i, 1)} — and ${U(n)} of that goes on screens.`,
        recommendation:
          a < 14
            ? `Under two hours a day of genuinely free time is where burnout starts. Something has to give, and it's usually paid work or screens — study and sleep are the two that shouldn't.`
            : `${U(n)} hours a week on screens is ${U((n * 52) / 24)} days a year. Reclaiming a quarter of it gives you back ${U(n / 4, 1)} hours a week without touching anything you'd miss.`,
      };
    },
    related: [`study-hours`, `habit-progress`, `sleep-debt`],
  },
  {
    id: `chore-split`,
    name: `Chore Splitter`,
    category: `Lifestyle`,
    icon: `users`,
    time: `30 sec`,
    description: `A fair rota when people are home different amounts.`,
    inputs: [
      {
        key: `people`,
        label: `People`,
        type: `slider`,
        min: 2,
        max: 8,
        step: 1,
        prefill: () => 4,
      },
      {
        key: `chores`,
        label: `Chores per week`,
        type: `slider`,
        min: 1,
        max: 20,
        step: 1,
        prefill: () => 8,
      },
      {
        key: `yourDays`,
        label: `Days you're home`,
        type: `slider`,
        min: 1,
        max: 7,
        step: 1,
        prefill: () => 5,
      },
      {
        key: `avgDays`,
        label: `Average for everyone else`,
        type: `slider`,
        min: 1,
        max: 7,
        step: 1,
        prefill: () => 6,
      },
    ],
    compute: (e) => {
      let t = e.yourDays + (e.people - 1) * e.avgDays,
        n = t > 0 ? (e.chores * e.yourDays) / t : 0,
        r = e.chores / e.people;
      return {
        headline: {
          value: `${U(n, 1)}`,
          label: `Your chores per week`,
          sub: `Even split would be ${U(r, 1)}`,
        },
        rows: [
          {
            label: `Everyone else`,
            value: `${U((e.chores * e.avgDays) / t, 1)} each`,
          },
          {
            label: `Difference from even`,
            value: `${U(n - r, 1)}`,
          },
        ],
        explanation: `Weighting by nights actually at home gives you ${U(n, 1)} chores instead of ${U(r, 1)}.`,
        recommendation: `Rotas fail on ambiguity rather than fairness. Name the chore, name the person, name the day — 'kitchen, Sam, Sunday' works where 'everyone cleans up after themselves' never has.`,
      };
    },
    related: [`bill-split`, `household-cost`],
  },
  {
    id: `decision-matrix`,
    name: `Decision Matrix`,
    category: `Lifestyle`,
    icon: `target`,
    time: `1 min`,
    description: `Score two options against what actually matters to you.`,
    inputs: [
      {
        key: `aCost`,
        label: `Option A — cost score`,
        type: `slider`,
        min: 1,
        max: 10,
        step: 1,
        prefill: () => 7,
      },
      {
        key: `aTime`,
        label: `Option A — time score`,
        type: `slider`,
        min: 1,
        max: 10,
        step: 1,
        prefill: () => 5,
      },
      {
        key: `aValue`,
        label: `Option A — long-term value`,
        type: `slider`,
        min: 1,
        max: 10,
        step: 1,
        prefill: () => 8,
      },
      {
        key: `bCost`,
        label: `Option B — cost score`,
        type: `slider`,
        min: 1,
        max: 10,
        step: 1,
        prefill: () => 5,
      },
      {
        key: `bTime`,
        label: `Option B — time score`,
        type: `slider`,
        min: 1,
        max: 10,
        step: 1,
        prefill: () => 8,
      },
      {
        key: `bValue`,
        label: `Option B — long-term value`,
        type: `slider`,
        min: 1,
        max: 10,
        step: 1,
        prefill: () => 6,
      },
      {
        key: `weightValue`,
        label: `How much long-term value matters`,
        type: `slider`,
        unit: `×`,
        min: 1,
        max: 3,
        step: 0.5,
        prefill: () => 2,
      },
    ],
    compute: (e) => {
      let t = e.aCost + e.aTime + e.aValue * e.weightValue,
        n = e.bCost + e.bTime + e.bValue * e.weightValue,
        r = t === n ? `Tied` : t > n ? `Option A` : `Option B`,
        i = 20 + 10 * e.weightValue;
      return {
        headline: {
          value: r,
          label: r === `Tied` ? `No clear winner` : `Scores higher`,
          sub: `${U(t, 1)} vs ${U(n, 1)}`,
        },
        bars: [
          {
            label: `Option A`,
            value: U(t, 1),
            pct: (t / i) * 100,
            color: `var(--cobalt)`,
          },
          {
            label: `Option B`,
            value: U(n, 1),
            pct: (n / i) * 100,
            color: `var(--mint)`,
          },
        ],
        explanation: `Long-term value is weighted ${e.weightValue}×, which is what separates the two here — on cost and time alone the answer would be ${e.aCost + e.aTime > e.bCost + e.bTime ? `Option A` : `Option B`}.`,
        recommendation:
          Math.abs(t - n) < 2
            ? `These are close enough that the matrix isn't deciding it. When two options score this evenly, the honest read is that either would be fine — pick the reversible one and stop spending decision energy on it.`
            : `${r} wins by ${U(Math.abs(t - n), 1)} points. If that feels wrong, your real weightings aren't the ones you entered — which is itself useful information.`,
      };
    },
    related: [`goal-progress`, `time-audit`],
  },
  {
    id: `unit-convert`,
    name: `Unit Converter`,
    category: `Utilities`,
    icon: `sliders`,
    time: `10 sec`,
    description: `Length, weight, volume, speed, area and data — one converter.`,
    inputs: [
      {
        key: `kind`,
        label: `Type`,
        type: `select`,
        options: Object.keys(ns),
        prefill: () => `Weight`,
      },
      {
        key: `value`,
        label: `Value`,
        type: `number`,
        prefill: () => 70,
      },
      {
        key: `from`,
        label: `From`,
        type: `unit`,
        prefill: () => `kg`,
      },
      {
        key: `to`,
        label: `To`,
        type: `unit`,
        prefill: () => `lb`,
      },
    ],
    unitsFor: (e) => Object.keys(ns[e.kind] || ns.Length),
    compute: (e) => {
      let t = ns[e.kind] || ns.Length,
        n = t[e.from] ?? Object.values(t)[0],
        r = t[e.to] ?? Object.values(t)[0];
      return {
        headline: {
          value: `${U((e.value * n) / r, 4)}`,
          label: e.to,
          sub: `${e.value} ${e.from}`,
        },
        rows: Object.keys(t)
          .filter((t) => t !== e.from)
          .slice(0, 5)
          .map((r) => ({
            label: r,
            value: U((e.value * n) / t[r], 3),
          })),
        explanation: `1 ${e.from} = ${U(n / r, 6)} ${e.to}.`,
        recommendation: `Temperature isn't here because it isn't a ratio — 0°C isn't zero heat, so it needs its own conversion rather than a multiplier.`,
      };
    },
    related: [`temperature`, `percentage`],
  },
  {
    id: `temperature`,
    name: `Temperature`,
    category: `Utilities`,
    icon: `sliders`,
    time: `10 sec`,
    description: `Celsius, Fahrenheit and Kelvin.`,
    inputs: [
      {
        key: `value`,
        label: `Value`,
        type: `number`,
        prefill: () => 20,
      },
      {
        key: `from`,
        label: `From`,
        type: `select`,
        options: [`°C`, `°F`, `K`],
        prefill: () => `°C`,
      },
    ],
    compute: (e) => {
      let t =
        e.from === `°C` ? e.value : e.from === `°F` ? ((e.value - 32) * 5) / 9 : e.value - 273.15;
      return {
        headline: {
          value: `${U(t, 1)}°C`,
          label: `Celsius`,
          sub: `${U((t * 9) / 5 + 32, 1)}°F · ${U(t + 273.15, 1)}K`,
        },
        rows: [
          {
            label: `Fahrenheit`,
            value: `${U((t * 9) / 5 + 32, 1)}°F`,
          },
          {
            label: `Kelvin`,
            value: `${U(t + 273.15, 1)}K`,
          },
        ],
        explanation: `Celsius and Fahrenheit have different zero points as well as different scales, which is why you subtract before multiplying.`,
        recommendation:
          t < 16
            ? `Below about 16°C indoors is where damp and mould start becoming a problem in student housing — worth knowing when a landlord suggests turning the heating down.`
            : ``,
      };
    },
    related: [`unit-convert`],
  },
  {
    id: `percentage`,
    name: `Percentage`,
    category: `Utilities`,
    icon: `sliders`,
    time: `10 sec`,
    description: `Percentage of, percentage change, and what one number is of another.`,
    inputs: [
      {
        key: `a`,
        label: `First number`,
        type: `number`,
        prefill: () => 45,
      },
      {
        key: `b`,
        label: `Second number`,
        type: `number`,
        prefill: () => 60,
      },
      {
        key: `pct`,
        label: `Percentage`,
        type: `slider`,
        unit: `%`,
        min: 0,
        max: 200,
        step: 1,
        prefill: () => 15,
      },
    ],
    compute: (e) => {
      let t = e.a === 0 ? 0 : ((e.b - e.a) / Math.abs(e.a)) * 100;
      return {
        headline: {
          value: `${U(e.b === 0 ? 0 : (e.a / e.b) * 100, 2)}%`,
          label: `${e.a} is this much of ${e.b}`,
          sub: `Change from ${e.a} to ${e.b}: ${t > 0 ? `+` : ``}${U(t, 2)}%`,
        },
        rows: [
          {
            label: `${e.pct}% of ${e.a}`,
            value: U((e.a * e.pct) / 100, 3),
          },
          {
            label: `${e.a} plus ${e.pct}%`,
            value: U(e.a * (1 + e.pct / 100), 3),
          },
          {
            label: `${e.a} minus ${e.pct}%`,
            value: U(e.a * (1 - e.pct / 100), 3),
          },
          {
            label: `Percentage change`,
            value: `${t > 0 ? `+` : ``}${U(t, 2)}%`,
          },
        ],
        explanation: `A rise of 50% followed by a fall of 50% doesn't return you to the start — percentage changes compound against a moving base, which is where most percentage mistakes come from.`,
        recommendation: ``,
      };
    },
    related: [`discount`, `ratio`, `unit-convert`],
  },
  {
    id: `ratio`,
    name: `Ratio & Scale`,
    category: `Utilities`,
    icon: `sliders`,
    time: `10 sec`,
    description: `Simplify a ratio and scale a recipe or a split.`,
    inputs: [
      {
        key: `a`,
        label: `Part A`,
        type: `number`,
        prefill: () => 3,
      },
      {
        key: `b`,
        label: `Part B`,
        type: `number`,
        prefill: () => 5,
      },
      {
        key: `total`,
        label: `Scale to a total of`,
        type: `number`,
        prefill: () => 400,
      },
    ],
    compute: (e) => {
      let t = (e, n) => (n ? t(n, e % n) : e),
        n = t(Math.round(Math.abs(e.a)) || 1, Math.round(Math.abs(e.b)) || 1) || 1,
        r = e.a + e.b;
      return {
        headline: {
          value: `${U(e.a / n, 2)} : ${U(e.b / n, 2)}`,
          label: `Simplified`,
          sub: `${U(e.a)} : ${U(e.b)}`,
        },
        rows: [
          {
            label: `Scaled part A`,
            value: U(r ? (e.a / r) * e.total : 0, 2),
          },
          {
            label: `Scaled part B`,
            value: U(r ? (e.b / r) * e.total : 0, 2),
          },
          {
            label: `A as a percentage`,
            value: `${U(r ? (e.a / r) * 100 : 0, 1)}%`,
          },
        ],
        explanation: `Dividing both sides by ${n} gives the simplest whole form.`,
        recommendation: ``,
      };
    },
    related: [`percentage`, `unit-convert`],
  },
  {
    id: `date-diff`,
    name: `Date & Countdown`,
    category: `Utilities`,
    icon: `calendar`,
    time: `10 sec`,
    description: `Days between two dates, and how long until one.`,
    inputs: [
      {
        key: `from`,
        label: `From`,
        type: `date`,
        prefill: (e) => e.today,
      },
      {
        key: `to`,
        label: `To`,
        type: `date`,
        prefill: () => `2026-09-22`,
      },
    ],
    compute: (e) => {
      let t = Math.round((new Date(e.to) - new Date(e.from)) / Yo),
        n = Math.abs(t);
      return {
        headline: {
          value: `${n} days`,
          label: t >= 0 ? `Until then` : `Ago`,
          sub: `${U(n / 7, 1)} weeks · ${U(n / 30.44, 1)} months`,
        },
        rows: [
          {
            label: `Weeks`,
            value: U(n / 7, 1),
          },
          {
            label: `Months`,
            value: U(n / 30.44, 1),
          },
          {
            label: `Working days (approx)`,
            value: Math.round((n * 5) / 7),
          },
        ],
        explanation: `${n} days is ${U(n / 7, 1)} weeks, or about ${Math.round((n * 5) / 7)} working days.`,
        recommendation:
          t > 0 && t <= 21
            ? `Three weeks or less. If there's work attached to this date, it should already be started rather than planned.`
            : ``,
      };
    },
    related: [`age`, `workload`],
  },
  {
    id: `age`,
    name: `Age Calculator`,
    category: `Utilities`,
    icon: `calendar`,
    time: `10 sec`,
    description: `Exact age in years, months and days.`,
    inputs: [
      {
        key: `dob`,
        label: `Date of birth`,
        type: `date`,
        prefill: () => `2005-03-14`,
      },
    ],
    compute: (e, t) => {
      let n = new Date(e.dob),
        r = new Date(t.today),
        i = r.getFullYear() - n.getFullYear(),
        a = r.getMonth() - n.getMonth(),
        o = r.getDate() - n.getDate();
      if (o < 0) {
        --a;
        o += new Date(r.getFullYear(), r.getMonth(), 0).getDate();
      }
      if (a < 0) {
        --i;
        a += 12;
      }
      let s = Math.round((r - n) / Yo);
      return {
        headline: {
          value: `${i}`,
          label: `Years old`,
          sub: `${i} years, ${a} months, ${o} days`,
        },
        rows: [
          {
            label: `Total days`,
            value: s.toLocaleString(),
          },
          {
            label: `Total weeks`,
            value: Math.round(s / 7).toLocaleString(),
          },
        ],
        explanation: `Calculated against the app's current date, ${t.today}.`,
        recommendation: ``,
      };
    },
    related: [`date-diff`],
  },
  {
    id: `random`,
    name: `Random Number`,
    category: `Utilities`,
    icon: `sliders`,
    time: `5 sec`,
    description: `Pick a number, settle an argument, choose who does the washing up.`,
    inputs: [
      {
        key: `min`,
        label: `Minimum`,
        type: `number`,
        prefill: () => 1,
      },
      {
        key: `max`,
        label: `Maximum`,
        type: `number`,
        prefill: () => 6,
      },
      {
        key: `nudge`,
        label: `Reroll`,
        type: `slider`,
        min: 0,
        max: 20,
        step: 1,
        prefill: () => 0,
      },
    ],
    compute: (e) => {
      let t = Math.min(e.min, e.max),
        n = Math.max(e.min, e.max),
        r = (t * 7919 + n * 104729 + e.nudge * 15485863) % 2147483647,
        i = Math.abs(Math.sin(r) * 1e4) % 1;
      return {
        headline: {
          value: `${Math.floor(i * (n - t + 1)) + t}`,
          label: `Between ${t} and ${n}`,
          sub: `Move the Reroll slider for a new number`,
        },
        explanation: `The result is generated from your inputs, so it stays still while you type and changes when you reroll.`,
        recommendation: ``,
      };
    },
    related: [`chore-split`, `decision-matrix`],
  },
];
export const is = (e) => rs.find((t) => t.id === e) || null;
