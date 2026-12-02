import { $r, Qr, ei, ni, ti } from "../income/incomePlanner.js";
import { Br, Hr, Rr, Ur, Vr, zr } from "../year/academicPhase.js";
export const ri = {
  Money: {
    color: `var(--mint)`,
  },
  Food: {
    color: `var(--amber)`,
  },
  Career: {
    color: `var(--cobalt)`,
  },
  Wellbeing: {
    color: `var(--skyblue)`,
  },
};
export const ii = [
  {
    key: `no-spend-week`,
    area: `Money`,
    title: `A no-spend week`,
    days: 7,
    unit: `clean days`,
    target: 7,
    phases: [`term`, `coursework`, `exams`, `summer`, `startOfTerm`],
    why: `Seven days without a single non-essential purchase. Rent and food shopping still count as living; coffees, takeaways and impulse buys don't.`,
    payoff: `A typical student week of wants is £40–£60. That's the whole prize.`,
    verify: (e, t) => {
      let { clean, run } = ni(e, t, 7, Qr);
      return {
        progress: clean,
        target: 7,
        note: `${clean} of ${run} days clean so far.`,
      };
    },
  },
  {
    key: `cook-in`,
    area: `Food`,
    title: `Fourteen days, no takeaways`,
    days: 14,
    unit: `clean days`,
    target: 14,
    phases: [`term`, `coursework`, `summer`, `workingSummer`, `placementYear`],
    why: `Takeaways are the single biggest gap between what students think they spend and what they do.`,
    payoff: `Two weeks of cooking instead of ordering is usually £50–£80 back.`,
    verify: (e, t) => {
      let { clean: n, run: r } = ni(e, t, 14, (e) => e === `Takeaways`);
      return {
        progress: n,
        target: 14,
        note: `${n} of ${r} days without one.`,
      };
    },
  },
  {
    key: `coffee-fortnight`,
    area: `Money`,
    title: `Coffee-free fortnight`,
    days: 14,
    unit: `clean days`,
    target: 14,
    phases: [`term`, `coursework`, `exams`, `startOfTerm`],
    why: `Not because coffee is a moral failing — because it's the spend that never feels like spending.`,
    payoff: `At £3.50 a day that's about £49 over the fortnight.`,
    verify: (e, t) => {
      let { clean: n, run: r } = ni(e, t, 14, (e) => e === `Coffee`);
      return {
        progress: n,
        target: 14,
        note: `${n} of ${r} days without a bought coffee.`,
      };
    },
  },
  {
    key: `twenty-shop`,
    area: `Food`,
    title: `The £20 food week`,
    days: 7,
    unit: `£ spent`,
    target: 20,
    inverse: true,
    phases: [`term`, `coursework`, `exams`, `summer`, `workingSummer`],
    why: `One week of groceries for £20, using the Grocery Kit's cheap-week template rather than willpower.`,
    payoff: `It proves the number is possible, which is what makes the rest of the year negotiable.`,
    verify: (e, t) => {
      let n = ti(e, t, 7),
        r = ei(e, t, (e) => e === `Food`);
      return {
        progress: Math.round(r * 100) / 100,
        target: 20,
        note: `${Rr(r)} spent on food across ${n} day${n === 1 ? `` : `s`}.`,
      };
    },
  },
  {
    key: `five-a-day`,
    area: `Money`,
    title: `£5 a day, ten days`,
    days: 10,
    unit: `days under`,
    target: 10,
    phases: [`term`, `coursework`, `exams`, `summer`],
    why: `A hard daily ceiling on everything that isn't rent, bills or transport. Ten days is long enough to change a habit and short enough to finish.`,
    payoff: `Students who hold this for ten days usually find their baseline was £11–£14.`,
    verify: (e, t) => {
      let n = ti(e, t, 10),
        r = 0;
      for (let i = 0; i < n; i++) {
        let n = Ur(t, i);
        if (
          Br(
            (e.transactions || []).filter(
              (e) =>
                e.type === `expense` &&
                !$r.includes(e.category) &&
                String(e.date).slice(0, 10) === n,
            ),
            (e) => Math.abs(e.amount),
          ) <= 5
        ) {
          r++;
        }
      }
      return {
        progress: r,
        target: 10,
        note: `${r} of ${n} days at £5 or under.`,
      };
    },
  },
  {
    key: `bank-it`,
    area: `Money`,
    title: `Bank £150 before term`,
    days: 45,
    unit: `£ saved`,
    target: 150,
    phases: [`summer`, `workingSummer`, `placementYear`],
    why: `Summer money disappears because nothing separates it from spending money. This measures what actually reaches a savings goal.`,
    payoff: `£150 is roughly a month of food, or the deposit gap most students borrow for in October.`,
    baseline: (e) => Br(e.savingsGoals || [], (e) => e.current || 0),
    verify: (e, t, n) => {
      let r = Br(e.savingsGoals || [], (e) => e.current || 0),
        i = Math.max(0, r - (n || 0));
      return {
        progress: Math.round(i),
        target: 150,
        note: `${zr(i)} added to your savings goals since you started.`,
      };
    },
  },
  {
    key: `under-budget`,
    area: `Money`,
    title: `A month inside budget`,
    days: 30,
    unit: `£ spent`,
    target: null,
    inverse: true,
    phases: [
      `term`,
      `coursework`,
      `exams`,
      `summer`,
      `workingSummer`,
      `startOfTerm`,
      `placementYear`,
      `graduation`,
      `placementHunt`,
    ],
    why: `Not a cut — just the month where the number you set is the number you hit.`,
    payoff: `One clean month is what makes the next one predictable.`,
    verify: (e, t) => {
      let n = ti(e, t, 30),
        r = ei(e, t, () => true),
        i = e.totalBudget || 0;
      return {
        progress: Math.round(r),
        target: i,
        note: `${zr(r)} of ${zr(i)} spent, ${30 - n} day${30 - n == 1 ? `` : `s`} to go.`,
      };
    },
  },
  {
    key: `apply-five`,
    area: `Career`,
    title: `Five applications in a fortnight`,
    days: 14,
    unit: `applications`,
    target: 5,
    phases: [`summer`, `workingSummer`, `placementHunt`, `graduation`, `startOfTerm`],
    why: `Application rounds are a numbers game before they're a quality game, and summer is when the good ones open.`,
    payoff: `Five is roughly the point where the sixth stops feeling like an ordeal.`,
    baseline: (e) => (e.placements || []).length,
    verify: (e, t, n) => {
      let r = (e.placements || []).length;
      return {
        progress: Math.max(0, r - (n || 0)),
        target: 5,
        note: `${Math.max(0, r - (n || 0))} logged since you started.`,
      };
    },
  },
  {
    key: `sleep-fortnight`,
    area: `Wellbeing`,
    title: `Fourteen nights on target`,
    days: 14,
    unit: `nights`,
    target: 10,
    phases: [
      `term`,
      `coursework`,
      `exams`,
      `summer`,
      `workingSummer`,
      `placementYear`,
      `startOfTerm`,
      `graduation`,
      `placementHunt`,
    ],
    why: `Ten of fourteen nights at your sleep goal. Not perfection — a majority, which is what actually shifts an average.`,
    payoff: `Everything else on this page gets easier on the other side of it.`,
    verify: (e, t) => {
      let n = e.sleepGoal || 7,
        r = (e.sleepLog || []).filter(
          (r) => Vr(r.date, t) >= 0 && Hr(r.date, e.today) >= 0 && r.hours >= n - 0.25,
        ).length;
      return {
        progress: r,
        target: 10,
        note: `${r} night${r === 1 ? `` : `s`} at ${n}h or more since you started.`,
      };
    },
  },
];
export function ai(e, t) {
  let n = new Set((t?.active || []).map((e) => e.key)),
    r = new Set((t?.completed || []).map((e) => e.key));
  return ii.filter((t) => t.phases.includes(e?.key) && !n.has(t.key) && !r.has(t.key));
}
export function oi(e, t) {
  let n = ii.filter((e) => e.phases.includes(t?.key));
  return n.length ? n[new Date(e.today).getUTCMonth() % n.length] : null;
}
export function si(e, t) {
  let n = ii.find((e) => e.key === t.key);
  if (!n) {
    return null;
  }
  let r = n.verify(e, t.startedAt, t.baseline),
    i = ti(e, t.startedAt, n.days),
    a = r.target ?? n.target,
    o = a ? Math.min(100, Math.round((r.progress / a) * 100)) : 0,
    s = n.inverse ? i >= n.days && a != null && r.progress <= a : a != null && r.progress >= a,
    c = !!(n.inverse && a != null && r.progress > a);
  return {
    ...n,
    ...r,
    target: a,
    dayN: i,
    daysLeft: Math.max(0, n.days - i),
    pct: n.inverse && a ? Math.min(100, Math.round((r.progress / a) * 100)) : o,
    done: s,
    failed: c,
    startedAt: t.startedAt,
  };
}
export const ci = {
  active: [],
  completed: [],
};
export const li = [
  {
    key: `budget-real`,
    group: `Money`,
    title: `Build a budget you'd actually keep`,
    phases: [`startOfTerm`, `summer`, `workingSummer`, `term`],
    why: `Most student budgets fail because they're built on what you should spend rather than what you do.`,
    step: `Open Finance, look at the last month, and set the number 10% above what actually happened.`,
    tab: `budget`,
    section: `Budget`,
  },
  {
    key: `bank-switch`,
    group: `Money`,
    title: `Know what your bank account costs you`,
    phases: [`startOfTerm`, `summer`, `graduation`],
    why: `Student accounts differ by hundreds in interest-free overdraft, and almost nobody checks after year one.`,
    step: `Find your arranged overdraft limit and what happens the day you go past it.`,
  },
  {
    key: `credit`,
    group: `Money`,
    title: `Understand your credit file`,
    phases: [`graduation`, `placementYear`, `summer`],
    why: `It decides your phone contract, your rent application and your first car. It is built quietly, years before you need it.`,
    step: `Check you're on the electoral roll at your current address. It's the single biggest free improvement.`,
  },
  {
    key: `tax-code`,
    group: `Money`,
    title: `Check your tax code and claim it back`,
    phases: [`workingSummer`, `placementYear`, `graduation`, `summer`],
    why: `Students in part-time or summer work are routinely put on an emergency code and overtaxed.`,
    step: `Compare the code on your payslip against a standard one. If it ends in W1, M1 or X, you're owed money.`,
  },
  {
    key: `five-meals`,
    group: `Cooking`,
    title: `Learn five meals properly`,
    phases: [`summer`, `workingSummer`, `startOfTerm`],
    why: `Five meals you can cook without a recipe is the difference between eating well and ordering food.`,
    step: `Pick five from the Grocery Kit's meal list and cook each one twice this month.`,
    tab: `grocery`,
  },
  {
    key: `batch`,
    group: `Cooking`,
    title: `Batch cook and freeze`,
    phases: [`term`, `coursework`, `exams`, `startOfTerm`],
    why: `The meal you didn't have to think about on a deadline night is worth more than the money it saves.`,
    step: `Cook one thing in a quantity of four. Freeze three.`,
  },
  {
    key: `shop-cheap`,
    group: `Cooking`,
    title: `Shop by unit price, not sticker price`,
    phases: [`summer`, `term`, `workingSummer`, `startOfTerm`],
    why: `The per-100g figure on the shelf label is the only honest number in a supermarket.`,
    step: `On your next shop, compare two sizes of the same product on unit price alone.`,
    tab: `grocery`,
  },
  {
    key: `waste`,
    group: `Cooking`,
    title: `Stop throwing food away`,
    phases: [`term`, `summer`, `workingSummer`],
    why: `UK households bin about a fifth of the food they buy. On a student budget that's a month of shopping a year.`,
    step: `Use the Grocery Kit's pantry to record what you already have before you shop again.`,
    tab: `grocery`,
  },
  {
    key: `tenancy`,
    group: `Home`,
    title: `Read a tenancy agreement properly`,
    phases: [`summer`, `startOfTerm`, `graduation`],
    why: `A joint and several liability clause means your housemate's unpaid rent is legally yours.`,
    step: `Find the deposit protection scheme reference on your agreement. If there isn't one, that's the problem.`,
  },
  {
    key: `deposit`,
    group: `Home`,
    title: `Get your full deposit back`,
    phases: [`summer`, `graduation`],
    why: `Deposit deductions are mostly won or lost on the day you move in, not the day you move out.`,
    step: `Photograph every room, dated, before you unpack. That's the whole trick.`,
  },
  {
    key: `bills-split`,
    group: `Home`,
    title: `Split bills without falling out`,
    phases: [`startOfTerm`, `term`, `summer`],
    why: `The argument is never about the money. It's about nobody having written it down.`,
    step: `Put your shared costs into House Hub so the split is a number rather than a memory.`,
    tab: `house`,
  },
  {
    key: `fix-things`,
    group: `Home`,
    title: `Fix the five things that always break`,
    phases: [`startOfTerm`, `term`, `summer`],
    why: `A tripped fuse, a bled radiator, a blocked sink, a smoke alarm battery and a lost stopcock cover most student callouts.`,
    step: `Find your fuse box and your stopcock today, while nothing is wrong.`,
  },
  {
    key: `gp`,
    group: `Admin`,
    title: `Register with a doctor where you live`,
    phases: [`startOfTerm`, `summer`],
    why: `Registering takes ten minutes when you're well and is impossible when you're not.`,
    step: `Find your nearest practice and register at your term-time address.`,
  },
  {
    key: `docs`,
    group: `Admin`,
    title: `Know where your documents are`,
    phases: [`summer`, `startOfTerm`, `graduation`],
    why: `Passport, NI number, degree certificate, tenancy, insurance. Every one of them is needed at short notice at some point.`,
    step: `Photograph all five and put them somewhere you'll still have access to in three years.`,
  },
  {
    key: `insurance`,
    group: `Home`,
    title: `Work out if your stuff is covered`,
    phases: [`startOfTerm`, `summer`],
    why: `A laptop is usually the single most valuable thing in a student house and usually the least insured.`,
    step: `Check whether your parents' contents policy extends to students away from home. It often does.`,
  },
  {
    key: `mitigating`,
    group: `Admin`,
    title: `Know how mitigating circumstances work`,
    phases: [`exams`, `coursework`, `term`],
    why: `Illness, bereavement and crises are provided for, but almost always only if you claim within a deadline measured in days.`,
    step: `Find your university's mitigating circumstances deadline and evidence rules now, while you don't need them.`,
  },
  {
    key: `resits`,
    group: `Admin`,
    title: `Understand resits and capping`,
    phases: [`exams`, `coursework`],
    why: `A resit usually caps your mark at the pass mark, which changes whether it's worth pushing for a grade or securing a pass.`,
    step: `Check what your course caps a resit at, and what a fail in one module does to the year.`,
  },
  {
    key: `exam-day`,
    group: `Admin`,
    title: `Know the rules before exam day`,
    phases: [`exams`],
    why: `ID, permitted calculators, what happens if you're late — every one of these ends someone's exam every year.`,
    step: `Read the exam regulations for one of your modules and check your calculator is on the permitted list.`,
  },
  {
    key: `council-tax`,
    group: `Admin`,
    title: `Get your council tax exemption`,
    phases: [`startOfTerm`, `summer`, `graduation`],
    why: `Full-time students are exempt, but the exemption is not automatic and the bills are not small.`,
    step: `Get a council tax exemption certificate from your university and send it to the council.`,
  },
  {
    key: `cv-real`,
    group: `Work`,
    title: `Write a CV that survives a filter`,
    phases: [`summer`, `placementHunt`, `graduation`, `workingSummer`],
    why: `Most applications are read by software before a person sees them, and formatting is what kills them.`,
    step: `Work through the CV checklist in Career until every section is ticked.`,
    tab: `career`,
    section: `CV Builder`,
  },
  {
    key: `interview`,
    group: `Work`,
    title: `Answer a competency question`,
    phases: [`placementHunt`, `summer`, `graduation`],
    why: `'Tell me about a time…' has a structure. Learning it once turns interviews from a personality test into a format.`,
    step: `Write out one STAR answer in Interview Prep and reuse the structure.`,
    tab: `career`,
    section: `Interview Prep`,
  },
  {
    key: `network`,
    group: `Work`,
    title: `Ask someone for twenty minutes`,
    phases: [`summer`, `placementHunt`, `graduation`, `placementYear`],
    why: `Most placements and graduate roles are found through a conversation, not a job board. Asking is a skill, not a personality.`,
    step: `Message one person doing the job you want and ask what they'd do differently. That's it.`,
    tab: `career`,
  },
  {
    key: `payslip`,
    group: `Work`,
    title: `Read a payslip`,
    phases: [`workingSummer`, `placementYear`, `graduation`],
    why: `Gross, net, NI, pension, tax code. Not knowing which is which is how people miss being underpaid.`,
    step: `Take your last payslip and account for every line on it.`,
  },
  {
    key: `rights`,
    group: `Work`,
    title: `Know your rights at work`,
    phases: [`workingSummer`, `placementYear`, `summer`],
    why: `Minimum wage, holiday pay on zero hours, and unpaid trial shifts are the three most commonly broken rules in student jobs.`,
    step: `Work out your holiday entitlement — even zero-hours work accrues it.`,
  },
  {
    key: `sleep-fix`,
    group: `Health`,
    title: `Fix your sleep before term starts`,
    phases: [`summer`, `workingSummer`, `startOfTerm`],
    why: `A summer body clock takes about two weeks to move. Doing it in freshers' week means doing it during the worst week to do it.`,
    step: `Move your wake time back by 20 minutes every third day, starting now.`,
    tab: `health`,
    section: `Sleep`,
  },
  {
    key: `gp-mental`,
    group: `Health`,
    title: `Know how to get help before you need it`,
    phases: [`startOfTerm`, `term`, `exams`],
    why: `University wellbeing services have waiting lists. The time to find out how the referral works is not the week you need it.`,
    step: `Find your university's wellbeing page and note how a first appointment is booked.`,
  },
  {
    key: `move`,
    group: `Health`,
    title: `Find exercise you don't have to force`,
    phases: [`summer`, `startOfTerm`, `term`],
    why: `Adherence beats intensity by a distance. The best training plan is the one still happening in November.`,
    step: `Pick something with a fixed time and other people in it. That's what makes it survive deadlines.`,
    tab: `health`,
    section: `Exercise`,
  },
  {
    key: `drink`,
    group: `Health`,
    title: `Work out what drinking actually costs you`,
    phases: [`term`, `startOfTerm`, `summer`],
    why: `Not a lecture — a number. Most students have never added up the money, the calories or the lost mornings together.`,
    step: `Add up last month's Social Activities and Takeaways spend. That's the honest figure.`,
  },
];
export function ui(e, t = []) {
  let n = new Set(t),
    r = li.filter((t) => t.phases.includes(e?.key)),
    i = li.filter((t) => !t.phases.includes(e?.key)),
    a = (e) => +!!n.has(e.key);
  return {
    inPhase: r.sort((e, t) => a(e) - a(t)),
    rest: i,
    doneSet: n,
  };
}
