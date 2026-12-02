import {
  BriefcaseIcon,
  GraduationCapIcon,
  HeartIcon,
  PiggyBankIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { ac, ic, nc, rc } from "../../data/seed.js";
import { formatPounds, formatPoundsRounded, pluralise } from "../../lib/format.js";
ic.find((e) => e.key === `mentors`);
const oc = {
  key: `emergency`,
  label: `Emergency Mode`,
  icon: TriangleAlertIcon,
};
export const sc = Object.fromEntries(
  [
    ...nc,
    ...rc,
    ...ic,
    ac,
    oc,
    {
      key: `settings`,
      label: `Settings`,
    },
    {
      key: `notifications`,
      label: `Notifications`,
    },
  ].map((e) => [e.key, e.label]),
);
export const cc = [`financial`, `academic`, `career`, `wellbeing`];
export const lc = {
  financial: {
    key: `financial`,
    label: `Financial Mentor`,
    icon: PiggyBankIcon,
    color: `var(--mint)`,
    colorSoft: `var(--mint-soft)`,
    tagline: `Budgeting, spending, saving and income — nothing else.`,
    greeting: `Hi, I'm your Financial Mentor. Ask me about your budget, spending, saving or income — I'll only answer financial questions.`,
    samplePrompts: [
      `Can I afford a takeaway tonight?`,
      `Am I on track for my savings goal?`,
      `How much will I have left this week?`,
    ],
    keywords:
      `budget.spend.spent.spending.save.saving.savings.money.afford.bill.bills.rent.income.loan.loans.debt.cost.costs.price.paid.pay.payment.payments.overspend.overspent.expense.expenses.forecast.transaction.transactions.wants.needs.broke.skint.tight.cash.student loan.maintenance loan.overdraft.balance.left.remaining.allowance.daily limit.weekly limit.goal.goals.target.wage.wages.salary.job pay.shift.shifts.part-time.parttime.grant.bursary.scholarship.direct debit.subscription.subscriptions.groceries.shopping.takeaway.takeaways.coffee.utilities.phone bill.wifi.internet bill.cheap.cheaper.afford it.worth it.waste.wasting.richer.poorer.financial.finances.outgoings.essentials.priorities.instalment`.split(
        `.`,
      ),
  },
  academic: {
    key: `academic`,
    label: `Academic Mentor`,
    icon: GraduationCapIcon,
    color: `var(--cobalt)`,
    colorSoft: `var(--cobalt-soft)`,
    tagline: `Study planning, deadlines and grades — nothing else.`,
    greeting: `Hi, I'm your Academic Mentor. Ask me what to study, how your grades are tracking, or what's due — I'll only answer academic questions.`,
    samplePrompts: [
      `What should I study today?`,
      `Which module needs my attention?`,
      `What's due this week?`,
    ],
    keywords:
      `study.studying.studies.assignment.assignments.grade.grades.grading.module.modules.exam.exams.examination.deadline.deadlines.coursework.revise.revising.revision.essay.essays.mark.marks.marking.target.classification.degree.dissertation.thesis.lecture.lectures.seminar.seminars.submit.submission.homework.reading.textbook.focus.procrastinate.procrastinating.procrastination.motivation.motivated.behind.catching up.priority.priorities.urgent.first.gpa.average.pass.fail.failing.resit.resits.referral.extension.plagiarism.citation.referencing.timetable.lecturer.tutor.supervisor.feedback.presentation.group project.dropout.drop out.overwhelmed with work.workload`.split(
        `.`,
      ),
  },
  career: {
    key: `career`,
    label: `Career Mentor`,
    icon: BriefcaseIcon,
    color: `var(--amber)`,
    colorSoft: `var(--amber-soft)`,
    tagline: `Applications, interviews and career prep — nothing else.`,
    greeting: `Hi, I'm your Career Mentor. Ask me about applications, interviews or your career prep — I'll only answer career questions.`,
    samplePrompts: [
      `Which application needs attention?`,
      `Am I interview-ready?`,
      `What should I do next?`,
    ],
    keywords:
      `job.jobs.career.careers.application.applications.apply.applying.applied.cv.resume.cover letter.interview.interviews.interviewing.placement.placements.internship.internships.graduate scheme.grad scheme.offer.offers.rejection.rejected.employer.employers.hiring.recruit.recruiter.recruiters.recruitment.skill.skills.linkedin.networking.network.star method.star.assessment centre.assessment center.psychometric.portfolio.reference.references.salary expectations.graduate job.work experience.experience.employability.profile.roadmap.next step.next steps.what should i do.checklist.prep.prepare.preparation.nervous.confidence for interview`.split(
        `.`,
      ),
  },
  wellbeing: {
    key: `wellbeing`,
    label: `Wellbeing Mentor`,
    icon: HeartIcon,
    color: `var(--coral)`,
    colorSoft: `var(--coral-soft)`,
    tagline: `Sleep, stress, mood and connection — nothing else.`,
    greeting: `Hi, I'm your Wellbeing Mentor. Ask me about sleep, stress, mood, or how you're doing — I'll only answer wellbeing questions.`,
    samplePrompts: [`How am I doing this week?`, `Why do I feel tired?`, `What should I focus on?`],
    keywords:
      `sleep.sleeping.insomnia.stress.stressed.stressful.mood.moods.tired.tiredness.exhausted.fatigue.lonely.loneliness.isolated.isolation.anxious.anxiety.worried.worry.health.exercise.exercising.gym.workout.workouts.run.running.eat.eating.diet.meal.meals.hungry.water.hydration.hydrated.mental.mental health.burnout.burnt out.energy.overwhelmed.rest.resting.wellbeing.wellness.sad.down.low.depressed.depression.panic.breathing.relax.relaxing.calm.self care.self-care.friends.social.socializing.homesick.motivation.give up.giving up.can't cope.cant cope.struggling.unhappy.happy.happiness.balance.burned out`.split(
        `.`,
      ),
  },
};
const q = {
  budget: {
    label: `Budget planner`,
    tab: `budget`,
  },
  safeDaily: {
    label: `Safe Daily Spending`,
    tab: `toolkit`,
  },
  loanCalc: {
    label: `Loan Survival calculator`,
    tab: `toolkit`,
  },
  savingsCalc: {
    label: `Savings Goal calculator`,
    tab: `toolkit`,
  },
  subsCalc: {
    label: `Subscription Audit`,
    tab: `toolkit`,
  },
  foodCalc: {
    label: `Weekly Food Budget`,
    tab: `toolkit`,
  },
  billSplit: {
    label: `Bill Split calculator`,
    tab: `toolkit`,
  },
  rentCalc: {
    label: `Rent Affordability`,
    tab: `toolkit`,
  },
  takehome: {
    label: `Take-Home Pay calculator`,
    tab: `toolkit`,
  },
  insights: {
    label: `Insights`,
    tab: `insights`,
  },
  lifescore: {
    label: `Lifestyle Progress`,
    tab: `lifescore`,
  },
  assistant: {
    label: `Assistant briefs`,
    tab: `assistant`,
  },
  resources: {
    label: `Resources`,
    tab: `resources`,
  },
  notes: {
    label: `Notes`,
    tab: `notes`,
  },
  events: {
    label: `Events`,
    tab: `events`,
  },
  academics: {
    label: `Academics`,
    tab: `academics`,
  },
  gradeCalc: {
    label: `What Do I Need? calculator`,
    tab: `toolkit`,
  },
  studyCalc: {
    label: `Study Hours Planner`,
    tab: `toolkit`,
  },
  workloadCalc: {
    label: `Deadline Workload`,
    tab: `toolkit`,
  },
  career: {
    label: `Career`,
    tab: `career`,
  },
  health: {
    label: `Health & Wellbeing`,
    tab: `health`,
  },
  sleepCalc: {
    label: `Sleep Cycle calculator`,
    tab: `toolkit`,
  },
  macroCalc: {
    label: `Macro calculator`,
    tab: `toolkit`,
  },
};
const pc = [
  {
    id: `fin-broke-now`,
    path: [`Finance`, `Money problems`, `Running out before your next payment`],
    title: `Running out before your next payment`,
    patterns: [
      `no money`,
      `out of money`,
      `run out`,
      `running out`,
      `skint`,
      `broke`,
      `nothing left`,
      `cant afford anything`,
      `can't afford anything`,
      `£ left`,
      `until my loan`,
      `before my loan`,
      `no cash`,
      `empty account`,
    ],
    emotions: [`Stressed`, `Worried`, `Overwhelmed`],
    respond: (e) =>
      e.remaining <= 0
        ? `You've got nothing left in this period's budget and ${pluralise(e.daysToNextIncome, `day`)} until ${e.incomeName} lands. That's a real problem, not a discipline one, so let's treat it like a problem: work out what genuinely has to be paid before then, and everything else is optional this week.`
        : `You have ${formatPoundsRounded(e.remaining)} left across ${pluralise(e.daysToNextIncome, `day`)} — ${formatPounds(e.perDay)} a day. That's tight rather than broken, and a daily number is much easier to hold to than a monthly one.`,
    steps: (e) => [
      `List every payment that must happen before your next instalment — rent, phone, travel to campus`,
      e.remaining <= 0
        ? `Look up your university's hardship fund today. They're grants, not loans, and they're badly underclaimed`
        : `Carry ${formatPounds(e.perDay)} a day in your head rather than the total`,
      `Cancel or pause anything on a subscription you wouldn't miss this month`,
      `Move food to rice, eggs, frozen veg and tinned fish for the week — it's the cost you can actually control`,
    ],
    followUps: [
      `What has to be paid before then?`,
      `How do I make food cheaper this week?`,
      `Does my university have a hardship fund?`,
    ],
    tools: [q.safeDaily, q.budget, q.subsCalc],
  },
  {
    id: `fin-loan-last`,
    path: [`Finance`, `Budgeting`, `Making the loan last`],
    title: `Making your loan last the term`,
    patterns: [
      `loan last`,
      `make my loan`,
      `student loan last`,
      `maintenance loan`,
      `loan gone`,
      `spent my loan`,
      `loan wont last`,
      `loan won't last`,
      `survive the term`,
      `last the term`,
    ],
    emotions: [`Worried`, `Confused`],
    respond: (e) =>
      `The single biggest thing is taking the whole term's rent out on the day it lands, so what's left is genuinely yours. Right now you're at ${formatPoundsRounded(e.remaining)} with ${pluralise(e.daysToNextIncome, `day`)} to go, which is ${formatPounds(e.perDay)} a day — and week ten is usually decided by weeks one to three, not by week nine.`,
    steps: () => [
      `Move the term's rent somewhere separate the day your loan arrives`,
      `Subtract every bill due before the next instalment`,
      `Divide what's left by the days remaining — that's your real daily figure`,
      `Decide in advance what you're allowed to overspend on this term, rather than discovering it afterwards`,
    ],
    followUps: [
      `How much should I set aside for rent?`,
      `What's my daily spending limit?`,
      `Should I get a part-time job?`,
    ],
    tools: [q.loanCalc, q.budget, q.resources],
  },
  {
    id: `fin-first-budget`,
    path: [`Finance`, `Budgeting`, `Creating a budget`],
    title: `Setting up a budget for the first time`,
    patterns: [
      `make a budget`,
      `create a budget`,
      `first budget`,
      `how do i budget`,
      `budgeting`,
      `start budgeting`,
      `set up a budget`,
      `budget properly`,
    ],
    emotions: [`Confused`, `Overwhelmed`],
    respond: (e) =>
      `Start from your income cycle rather than the calendar month — student loans don't arrive monthly, so "how much a month" is the wrong question and "how much a day until the next payment" is the right one. You've got ${formatPoundsRounded(e.totalBudget)} set as your budget${e.hasAllocation ? `, split across needs, wants and savings already` : `, but no split yet — that's the next step`}.`,
    steps: () => [
      `Write down every recurring payment, including subscriptions you've forgotten`,
      `Split what's left into needs, wants and savings before you spend anything`,
      `Give savings a real slice even if it's small — options come from having any buffer at all`,
      `Check it for five minutes once a week and adjust; a budget is an estimate, not a contract`,
    ],
    followUps: [`What split should I use?`, `How much should I save?`, `What counts as a need?`],
    tools: [
      {
        label: `Budget Planner calculator`,
        tab: `toolkit`,
      },
      q.budget,
      q.resources,
    ],
  },
  {
    id: `fin-overspending`,
    path: [`Finance`, `Spending`, `Overspending`],
    title: `Spending more than you meant to`,
    patterns: [
      `overspending`,
      `overspent`,
      `spending too much`,
      `spend too much`,
      `always spending`,
      `cant stop spending`,
      `can't stop spending`,
      `where does my money go`,
      `money disappears`,
    ],
    emotions: [`Frustrated`, `Worried`],
    respond: (e) =>
      e.topCategory
        ? `Your biggest category this period is ${e.topCategory.name} at ${formatPoundsRounded(e.topCategory.total)} — ${e.topCategoryPct}% of everything you've spent. That's usually where the answer is, and it's rarely the thing people expect.`
        : `There isn't enough recorded spending yet to tell you where it's going, which is itself the problem. Two weeks of logging almost always makes the answer obvious without any willpower involved.`,
    steps: (e) => [
      e.topCategory
        ? `Set a weekly cap for ${e.topCategory.name} specifically rather than an overall one`
        : `Log everything for two weeks, including the small things`,
      `Check your Wants total against what you allocated — that's where budgets usually break`,
      `Look at the last four things you bought over £15 and ask whether you'd buy them again`,
      `Use the affordability check in the Assistant before anything over £20`,
    ],
    followUps: [
      `What am I spending most on?`,
      `How do I stop impulse buying?`,
      `What should my weekly limit be?`,
    ],
    tools: [q.insights, q.budget, q.assistant],
  },
  {
    id: `fin-impulse`,
    path: [`Finance`, `Spending`, `Impulse purchases`],
    title: `Impulse buying`,
    patterns: [
      `impulse`,
      `should i buy`,
      `want to buy`,
      `thinking of buying`,
      `tempted`,
      `is it worth buying`,
      `shouldnt buy`,
      `shouldn't buy`,
      `keep buying things`,
    ],
    emotions: [`Guilty`, `Torn`],
    respond: (e) =>
      `Try the affordability check in the Assistant first — it tells you what you'd have left before ${e.incomeName} and whether the bills still to land make it a bad idea. Right now that's ${formatPoundsRounded(e.remaining)} across ${pluralise(e.daysToNextIncome, `day`)}.`,
    steps: () => [
      `Wait 24 hours on anything over £20 that isn't planned — most of the want doesn't survive it`,
      `Check the price against your daily allowance, not against your balance`,
      `Ask what the same money would do for a savings goal you already set`,
      `If you'd still buy it tomorrow, buy it without guilt — that's what the wants budget is for`,
    ],
    followUps: [
      `Can I afford this?`,
      `How much do I have left this week?`,
      `What's my savings goal at?`,
    ],
    tools: [q.assistant, q.savingsCalc, q.budget],
  },
  {
    id: `fin-save-money`,
    path: [`Finance`, `Budgeting`, `Saving`],
    title: `How much you should be saving`,
    patterns: [
      `how much should i save`,
      `start saving`,
      `saving money`,
      `save more`,
      `savings goal`,
      `build savings`,
      `put money aside`,
    ],
    emotions: [`Motivated`, `Unsure`],
    respond: (e) =>
      e.goals.length
        ? `You've got ${pluralise(e.goals.length, `goal`)} set and ${formatPoundsRounded(e.saved)} saved. ${e.goalsHit ? `${e.goalsHit} of them reached — that's the hard part done.` : `Nothing reached yet, so the useful question is what's realistic per month rather than what's ideal.`}`
        : `You haven't set a savings goal yet, which matters more than the amount — without a target, whatever's left over quietly gets spent. Start with £100 as a buffer rather than a percentage of income.`,
    steps: () => [
      `Set one goal with a real number and a date`,
      `Move the money out on the day your income lands, not at the end of the period`,
      `£100 first — it covers a phone screen or a train home, which is the difference between an annoyance and a spiral`,
      `Then £300, then £500. Percentages of a maintenance loan aren't realistic advice`,
    ],
    followUps: [
      `What's a realistic monthly amount?`,
      `How long until I hit £500?`,
      `Where should I keep it?`,
    ],
    tools: [q.savingsCalc, q.budget, q.resources],
  },
  {
    id: `fin-rent-bills`,
    path: [`Finance`, `University living`, `Rent and bills`],
    title: `Rent and bills`,
    patterns: [
      `rent`,
      `bills`,
      `council tax`,
      `deposit`,
      `landlord`,
      `tenancy`,
      `energy bill`,
      `water bill`,
      `housing costs`,
      `bills too high`,
    ],
    emotions: [`Confused`, `Worried`],
    respond: (e) =>
      e.bills.length
        ? `You've got ${pluralise(e.bills.length, `recurring payment`)} tracked, coming to ${formatPoundsRounded(e.billTotal)}. ${e.billsSoon ? `${formatPoundsRounded(e.billsSoonTotal)} of that lands before ${e.incomeName}, so keep it out of your spending money.` : `None of them land before your next payment, which gives you a bit of room.`}`
        : `You haven't got any bills recorded yet, which is the main reason bills feel like surprises. Add them once and they stop being a surprise permanently.`,
    steps: () => [
      `Confirm your deposit is in a government-approved protection scheme`,
      `Claim your council tax student exemption — it usually has to be claimed, not applied automatically`,
      `Check whether your tenancy is joint or individual; joint means you're liable for housemates' shares`,
      `Photograph every existing mark on move-in day and email the set to the landlord`,
    ],
    followUps: [
      `Can I afford this rent?`,
      `How do we split the bills?`,
      `What if a housemate doesn't pay?`,
    ],
    tools: [q.rentCalc, q.billSplit, q.resources],
  },
  {
    id: `fin-food-cost`,
    path: [`Finance`, `University living`, `Food costs`],
    title: `Food is costing too much`,
    patterns: [
      `food costs`,
      `food budget`,
      `spending on food`,
      `grocery`,
      `groceries`,
      `shopping too expensive`,
      `takeaway`,
      `takeaways`,
      `eating out`,
      `food too expensive`,
    ],
    emotions: [`Frustrated`],
    respond: (e) =>
      e.foodSpend > 0
        ? `You've spent ${formatPoundsRounded(e.foodSpend)} on food this period. Food is the one large cost you can genuinely control — rent is fixed, your course is fixed, this isn't.`
        : `Nothing's logged under food yet. Once a fortnight of it is recorded the waste usually becomes obvious without any effort — it's nearly always bagged salad, bread, and something bought optimistically on a Sunday.`,
    steps: () => [
      `Decide five or six meals before you write the shopping list`,
      `Cook one base a week that becomes three different meals`,
      `Note what you throw away for two weeks — that's usually the whole answer`,
      `Freeze bread and portion meat on the day you buy it`,
    ],
    followUps: [
      `What's a realistic weekly food budget?`,
      `How do I meal prep cheaply?`,
      `Are budget supermarkets actually cheaper?`,
    ],
    tools: [
      q.foodCalc,
      {
        label: `Cost Per Meal calculator`,
        tab: `toolkit`,
      },
      q.resources,
    ],
  },
  {
    id: `fin-subscriptions`,
    path: [`Finance`, `Spending`, `Subscriptions`],
    title: `Subscriptions adding up`,
    patterns: [
      `subscription`,
      `subscriptions`,
      `netflix`,
      `spotify`,
      `direct debit`,
      `monthly payments`,
      `recurring`,
      `cancel subscription`,
    ],
    emotions: [`Annoyed`],
    respond: (e) =>
      `Subscriptions are designed to be invisible, which is exactly why they're worth auditing once a term. ${e.bills.length ? `You've got ${pluralise(e.bills.length, `recurring payment`)} recorded at ${formatPoundsRounded(e.billTotal)} a period — over a year that's ${formatPoundsRounded(e.billTotal * 12)}.` : `You haven't recorded any yet — start by listing them, because the forgotten ones are the expensive ones.`}`,
    steps: () => [
      `List every recurring payment, including the ones you signed up to on a free trial`,
      `Cancel anything you haven't used in a month`,
      `Check whether your student discount has quietly expired — they rarely email you`,
      `Share what can be shared: family plans are usually the same price for four people`,
    ],
    followUps: [`What are my subscriptions costing a year?`, `Which should I cancel first?`],
    tools: [q.subsCalc, q.budget],
  },
  {
    id: `fin-emergency`,
    path: [`Finance`, `Money problems`, `Emergencies`],
    title: `An unexpected cost has come up`,
    patterns: [
      `emergency`,
      `unexpected`,
      `broke my laptop`,
      `broken phone`,
      `urgent money`,
      `sudden cost`,
      `need money fast`,
      `cant pay`,
      `can't pay`,
    ],
    emotions: [`Panicked`, `Stressed`],
    respond: (e) =>
      `First, this is what hardship funds exist for and most students never claim them. Second, your position right now is ${formatPoundsRounded(e.remaining)} left with ${pluralise(e.daysToNextIncome, `day`)} to go${e.saved ? ` and ${formatPoundsRounded(e.saved)} in savings goals` : ` and no savings buffer`}.`,
    steps: () => [
      `Contact your university's student services about the hardship fund today — these are usually grants`,
      `Work out what's genuinely urgent versus what feels urgent`,
      `Ask about payment plans before using a credit card; most providers offer them and won't volunteer it`,
      `Once it's resolved, start a £100 buffer so the next one isn't a crisis`,
    ],
    followUps: [`How do I apply for a hardship fund?`, `How do I build an emergency buffer?`],
    tools: [
      {
        label: `Emergency Fund calculator`,
        tab: `toolkit`,
      },
      q.resources,
    ],
  },
  {
    id: `fin-job`,
    path: [`Finance`, `Income`, `Part-time work`],
    title: `Whether to get a part-time job`,
    patterns: [
      `part time job`,
      `part-time`,
      `get a job`,
      `work while studying`,
      `shifts`,
      `hourly`,
      `wage`,
      `should i work`,
      `more hours`,
    ],
    emotions: [`Torn`, `Unsure`],
    respond: (e) =>
      `Ten to fifteen hours a week is generally manageable alongside a full-time degree. Past about twenty, grades usually start paying for the income — and with your average at ${e.avg ? `${Math.round(e.avg)}%` : `no marks recorded yet`}, that's worth weighing rather than assuming.`,
    steps: () => [
      `Work out what the income actually changes — the weekly figure, not the hourly rate`,
      `Check the hours against your contact time and deadline weeks before committing`,
      `Ask for shifts that don't clash with your heaviest module`,
      `Campus jobs are usually the most flexible around term dates`,
    ],
    followUps: [`What would 12 hours a week earn me?`, `Would that fix my budget?`],
    tools: [
      {
        label: `Part-Time Wage calculator`,
        tab: `toolkit`,
      },
      q.budget,
      q.lifescore,
    ],
  },
  {
    id: `fin-afford`,
    path: [`Finance`, `Decision making`, `Can I afford this?`],
    title: `Can I afford this?`,
    patterns: [
      `can i afford`,
      `afford this`,
      `afford it`,
      `should i spend`,
      `is it too expensive`,
      `do i have enough`,
    ],
    emotions: [`Unsure`],
    respond: (e) =>
      `Put the amount into the affordability check in the Assistant — it answers against what's really left, the bills still to land before ${e.incomeName}, and the ${pluralise(e.daysToNextIncome, `day`)} in between. You're currently at ${formatPoundsRounded(e.remaining)}.`,
    steps: () => [
      `Check it against today's allowance, not your balance`,
      `Subtract bills due before your next payment first`,
      `If it's tight, the honest answer is usually 'yes but wait until Friday'`,
    ],
    followUps: [`What's my daily allowance?`, `What bills are coming up?`],
    tools: [q.assistant, q.safeDaily],
  },
  {
    id: `fin-splitting`,
    path: [`Finance`, `University living`, `Shared accommodation`],
    title: `Splitting money with housemates`,
    patterns: [
      `split`,
      `housemate`,
      `housemates`,
      `flatmate`,
      `shared house`,
      `owes me`,
      `owe money`,
      `split the bill`,
      `share costs`,
    ],
    emotions: [`Awkward`, `Annoyed`],
    respond: () =>
      `Almost every student house argument about money comes from informal arrangements. A shared account or a splitting app with one named person per bill removes most of it, and it's much easier to set up in week one than in February.`,
    steps: () => [
      `Agree who is named on each bill before the first one arrives`,
      `Use one app or account so nobody is tracking it in their head`,
      `Raise a shortfall the second time it happens, not the twentieth`,
      `On a joint tenancy, remember you're liable for everyone's rent — get it in writing early`,
    ],
    followUps: [`How do we split unevenly?`, `What if someone won't pay?`],
    tools: [
      q.billSplit,
      {
        label: `Household Costs calculator`,
        tab: `toolkit`,
      },
      q.resources,
    ],
  },
  {
    id: `fin-why-broke`,
    path: [`Finance`, `Decision making`, `Why do I always run out?`],
    title: `Why you keep running out`,
    patterns: [
      `why do i always run out`,
      `always broke`,
      `always skint`,
      `same every month`,
      `keeps happening`,
      `never have money`,
    ],
    emotions: [`Frustrated`, `Defeated`],
    respond: (e) =>
      e.topCategory
        ? `It's almost never the big things. Yours is ${e.topCategory.name} at ${formatPoundsRounded(e.topCategory.total)}, which is ${e.topCategoryPct}% of your spending — the pattern is usually one category quietly taking more than anyone would guess.`
        : `The honest answer is that it's usually front-loaded spending in the first three weeks rather than anything in the last three. Log a fortnight properly and the culprit is nearly always something small and repeated.`,
    steps: () => [
      `Look at the first three weeks after your loan lands, not the last three`,
      `Check which category actually moved between this period and last`,
      `Set the daily figure, not the monthly one`,
      `Take rent out on day one so the balance you see is the balance you have`,
    ],
    followUps: [`What changed since last month?`, `What should my daily limit be?`],
    tools: [q.insights, q.safeDaily, q.budget],
  },
];
const mc = [
  {
    id: `aca-procrastination`,
    path: [`Academics`, `Productivity`, `Procrastination`],
    title: `Procrastinating`,
    patterns: [
      `procrastinat`,
      `cant start`,
      `can't start`,
      `putting off`,
      `keep avoiding`,
      `no motivation to study`,
      `cant focus`,
      `can't focus`,
      `distracted`,
      `keep delaying`,
    ],
    emotions: [`Guilty`, `Stuck`, `Anxious`],
    respond: (e) =>
      `Procrastination is almost never laziness — it's usually a task that's too vague, too big, or quietly frightening. ${e.topAssignment ? `Yours is probably ${e.topAssignment.title}, due in ${pluralise(e.topAssignmentDays, `day`)}. "Work on it" isn't startable; "open the document and write three bullet points" is.` : `Take whatever you're avoiding and shrink it until starting takes five minutes.`}`,
    steps: () => [
      `Rewrite the task as a five-minute first action`,
      `Write a deliberately rough version — it's far easier to improve something poor than start something perfect`,
      `Work somewhere other than where you sleep`,
      `Put your phone in another room for one block, not all day`,
    ],
    followUps: [
      `How do I plan this assignment?`,
      `How many hours does this actually need?`,
      `Is this procrastination or burnout?`,
    ],
    tools: [q.workloadCalc, q.academics, q.resources],
  },
  {
    id: `aca-behind`,
    path: [`Academics`, `University challenges`, `Falling behind`],
    title: `Falling behind`,
    patterns: [
      `behind`,
      `fallen behind`,
      `catch up`,
      `catching up`,
      `so much to do`,
      `cant keep up`,
      `can't keep up`,
      `drowning`,
      `too much work`,
    ],
    emotions: [`Overwhelmed`, `Panicked`],
    respond: (e) =>
      e.overdue > 0
        ? `You've got ${pluralise(e.overdue, `assignment`)} past the deadline. That's the thing to deal with first, even partially — a late submission scores more than a missing one, and universities are far more sympathetic to an early conversation than a silent one.`
        : e.topAssignment
          ? `Nothing is actually overdue, which is better than it feels. The heaviest thing open is ${e.topAssignment.title} at ${e.topAssignment.weighting || `no stated`}% weighting, due in ${pluralise(e.topAssignmentDays, `day`)} — start there rather than with whatever is most appealing.`
          : `Nothing is overdue and nothing is due imminently, so this is more likely a workload feeling than a workload fact. Write down everything due in the next four weeks and look at it — the list is usually shorter than the dread.`,
    steps: () => [
      `Write every deadline for the next four weeks in one place`,
      `Rank by weighting, not by how interesting or how soon`,
      `Email about an extension now if you need one — a week out lands very differently from an hour before`,
      `Pick one thing and do a bad first version today`,
    ],
    followUps: [
      `What should I do first?`,
      `Should I ask for an extension?`,
      `How do I plan the next four weeks?`,
    ],
    tools: [q.academics, q.workloadCalc, q.assistant],
  },
  {
    id: `aca-revision`,
    path: [`Academics`, `Studying`, `Revision methods`],
    title: `How to revise properly`,
    patterns: [
      `revise`,
      `revision`,
      `how to study`,
      `study better`,
      `study methods`,
      `memorise`,
      `remember`,
      `flashcards`,
      `study technique`,
    ],
    emotions: [`Unsure`],
    respond: () =>
      `Rereading notes feels productive and is close to useless. Testing yourself beats it by a wide margin in every study of this, and it feels worse while you're doing it — that discomfort is the mechanism, not a sign it isn't working.`,
    steps: () => [
      `Close the notes and write down everything you can remember, then check what you missed`,
      `Space it out — the same hours across three weeks beat the same hours the night before`,
      `Do a past paper early as a map, not late as a test`,
      `Start with the three topics you can't recall without help`,
    ],
    followUps: [
      `How many hours should I revise?`,
      `When should I start?`,
      `What do I need in the exam?`,
    ],
    tools: [q.studyCalc, q.gradeCalc, q.resources],
  },
  {
    id: `aca-exam-need`,
    path: [`Academics`, `Planning`, `Exam targets`],
    title: `What you need in the exam`,
    patterns: [
      `what do i need`,
      `need in the exam`,
      `pass the module`,
      `what mark do i need`,
      `required grade`,
      `can i still get`,
    ],
    emotions: [`Anxious`],
    respond: (e) =>
      e.avg
        ? `Your weighted average is currently ${Math.round(e.avg)}%, a ${e.band}. The What Do I Need? calculator will tell you the exact mark required in what's left — put in your current mark and how much of the module is done.`
        : `No marks are recorded yet, so I can't work it out from your data. Add your assessment scores and weights in Academics and the calculator will give you the exact figure.`,
    steps: () => [
      `Enter your current mark and how much of the module is complete`,
      `If the target isn't reachable, aim at the band you can still get and move effort to a module still in play`,
      `If you only need 40%, it's effectively banked — don't overspend time there`,
    ],
    followUps: [
      `What's my degree classification tracking at?`,
      `Which module needs the most attention?`,
    ],
    tools: [
      q.gradeCalc,
      {
        label: `Degree Classification predictor`,
        tab: `toolkit`,
      },
      q.academics,
    ],
  },
  {
    id: `aca-low-grades`,
    path: [`Academics`, `University challenges`, `Low grades`],
    title: `Grades lower than you wanted`,
    patterns: [
      `bad grade`,
      `low grade`,
      `failed`,
      `failing`,
      `did badly`,
      `disappointed with my mark`,
      `grades dropping`,
      `not good enough`,
    ],
    emotions: [`Disappointed`, `Demotivated`],
    respond: (e) =>
      e.avg
        ? `You're averaging ${Math.round(e.avg)}% across ${pluralise(e.gradedCount, `graded module`)} — a ${e.band}. ${e.weakest ? `The gap is concentrated: ${e.weakest.name} is pulling the average down more than anything else, and ten points there is worth more than five points everywhere.` : `That's the whole picture rather than one bad mark.`}`
        : `There aren't enough marks recorded to see a pattern yet. One disappointing result on its own is data, not a trend — the useful thing is the feedback, which most students never read properly.`,
    steps: () => [
      `Read the feedback and the marking criteria side by side — that's where the missing marks are named`,
      `Book ten minutes with the module tutor; they'd far rather have that conversation early`,
      `Fix the weakest module before polishing the strongest`,
      `Check whether the issue is understanding or exam technique — they need different responses`,
    ],
    followUps: [
      `What do I need in the next assessment?`,
      `Which module should I focus on?`,
      `How do I revise more effectively?`,
    ],
    tools: [q.academics, q.gradeCalc, q.insights],
  },
  {
    id: `aca-time`,
    path: [`Academics`, `Productivity`, `Time management`],
    title: `Managing your time`,
    patterns: [
      `time management`,
      `not enough time`,
      `manage my time`,
      `organise`,
      `organised`,
      `plan my week`,
      `schedule`,
      `routine for study`,
    ],
    emotions: [`Overwhelmed`],
    respond: (e) =>
      `The difference isn't discipline, it's specificity. "Do some reading this week" won't happen; "Tuesday 2–4, the Keynes chapter, in the library" will, because every decision is already made. ${e.studyWeeks ? `You've had ${pluralise(e.studyWeeks, `week`)} where you completed three or more of your own study tasks — that's the number worth growing.` : `Start by booking two blocks into your calendar the way you'd book a lecture.`}`,
    steps: () => [
      `Book two study blocks as calendar events, not intentions`,
      `Look four weeks ahead once a month and find the pile-up`,
      `Move work forward into the quiet weeks`,
      `Leave one afternoon deliberately unplanned so the plan survives a bad day`,
    ],
    followUps: [`How many hours should I study a week?`, `What should I do first today?`],
    tools: [q.studyCalc, q.academics, q.assistant],
  },
  {
    id: `aca-dissertation`,
    path: [`Academics`, `Planning`, `Dissertation`],
    title: `Dissertation and final-year project`,
    patterns: [
      `dissertation`,
      `thesis`,
      `final year project`,
      `supervisor`,
      `research question`,
      `literature review`,
    ],
    emotions: [`Daunted`],
    respond: () =>
      `Almost every struggling dissertation is too broad. Narrow the question until you can say exactly what data would answer it and where you'd get it — if you can't answer that, it's still too wide, and no amount of reading will fix a scope problem.`,
    steps: () => [
      `Write your research question in one sentence, then cut it in half`,
      `Book supervision with rough work and specific questions rather than waiting until you have something impressive`,
      `Get a complete bad draft down early — you can't tell if the argument works until it's all on the page`,
      `Set a reading cut-off date and start writing on it regardless`,
    ],
    followUps: [
      `How do I narrow my question?`,
      `How much reading is enough?`,
      `What if my supervisor doesn't reply?`,
    ],
    tools: [q.academics, q.notes, q.resources],
  },
  {
    id: `aca-group`,
    path: [`Academics`, `University challenges`, `Group projects`],
    title: `Group project problems`,
    patterns: [
      `group project`,
      `group work`,
      `teammates`,
      `not pulling their weight`,
      `group assignment`,
      `team project`,
    ],
    emotions: [`Frustrated`],
    respond: () =>
      `The two things that decide a group project are both administrative: who owns which section, and when the internal deadlines are. Groups that fail almost always failed to write those down in week one rather than lacking talent.`,
    steps: () => [
      `Assign named sections with internal deadlines a week before the real one`,
      `Keep the working document shared so contribution is visible without anyone policing it`,
      `Raise a non-contributor with the module lead early — most have a process, and it needs evidence`,
      `Don't quietly absorb someone else's section; it hides the problem and costs you time`,
    ],
    followUps: [`What if someone isn't contributing?`, `How do we split the work fairly?`],
    tools: [q.notes, q.academics, q.resources],
  },
  {
    id: `aca-exam-stress`,
    path: [`Academics`, `Studying`, `Exam preparation`],
    title: `Preparing for exams`,
    patterns: [
      `exam prep`,
      `exams coming`,
      `exam season`,
      `prepare for exam`,
      `exam next week`,
      `finals`,
    ],
    emotions: [`Anxious`, `Pressured`],
    respond: (e) =>
      `Exam season is mostly won in the four weeks before it and mostly lost in the last four days. ${e.sleepAvg ? `You're averaging ${e.sleepAvg.toFixed(1)} hours of sleep — trading more of that for revision hours is a bad exchange rate, because tired recall is measurably worse.` : `Protect your sleep through it; tired recall is measurably worse than rested recall.`}`,
    steps: () => [
      `Test yourself cold across the whole module and rank topics by how badly it goes`,
      `Confirm the format, length and what you can take in before you revise for it`,
      `Do one full paper under real time conditions`,
      `Set a hard stop time in the final week`,
    ],
    followUps: [
      `How do I revise properly?`,
      `What do I need in this exam?`,
      `How do I sleep before an exam?`,
    ],
    tools: [q.studyCalc, q.gradeCalc, q.sleepCalc],
  },
  {
    id: `aca-notes`,
    path: [`Academics`, `Studying`, `Note-taking`],
    title: `Taking notes worth rereading`,
    patterns: [
      `notes`,
      `note taking`,
      `note-taking`,
      `lecture notes`,
      `how to take notes`,
      `should i record lectures`,
    ],
    emotions: [`Unsure`],
    respond: () =>
      `Notes you never look at again are an expensive way of staying awake. Write less during the lecture and more in the ten minutes afterwards — that's when the material is still in your head and the gaps are obvious.`,
    steps: () => [
      `Stop copying slides that already exist`,
      `Write down the parts you didn't understand, explicitly — that's the most valuable line on the page`,
      `Spend ten minutes after the lecture turning it into the argument, the evidence and your questions`,
      `Frame notes as questions so they double as revision prompts later`,
    ],
    followUps: [`What revision method actually works?`, `Where should I keep my notes?`],
    tools: [q.notes, q.resources],
  },
  {
    id: `aca-motivation`,
    path: [`Academics`, `Productivity`, `Motivation`],
    title: `No motivation`,
    patterns: [
      `no motivation`,
      `cant be bothered`,
      `can't be bothered`,
      `lost motivation`,
      `dont care anymore`,
      `don't care`,
      `whats the point`,
      `unmotivated`,
    ],
    emotions: [`Flat`, `Demotivated`],
    respond: (e) =>
      `Motivation is a poor thing to rely on and a normal thing to lose partway through a term. Structure does the work instead — ${e.studyWeeks >= 4 ? `you've already had ${pluralise(e.studyWeeks, `consistent study week`)}, so the routine exists and this is a dip rather than a collapse` : `two fixed blocks a week that actually happen will outperform any amount of trying to feel like it`}.`,
    steps: () => [
      `Do a five-minute version of the task rather than deciding whether to do the whole thing`,
      `Anchor study to something already fixed in your week`,
      `Check the basics — sleep, food, daylight all affect this more than they should`,
      `If everything feels equally impossible and rest isn't helping, that's closer to burnout and needs a different response`,
    ],
    followUps: [
      `Is this burnout?`,
      `How do I build a study routine?`,
      `How do I stop procrastinating?`,
    ],
    tools: [q.lifescore, q.health, q.resources],
  },
  {
    id: `aca-modules`,
    path: [`Academics`, `Planning`, `Choosing modules`],
    title: `Choosing modules`,
    patterns: [
      `choose modules`,
      `module choice`,
      `which module`,
      `optional module`,
      `pick modules`,
      `elective`,
    ],
    emotions: [`Unsure`],
    respond: (e) =>
      `Pick on assessment style as much as content — a module you'd enjoy taught by coursework is very different from the same module examined in three hours. ${e.avg ? `Your average is ${Math.round(e.avg)}%, so it's also worth knowing which format you actually perform better in.` : ``}`,
    steps: () => [
      `Check the assessment split before the reading list`,
      `Ask students in the year above rather than reading the handbook`,
      `Take one module that stretches you and not three`,
      `Consider what it evidences for the career you're heading towards, but don't let that be the only reason`,
    ],
    followUps: [`What's my strongest assessment format?`, `Which modules help my career plans?`],
    tools: [q.academics, q.career],
  },
];
const hc = [
  {
    id: `car-placement`,
    path: [`Career`, `Placements`, `Finding a placement`],
    title: `Getting a placement`,
    patterns: [
      `placement`,
      `internship`,
      `year in industry`,
      `get a placement`,
      `find a placement`,
      `placement year`,
      `summer internship`,
    ],
    emotions: [`Anxious`, `Behind`],
    respond: (e) =>
      `Applications open far earlier than most students expect — typically September or October, recruiting on a rolling basis, so schemes can close months before the published deadline. You're in ${e.year} with readiness at ${e.readiness}% and ${pluralise(e.cvLeft, `CV section`)} still unfinished.`,
    steps: (e) => [
      e.cvLeft > 0
        ? `Finish your CV first — ${pluralise(e.cvLeft, `section`)} left. It gates every application`
        : `Your CV is done, so start applying rather than polishing`,
      `List ten target employers and their opening dates`,
      `Apply broadly and early rather than perfectly and late`,
      `Do the money maths on a placement year before you commit`,
    ],
    followUps: [
      `How do I improve my CV?`,
      `What would a placement pay me?`,
      `How many should I apply to?`,
    ],
    tools: [
      q.career,
      {
        label: `Placement Salary calculator`,
        tab: `toolkit`,
      },
      q.resources,
    ],
  },
  {
    id: `car-cv`,
    path: [`Career`, `CV`, `Improving your CV`],
    title: `Improving your CV`,
    patterns: [
      `cv`,
      `resume`,
      `curriculum vitae`,
      `improve my cv`,
      `cv help`,
      `what to put on my cv`,
    ],
    emotions: [`Unsure`],
    respond: (e) =>
      e.cvLeft > 0
        ? `You've got ${pluralise(e.cvDone, `section`)} done and ${pluralise(e.cvLeft, `still to go`)}. Finishing those is the highest-value hour you can spend on your career this week — an unfinished CV blocks every application behind it.`
        : `Your checklist is complete, so the remaining gain is tailoring. A finished CV sent unmodified to twenty employers still reads as generic, and fifteen minutes per application changes the response rate more than anything else.`,
    steps: () => [
      `Cut it to one page`,
      `Replace every adjective with the thing you did that proves it — numbers help enormously`,
      `Describe part-time work in terms of responsibility and results; recruiters value it more than students think`,
      `Tailor the top half to the three things the job description clearly cares about`,
    ],
    followUps: [
      `Does my bar job count?`,
      `Should I include a photo?`,
      `How do I write about a project?`,
    ],
    tools: [q.career, q.resources],
  },
  {
    id: `car-interview`,
    path: [`Career`, `Interviews`, `Interview preparation`],
    title: `Preparing for an interview`,
    patterns: [
      `interview`,
      `interviews`,
      `star`,
      `competency question`,
      `interview questions`,
      `got an interview`,
      `interview tomorrow`,
    ],
    emotions: [`Nervous`],
    respond: (e) =>
      `Graduate interviews are more predictable than they feel — competency questions rotate around teamwork, conflict, pressure, failure and leadership. Prepare five detailed stories rather than fifty answers. ${e.interviewPrepPct < 100 ? `Your prep checklist is at ${e.interviewPrepPct}%.` : `Your prep checklist is complete, so practise out loud rather than reading it again.`}`,
    steps: () => [
      `Write five real stories from your own experience`,
      `Practise one out loud in Situation, Task, Action, Result — spend most of it on Action`,
      `Add a measurable result to each story`,
      `Prepare three questions specific to the role, not the website`,
    ],
    followUps: [
      `How do I answer a failure question?`,
      `What if I can't answer something?`,
      `What should I ask them?`,
    ],
    tools: [q.career, q.resources],
  },
  {
    id: `car-assessment`,
    path: [`Career`, `Interviews`, `Assessment centres`],
    title: `Assessment centres`,
    patterns: [
      `assessment centre`,
      `assessment center`,
      `group exercise`,
      `aptitude test`,
      `psychometric`,
      `numerical test`,
      `situational judgement`,
    ],
    emotions: [`Nervous`],
    respond: () =>
      `You're scored against a fixed competency framework, not against the other candidates — everyone in the room can pass. That changes how you should behave completely: helping someone else contribute is rewarded, and talking over people to look dominant is penalised.`,
    steps: () => [
      `Do ten practice numerical or situational judgement questions — the format is learnable`,
      `Read the company's stated values; those are usually the scoring criteria`,
      `In group exercises, be the person who summarises and watches the clock`,
      `Check what your careers service offers for free before paying for anything`,
    ],
    followUps: [`How do I prepare for the tests?`, `What if I get a difficult group?`],
    tools: [q.career, q.resources],
  },
  {
    id: `car-what-career`,
    path: [`Career`, `Career decisions`, `Not knowing what you want`],
    title: `Not knowing what career you want`,
    patterns: [
      `dont know what i want`,
      `don't know what to do`,
      `what career`,
      `no idea what job`,
      `which industry`,
      `career path`,
      `what should i do after uni`,
    ],
    emotions: [`Lost`, `Anxious`],
    respond: (e) =>
      `Not knowing is normal in ${e.year} and it isn't a problem to solve by thinking harder. It's solved by narrowing through contact — a few conversations with people doing the job tell you more than weeks of research.`,
    steps: () => [
      `Find three alumni from your course and ask what their work is actually like`,
      `Pick two industries to rule out rather than one to commit to`,
      `Take the placement or internship that's available; direction usually comes after experience, not before`,
      `Write down what you've enjoyed rather than what you're supposed to want`,
    ],
    followUps: [`How do I approach alumni?`, `How do I build experience without a plan?`],
    tools: [q.career, q.resources, q.notes],
  },
  {
    id: `car-experience`,
    path: [`Career`, `CV`, `Building experience`],
    title: `No experience to put down`,
    patterns: [
      `no experience`,
      `not enough experience`,
      `need experience`,
      `nothing to write`,
      `havent done anything`,
      `haven't done anything`,
    ],
    emotions: [`Discouraged`],
    respond: (e) =>
      `You almost certainly have more than you think — ${e.experienceCount ? `you've already written up ${pluralise(e.experienceCount, `piece`)}` : `you just haven't written any of it down yet`}. A retail shift, a society role and a group project all evidence the same things a graduate scheme is looking for.`,
    steps: () => [
      `Write up three things with the skills each one gave you`,
      `Include part-time work, society roles and course projects — they all count`,
      `Add a number wherever you can: how many, how much, how often`,
      `Three well-evidenced entries is where interview answers stop being a stretch`,
    ],
    followUps: [`Does my part-time job count?`, `How do I write up a university project?`],
    tools: [q.career, q.resources],
  },
  {
    id: `car-rejection`,
    path: [`Career`, `Career decisions`, `Rejection`],
    title: `Rejections`,
    patterns: [
      `rejected`,
      `rejection`,
      `didnt get it`,
      `didn't get it`,
      `no offer`,
      `unsuccessful`,
      `keep getting rejected`,
    ],
    emotions: [`Deflated`, `Discouraged`],
    respond: (e) =>
      `Graduate and placement recruitment has genuinely low success rates per application — that's the process, not a verdict on you. ${e.interviews ? `You've logged ${pluralise(e.interviews, `interview`)}, which means you're already getting past the stage most applications die at.` : `Each rejection is information about the process rather than about your worth.`}`,
    steps: () => [
      `Ask for feedback — some employers give it and almost nobody asks`,
      `Check whether you're being filtered at application or at interview; they need different fixes`,
      `Increase volume before increasing polish, up to the point you can still tailor each one`,
      `Keep a note of what you'd change; the fourth application is much better than the first`,
    ],
    followUps: [`How do I improve my applications?`, `How many should I be sending?`],
    tools: [q.career, q.notes, q.resources],
  },
  {
    id: `car-linkedin`,
    path: [`Career`, `LinkedIn`, `Profile`],
    title: `LinkedIn`,
    patterns: [`linkedin`, `linked in`, `online profile`, `personal brand`, `professional profile`],
    emotions: [`Unsure`],
    respond: () =>
      `You don't need to post. You need a profile that stands up when someone checks you after an application — recruiters use it as a search engine, so a skill that isn't written down makes you invisible for it.`,
    steps: () => [
      `Rewrite your headline to say what you do and what you want, not 'Student at X'`,
      `List every relevant skill and tool by name`,
      `Send one specific connection request to an alum this week`,
      `Make sure it matches your CV — mismatches get noticed`,
    ],
    followUps: [`How do I message someone I don't know?`, `Do I need LinkedIn Premium?`],
    tools: [q.career, q.resources],
  },
  {
    id: `car-salary`,
    path: [`Career`, `Career decisions`, `Salary`],
    title: `Understanding salaries and offers`,
    patterns: [
      `salary`,
      `how much will i earn`,
      `take home`,
      `graduate salary`,
      `pay after tax`,
      `is this a good offer`,
      `worth the money`,
    ],
    emotions: [`Curious`, `Unsure`],
    respond: () =>
      `Compare offers after tax, National Insurance, student loan and commuting — the headline figure is rarely the useful one. A job paying £2,000 more that costs £1,800 a year to reach is worth £200.`,
    steps: () => [
      `Run the number through the take-home calculator, including your student loan plan`,
      `Add the commute cost and the hours it takes`,
      `Check whether the pension is matched — declining a match is turning down salary`,
      `Compare what's left after rent, not what's on the offer letter`,
    ],
    followUps: [`What would I actually take home?`, `What does my commute cost?`],
    tools: [
      q.takehome,
      {
        label: `Commute Cost calculator`,
        tab: `toolkit`,
      },
      q.career,
    ],
  },
  {
    id: `car-networking`,
    path: [`Career`, `Networking`, `Getting started`],
    title: `Networking`,
    patterns: [
      `networking`,
      `network`,
      `meet people`,
      `contacts`,
      `career fair`,
      `reach out`,
      `cold message`,
    ],
    emotions: [`Awkward`],
    respond: () =>
      `The version of networking people dislike is selling yourself to a stranger. The version that works is asking someone what their job is actually like — people answer that willingly, and it's much easier when the other person is doing the talking.`,
    steps: () => [
      `Start with alumni from your course; they're the warmest audience and the least used`,
      `Prepare two questions you'd genuinely like answered`,
      `Follow up within 24 hours referencing something specific`,
      `Go to one departmental or society event this term`,
    ],
    followUps: [`What do I say in a first message?`, `Isn't this just using people?`],
    tools: [q.career, q.events, q.resources],
  },
  {
    id: `car-final-year`,
    path: [`Career`, `Transition`, `Final year`],
    title: `Final year and what comes next`,
    patterns: [
      `final year`,
      `graduating`,
      `after graduation`,
      `graduate job`,
      `graduate scheme`,
      `leaving uni`,
      `last year`,
    ],
    emotions: [`Pressured`, `Uncertain`],
    respond: (e) =>
      `Graduate scheme applications open in the autumn of final year and close on a rolling basis, which means the busiest academic term collides with the busiest application one. Your readiness is ${e.readiness}%, so the useful question is what's missing rather than whether to start.`,
    steps: (e) => [
      e.cvLeft > 0
        ? `Finish the CV before term starts`
        : `Set a weekly application target rather than applying in bursts`,
      `Block application time in the same calendar as your deadlines — they will compete`,
      `Apply to schemes and to direct-entry roles; smaller employers recruit later and are less contested`,
      `Do the graduate finances maths so an offer is a decision rather than a surprise`,
    ],
    followUps: [
      `What would I save on a graduate salary?`,
      `How do I balance applications and final year?`,
    ],
    tools: [
      q.career,
      {
        label: `Savings After Graduation`,
        tab: `toolkit`,
      },
      q.resources,
    ],
  },
];
const gc = [
  {
    id: `wel-sleep`,
    path: [`Health`, `Sleep`, `Fixing your sleep`],
    title: `Sleep is a mess`,
    patterns: [
      `sleep`,
      `cant sleep`,
      `can't sleep`,
      `tired`,
      `exhausted`,
      `sleep schedule`,
      `up late`,
      `insomnia`,
      `wake up tired`,
      `bad sleep`,
    ],
    emotions: [`Exhausted`, `Frustrated`],
    respond: (e) =>
      e.sleepAvg
        ? `You're averaging ${e.sleepAvg.toFixed(1)} hours a night against a ${e.sleepGoal}-hour target. ${e.sleepAvg < e.sleepGoal - 1 ? `Everything downstream of that — focus, appetite, motivation to train — is being paid for out of it.` : `That's holding, which is worth protecting through the next deadline week when it usually slips.`}`
        : `There's no sleep logged yet, so I'd rather not guess. One tap a morning in Wellbeing → Sleep and this stops being general advice within a week.`,
    steps: () => [
      `Fix the wake time first, including weekends — bedtime follows on its own within a few days`,
      `Move the phone charger out of arm's reach of the bed`,
      `Cut caffeine after mid-afternoon`,
      `If you're awake more than twenty minutes, get up and do something dull in low light`,
    ],
    followUps: [`What time should I go to bed?`, `How much sleep debt do I have?`, `Do naps help?`],
    tools: [
      q.sleepCalc,
      {
        label: `Sleep Debt calculator`,
        tab: `toolkit`,
      },
      q.health,
    ],
  },
  {
    id: `wel-stress`,
    path: [`Health`, `Mental wellbeing`, `Stress`],
    title: `Feeling stressed`,
    patterns: [
      `stress`,
      `stressed`,
      `anxious`,
      `anxiety`,
      `panicking`,
      `cant cope`,
      `can't cope`,
      `too much pressure`,
      `worried all the time`,
    ],
    emotions: [`Stressed`, `Anxious`, `Overwhelmed`],
    respond: (e) =>
      `A worry held in your head loops and grows; the same worry written down becomes a finite list, and the list is nearly always shorter than the feeling. ${e.overdue > 0 ? `You've also got ${pluralise(e.overdue, `overdue assignment`)}, which is a concrete thing making this worse and a concrete thing that can be reduced.` : ``}`,
    steps: () => [
      `Write down everything on your mind, unfiltered`,
      `Mark each item: act now, act later, or outside your control`,
      `Do the smallest actionable one today, specifically because it's small`,
      `Get outside for twenty minutes — it changes the baseline more than it should`,
    ],
    followUps: [
      `Is this burnout?`,
      `When should I get help?`,
      `How do I stop overthinking at night?`,
    ],
    tools: [q.health, q.notes, q.resources],
  },
  {
    id: `wel-burnout`,
    path: [`Health`, `Mental wellbeing`, `Burnout`],
    title: `Burnout`,
    patterns: [
      `burnout`,
      `burnt out`,
      `burned out`,
      `nothing left`,
      `cant do this anymore`,
      `can't do this anymore`,
      `exhausted all the time`,
      `dont enjoy anything`,
    ],
    emotions: [`Exhausted`, `Flat`, `Detached`],
    respond: () =>
      `Burnout usually presents as three things together: exhaustion that sleep doesn't touch, growing cynicism about work you used to care about, and a sense that you're no longer any good at it. Most students read that as a character failure and respond by working harder, which is exactly the wrong direction.`,
    steps: () => [
      `Name one commitment you could drop or pause this month`,
      `Take one genuinely offline hour — scrolling is the same alertness in a different posture`,
      `Check what extenuating circumstances process your university has, before you need it`,
      `Tell one person how you're actually doing`,
    ],
    followUps: [
      `How do I know if it's burnout or laziness?`,
      `Will dropping something look bad?`,
      `Who do I talk to?`,
    ],
    tools: [q.health, q.lifescore, q.resources],
  },
  {
    id: `wel-eating`,
    path: [`Health`, `Nutrition`, `Eating well cheaply`],
    title: `Eating badly`,
    patterns: [
      `eating badly`,
      `eat healthier`,
      `diet`,
      `nutrition`,
      `meal prep`,
      `cooking`,
      `protein`,
      `not eating properly`,
      `junk food`,
    ],
    emotions: [`Guilty`],
    respond: (e) =>
      e.proteinAvg
        ? `You're averaging ${Math.round(e.proteinAvg)}g of protein a day against a ${e.proteinGoal}g target. Most student diets are heavy on cheap carbohydrate and light on protein, which is why hunger comes back two hours later.`
        : `Nothing's logged yet, so start there rather than with a plan. Eating well at university is a logistics problem, not a nutrition one — nobody fails at this because they didn't know vegetables were good.`,
    steps: () => [
      `Get some protein into every meal — eggs, tinned fish, frozen chicken, Greek yoghurt, lentils`,
      `Buy frozen vegetables; nutritionally comparable, cheaper, and they don't rot in a shared fridge`,
      `Cook a base, not a dish — one pot that becomes three different meals`,
      `Portion and freeze meat on the day you buy it`,
    ],
    followUps: [
      `How much protein do I need?`,
      `What's a cheap high-protein meal?`,
      `What should my calories be?`,
    ],
    tools: [q.macroCalc, q.health, q.resources],
  },
  {
    id: `wel-gym`,
    path: [`Health`, `Fitness`, `Starting and staying consistent`],
    title: `Starting or restarting the gym`,
    patterns: [
      `gym`,
      `exercise`,
      `workout`,
      `training`,
      `get fit`,
      `start training`,
      `stopped going`,
      `fitness`,
      `lift`,
    ],
    emotions: [`Motivated`, `Guilty`],
    respond: (e) =>
      `${e.sessions14 >= 6 ? `You've done ${pluralise(e.sessions14, `session`)} in the last fortnight, which is above the three-a-week line where fitness holds rather than drifts.` : `You've done ${pluralise(e.sessions14, `session`)} in the last fortnight. Three a week is the line where fitness holds — that's ${6 - e.sessions14} more sessions a fortnight.`} The plan that fails is always the ambitious one.`,
    steps: () => [
      `Three sessions, not five — five is unsustainable alongside a degree and a job`,
      `Anchor each one to something already fixed in your week`,
      `Do the first session at half the intensity you planned`,
      `Count walking; students who dismiss anything that isn't a gym session end up doing less overall`,
    ],
    followUps: [
      `How do I stay consistent?`,
      `What if I can't afford the gym?`,
      `How many calories does that burn?`,
    ],
    tools: [
      q.health,
      {
        label: `Calories Burned calculator`,
        tab: `toolkit`,
      },
      q.resources,
    ],
  },
  {
    id: `wel-routine`,
    path: [`Health`, `Lifestyle`, `Building a routine`],
    title: `No routine`,
    patterns: [
      `routine`,
      `no structure`,
      `days blur`,
      `chaotic`,
      `build habits`,
      `habit`,
      `consistency`,
      `cant stick to anything`,
      `can't stick to anything`,
    ],
    emotions: [`Unsettled`],
    respond: (e) =>
      e.habits.length
        ? `You're tracking ${pluralise(e.habits.length, `habit`)} with a longest current run of ${pluralise(e.bestStreak, `day`)}. ${e.bestStreak >= 21 ? `That one's anchored — the rule that protects the rest is never missing twice.` : `The thing that moves this is anchoring, not willpower: attach the habit to something already fixed in your week.`}`
        : `University removes almost all the structure school gave you and doesn't replace it. Two or three genuinely fixed points a week give the whole thing a shape — you don't need a timetabled life.`,
    steps: () => [
      `Identify three things you do reliably every week`,
      `Attach one new habit to one of them`,
      `Adopt the never-miss-twice rule — one miss is nothing, two is how habits end`,
      `Rebuild the anchors at the start of each term rather than expecting them to carry over`,
    ],
    followUps: [
      `How long does a habit take to form?`,
      `What's my habit consistency?`,
      `How do I restart after breaking a streak?`,
    ],
    tools: [q.health, q.lifescore, q.resources],
  },
  {
    id: `wel-lonely`,
    path: [`Health`, `Mental wellbeing`, `Loneliness`],
    title: `Feeling lonely`,
    patterns: [
      `lonely`,
      `loneliness`,
      `no friends`,
      `homesick`,
      `isolated`,
      `dont know anyone`,
      `don't know anyone`,
      `left out`,
      `miss home`,
    ],
    emotions: [`Lonely`, `Homesick`, `Low`],
    respond: () =>
      `This is among the most reported student problems and almost never talked about, which is precisely what makes it worse. Everyone is comparing their internal experience to other people's external one, and losing.`,
    steps: () => [
      `Join one thing that meets every week — frequency builds friendship, not good first conversations`,
      `Go at least three times before deciding; the second and third are where it starts working`,
      `Start one conversation you'd normally avoid`,
      `Say yes to one invitation you'd normally decline`,
    ],
    followUps: [`What if I've left it too late in the year?`, `When is it more than loneliness?`],
    tools: [q.events, q.health, q.resources],
  },
  {
    id: `wel-balance`,
    path: [`Health`, `Lifestyle`, `Balance`],
    title: `No balance between everything`,
    patterns: [
      `balance`,
      `work life balance`,
      `no time for myself`,
      `all i do is study`,
      `social life`,
      `too busy`,
      `no free time`,
    ],
    emotions: [`Stretched`],
    respond: (e) =>
      e.weakestArea
        ? `Looking across your five areas, ${e.weakestArea} is the one being carried at the expense of the others. Four areas holding while one is run into the ground isn't "fine on average" — that gap is what burnout usually looks like before it arrives.`
        : `Balance isn't an equal split, it's making sure nothing is being run into the ground. Two or three fixed points a week that aren't work protect the rest more than they look like they should.`,
    steps: () => [
      `Put one thing in the diary that isn't work`,
      `Check which of your five areas is furthest behind rather than pushing your strongest`,
      `Protect sleep first; it's the input to everything else`,
      `Audit where the week actually goes before deciding you have no time`,
    ],
    followUps: [`Where is my time going?`, `Which area needs the most attention?`],
    tools: [
      q.lifescore,
      {
        label: `Time Audit calculator`,
        tab: `toolkit`,
      },
      q.health,
    ],
  },
  {
    id: `wel-independence`,
    path: [`Health`, `Lifestyle`, `Living independently`],
    title: `Living away from home`,
    patterns: [
      `living alone`,
      `moved out`,
      `independent`,
      `adulting`,
      `first time living`,
      `look after myself`,
      `dont know how to`,
    ],
    emotions: [`Daunted`],
    respond: () =>
      `Nobody teaches this and everybody pretends they already know it. The admin is learnable in an afternoon; the housemates are the genuinely hard part, and almost every problem there is preventable with one slightly awkward conversation in week one.`,
    steps: () => [
      `Register with a local GP before you need one`,
      `Claim your council tax student exemption`,
      `Check whether your laptop and phone are actually insured`,
      `Have the house-rules conversation in the first fortnight, while it's still logistics rather than confrontation`,
    ],
    followUps: [`What admin do I need to sort?`, `How do we agree house rules?`],
    tools: [q.resources, q.notes, q.billSplit],
  },
  {
    id: `wel-help`,
    path: [`Health`, `Mental wellbeing`, `Getting support`],
    title: `Whether to get help`,
    patterns: [
      `need help`,
      `should i see someone`,
      `counselling`,
      `therapy`,
      `mental health`,
      `wellbeing service`,
      `talk to someone`,
      `struggling`,
    ],
    emotions: [`Uncertain`, `Low`],
    respond: () =>
      `You don't need to be in crisis to deserve support, and waiting until you are makes everything harder. University wellbeing services handle stress, homesickness, sleep and low mood — not just emergencies — and they're consistently underused by students who assume their problems aren't serious enough.`,
    steps: () => [
      `Find your university's wellbeing service page and note how to book`,
      `Register with a GP near your university if you haven't`,
      `Save Samaritans (116 123, free, any time) and Shout (text 85258) in your phone`,
      `Tell one person how you're actually doing this week`,
    ],
    followUps: [`Will this affect my degree?`, `What if I need help right now?`],
    tools: [q.health, q.resources],
  },
  {
    id: `wel-confidence`,
    path: [`Health`, `Mental wellbeing`, `Confidence`],
    title: `Low confidence`,
    patterns: [
      `confidence`,
      `confident`,
      `imposter`,
      `not good enough`,
      `everyone else is better`,
      `self doubt`,
      `compare myself`,
    ],
    emotions: [`Insecure`, `Low`],
    respond: (e) =>
      `Comparing your inside to everyone else's outside is a losing game, and it's the default setting at university. ${e.milestonesEarned ? `For what it's worth, your own records show ${pluralise(e.milestonesEarned, `milestone`)} genuinely earned — that's evidence rather than reassurance.` : `Your own records are the antidote: they're the one place the comparison is against yourself last term.`}`,
    steps: () => [
      `Look at what you've actually done rather than how you feel about it`,
      `Keep a running note of things that went well — you'll need it for applications anyway`,
      `Ask one person how they found something you found hard; the answer is usually 'also hard'`,
      `Act before you feel ready — confidence follows evidence, not the other way round`,
    ],
    followUps: [`What have I actually achieved?`, `How do I stop comparing myself?`],
    tools: [q.insights, q.lifescore, q.notes],
  },
];
export const _c = [
  ...pc.map((e) => ({
    ...e,
    mentor: `financial`,
  })),
  ...mc.map((e) => ({
    ...e,
    mentor: `academic`,
  })),
  ...hc.map((e) => ({
    ...e,
    mentor: `career`,
  })),
  ...gc.map((e) => ({
    ...e,
    mentor: `wellbeing`,
  })),
];
export const vc = {
  financial: [
    `How do I make my student loan last?`,
    `Why do I always run out of money?`,
    `How much should I save?`,
    `Can I afford this?`,
  ],
  academic: [
    `How do I stop procrastinating?`,
    `What do I need in my exam?`,
    `I've fallen behind — where do I start?`,
    `How do I revise properly?`,
  ],
  career: [
    `How do I get a placement?`,
    `How do I improve my CV?`,
    `I've got an interview — how do I prepare?`,
    `I don't know what career I want`,
  ],
  wellbeing: [
    `How do I fix my sleep?`,
    `How do I build a better routine?`,
    `I'm feeling really stressed`,
    `How do I eat well on a budget?`,
  ],
};
export const yc = (e) =>
  String(e)
    .toLowerCase()
    .replace(/[’']/g, `'`)
    .replace(/[^a-z0-9£'\s]/g, ` `)
    .replace(/\s+/g, ` `)
    .trim();
export const bc = new Set(
  `i.im.i'm.a.an.the.is.it.to.for.my.me.and.of.do.how.what.can.should.am.are.in.on.at.with.have.has.get.got`.split(
    `.`,
  ),
);
