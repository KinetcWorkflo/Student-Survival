import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BellIcon,
  LogOutIcon,
  MenuIcon,
  SettingsIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import { Card } from "./components/ui.jsx";
import { en, ln, sn } from "./data/academicSeed.js";
import {
  Bs,
  Cs,
  Fs,
  Gs,
  Is,
  Ls,
  Ns,
  Ps,
  Rs,
  Ts,
  Ws,
  Xs,
  ac,
  bs,
  cs,
  fs,
  ic,
  ls,
  nc,
  rc,
  ss,
  vs,
  ws,
  xs,
  zs,
} from "./data/seed.js";
import { AcademicsScreen } from "./features/academics/AcademicsScreen.jsx";
import { ku } from "./features/academics/academicsLogic.js";
import { AssistantScreen } from "./features/assistant/AssistantScreen.jsx";
import { AuthScreen } from "./features/auth/AuthScreen.jsx";
import { ExampleDataBanner } from "./components/ExampleDataBanner.jsx";
import { CalculatorsScreen } from "./features/calculators/CalculatorsScreen.jsx";
import { CareerScreen } from "./features/career/CareerScreen.jsx";
import { Qu, ed } from "./features/career/careerLogic.js";
import { CountdownsScreen } from "./features/countdowns/CountdownsScreen.jsx";
import { EmergencyModeScreen } from "./features/emergency/EmergencyModeScreen.jsx";
import { EventsScreen } from "./features/events/EventsScreen.jsx";
import { FinanceScreen } from "./features/finance/FinanceScreen.jsx";
import { nu, tu } from "./features/finance/financeLogic.js";
import { GroceryKitScreen } from "./features/grocery/GroceryKitScreen.jsx";
import { Pi, gi } from "./features/grocery/groceryKit.js";
import { GrowthHubScreen } from "./features/growth/GrowthHubScreen.jsx";
import { ai, ci, ui } from "./features/growth/growthData.js";
import { $ } from "./features/health/ExercisePlan.jsx";
import { HealthScreen } from "./features/health/HealthScreen.jsx";
import { Ed, Pd, xd } from "./features/health/habitLogic.js";
import { HomeScreen } from "./features/home/HomeScreen.jsx";
import { HouseHubScreen } from "./features/house/HouseHubScreen.jsx";
import { ar, pr, sr } from "./features/house/houseMoney.js";
import { IncomePlannerScreen } from "./features/income/IncomePlannerScreen.jsx";
import { Yr } from "./features/income/incomePlanner.js";
import { LifestyleProgressScreen } from "./features/lifestyle/LifestyleProgressScreen.jsx";
import { computeLifestyleProgress } from "./features/lifestyle/lifestyleProgress.js";
import { MentorChat, MentorsScreen } from "./features/mentors/MentorsScreen.jsx";
import { lc, sc } from "./features/mentors/mentorContent.js";
import { MilestonesScreen } from "./features/milestones/MilestonesScreen.jsx";
import { NotesScreen } from "./features/notes/NotesScreen.jsx";
import { Pc } from "./features/notes/noteHelpers.js";
import { NotificationCentre } from "./features/notifications/NotificationCentre.jsx";
import { buildNotifications } from "./features/notifications/notificationRules.js";
import { StudyPlannerScreen } from "./features/planner/StudyPlannerScreen.jsx";
import { PremiumScreen } from "./features/premium/PremiumScreen.jsx";
import { Wn, Xn, Yn, Zn, qn } from "./features/priorities/priorityEngine.js";
import { ResourcesScreen } from "./features/resources/ResourcesScreen.jsx";
import { SettingsScreen } from "./features/settings/SettingsScreen.jsx";
import { TodayScreen } from "./features/today/TodayScreen.jsx";
import { YourYearScreen } from "./features/year/YourYearScreen.jsx";
import { Dr, Er, Ir, Mr, Nr, Or, Tr, br } from "./features/year/academicPhase.js";
import { PAID_PLANS, returningFromStripe, useBilling } from "./lib/billing.js";
import { PlanContext, useToast } from "./lib/contexts.js";
import { assignmentProgress, daysUntil, startOfWeekISO } from "./lib/dates.js";
import { formatMoney } from "./lib/format.js";
import { dn, fn } from "./lib/grades.js";
import { usePersistentState } from "./lib/usePersistentState.js";
import { clearAllData, daysLeftInMonth, exampleOr, isExampleData, today } from "./lib/dataMode.js";
export function App({ theme, appearance, setAppearance }) {
  let r = useToast(),
    [i, a] = useState(true),
    [o, s] = useState(() => (returningFromStripe() ? `subscription` : `home`)),
    [c, l] = useState(false),
    [u, d] = usePersistentState(`profile`, {
      name: `Alex Morgan`,
      email: `alex.morgan@aston.ac.uk`,
      university: `Aston University`,
      course: `BSc Economics and Management`,
      year: `2nd Year`,
      accommodation: `Shared House`,
      monthlyBudget: 650,
      termStart: `2026-05-25`,
    }),
    [f, p] = usePersistentState(`transactions`, exampleOr(Dr, [])),
    [m, h] = usePersistentState(`bills`, exampleOr(Or, [])),
    [g, v] = usePersistentState(
      `savingsGoals`,
      exampleOr([{ id: 1, name: `Holiday`, current: 180, target: 400 }], []),
    ),
    [y, b] = usePersistentState(`customWantsCategories`, []),
    [x, S] = usePersistentState(`customNeedsCategories`, []),
    [C, w] = usePersistentState(`hiddenWantsCategories`, []),
    [T, ee] = usePersistentState(`hiddenNeedsCategories`, []),
    [E, D] = usePersistentState(`daysSinceReview`, exampleOr(9, 0)),
    O = () => D(0),
    [k, te] = usePersistentState(`incomeSources`, exampleOr(Nr, [])),
    [A, j] = usePersistentState(
      `studentFinancePayments`,
      exampleOr([{ id: 1, date: `2026-09-22`, amount: 1850, status: `Not paid` }], []),
    ),
    [re, M] = usePersistentState(`timetable`, exampleOr(en, [])),
    [N, ie] = usePersistentState(`assignments`, exampleOr(sn, [])),
    [ae, oe] = usePersistentState(`studySessionsThisWeek`, exampleOr(2, 0)),
    [se, ce] = usePersistentState(`customStudyTasks`, {}),
    [le, ue] = usePersistentState(`studyWeekAnchor`, () => startOfWeekISO());
  useEffect(() => {
    let e = startOfWeekISO();
    if (e !== le) {
      oe(0);
      ue(e);
    }
  }, []);
  let [de, P] = usePersistentState(`moduleDetails`, exampleOr(ln, [])),
    [fe, pe] = usePersistentState(`placements`, ss),
    [F, me] = usePersistentState(`careerProfile`, {
      skills: [],
      projects: [],
      interests: [],
      goal: ``,
      cvCreated: false,
    }),
    [he, ge] = usePersistentState(`skillTracker`, exampleOr(fs, { technical: [], soft: [] })),
    [_e, ve] = usePersistentState(`roadmapChecks`, () =>
      Object.fromEntries(Object.entries(ls).map(([e, t]) => [e, t.items.map(() => false)])),
    ),
    [ye, be] = usePersistentState(`interviewPrep`, Qu),
    xe = {
      ...Qu,
      ...ye,
    },
    Se = (e) =>
      be((t) => {
        let n = {
          ...Qu,
          ...t,
        };
        return typeof e == `function` ? e(n) : e;
      }),
    [Ce, we] = usePersistentState(`experienceItems`, exampleOr(vs, [])),
    [Te, Ee] = usePersistentState(
      `cvChecklist`,
      exampleOr(
        cs,
        cs.map((e) => ({ ...e, done: false })),
      ),
    ),
    [De, Oe] = usePersistentState(`customRoadmapItems`, {}),
    [ke, Ae] = usePersistentState(`roadmapItemEdits`, {}),
    [je, Me] = usePersistentState(`roadmapRemovedItems`, {}),
    [Ne, Pe] = usePersistentState(
      `healthStats`,
      exampleOr(bs, {
        ...bs,
        calorieGoal: 2e3,
        proteinGoal: 75,
        carbsGoal: 250,
        fatsGoal: 70,
        goal: `Maintain`,
      }),
    ),
    Fe = {
      ...bs,
      ...Ne,
    },
    Ie = (e) =>
      Pe((t) => {
        let n = {
          ...bs,
          ...t,
        };
        return typeof e == `function` ? e(n) : e;
      }),
    [Le, Re] = usePersistentState(`foodLog`, exampleOr(Ws, [])),
    [ze, Be] = usePersistentState(`mealPlan`, {}),
    [He, Ue] = usePersistentState(
      `habits`,
      exampleOr(
        Ns,
        Ns.filter((e) => [2, 3, 4, 5].includes(e.id)).map((e) => ({ ...e, history: [] })),
      ),
    ),
    Ge = useMemo(
      () =>
        He.map((e) => {
          let t = {
            ...e,
            type: e.type || `good`,
            history: Array.isArray(e.history) ? e.history : [],
          };
          return {
            ...t,
            icon: (Ns.find((t) => t.id === e.id) || Ns[0]).icon,
            streak: Ed(t),
            doneToday: xd(t),
          };
        }),
      [He],
    ),
    [Ke, qe] = usePersistentState(`moodHistory`, exampleOr(Ps, [])),
    [Je, Ye] = usePersistentState(`todayMood`, null),
    [Xe, Ze] = usePersistentState(`sleepLog`, exampleOr(xs, [])),
    Qe = useMemo(
      () =>
        Array.isArray(Xe)
          ? Xe.filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e?.date) && typeof e.hours == `number`)
          : [],
      [Xe],
    ),
    [$e] = useState(() => exampleOr(Cs, [])),
    [et, tt] = usePersistentState(`workoutLog`, exampleOr(ws, [])),
    [nt, rt] = usePersistentState(`journalEntries`, exampleOr(Ts, [])),
    [it, at] = usePersistentState(`waterToday`, exampleOr(5, 0)),
    [ot, st] = usePersistentState(`mealsToday`, exampleOr(2, 0)),
    [lt, ut] = usePersistentState(`stressToday`, 5),
    [dt, ft] = usePersistentState(`socialToday`, null),
    [pt, mt] = usePersistentState(`checkInStreak`, 0),
    [ht, gt] = usePersistentState(`lastCheckInDate`, null),
    [_t, vt] = usePersistentState(`studyStreak`, 0),
    [yt, bt] = usePersistentState(`lastStudyDate`, null),
    xt = (e, t, n, r) => {
      let i = new Date().toISOString().slice(0, 10);
      if (e !== i) {
        r(e === new Date(Date.now() - 864e5).toISOString().slice(0, 10) ? n + 1 : 1);
        t(i);
      }
    },
    St = () => xt(ht, gt, pt, mt),
    Ct = () => xt(yt, bt, _t, vt),
    [wt] = useState(() => exampleOr(Fs, [])),
    [Tt, Dt] = usePersistentState(`mealsHistory`, exampleOr(Is, [])),
    [Ot, kt] = usePersistentState(`stressHistory`, exampleOr(Ls, [])),
    [At, jt] = usePersistentState(`socialHistory`, exampleOr(Rs, [])),
    [Mt] = useState(() => exampleOr(zs, [])),
    [Nt] = useState(() => exampleOr(Bs, [])),
    [Pt, Ft] = usePersistentState(`notifPrefs`, Gs),
    It = useMemo(
      () => ({
        ...Gs,
        ...(Pt || {}),
      }),
      [Pt],
    ),
    [Lt, Rt] = usePersistentState(`preferences`, Xs),
    Bt = useMemo(
      () => ({
        ...Xs,
        ...(Lt || {}),
      }),
      [Lt],
    ),
    billing = useBilling(r),
    Vt = billing.plan,
    Ht = billing.setDemoPlan,
    [Ut, Wt] = useState(`Overview`),
    [Kt, qt] = useState(`Overview`),
    [Yt, Xt] = useState(`Overview`),
    [Zt, Qt] = useState(`Overview`),
    [$t, tn] = useState(null),
    [nn, rn] = usePersistentState(`events`, exampleOr(Ir, [])),
    [an, on] = usePersistentState(`notes`, exampleOr(Pc, [])),
    [cn, un] = usePersistentState(`noteFolders`, []),
    [pn, mn] = usePersistentState(`removedNoteCategories`, []),
    [hn, gn] = usePersistentState(`noteBin`, []),
    [_n, vn] = usePersistentState(
      `grocery`,
      exampleOr(Pi, {
        ...Pi,
        housemates: [`You`],
        lists: [],
        history: [],
        meals: {},
        pantry: Object.fromEntries(Object.keys(Pi.pantry).map((e) => [e, `In stock`])),
      }),
    ),
    [yn, bn] = usePersistentState(
      `house`,
      exampleOr(pr, { ...pr, members: [`You`], expenses: [], tasksDone: {}, projects: [] }),
    ),
    [xn, Sn] = usePersistentState(`customCountdowns`, []),
    [Cn, wn] = usePersistentState(`challenges`, ci),
    [Tn, En] = usePersistentState(`yearRound`, gi),
    Dn = useMemo(
      () => ({
        ...ci,
        ...(Cn || {}),
      }),
      [Cn],
    ),
    On = useMemo(
      () => ({
        ...gi,
        ...(Tn || {}),
      }),
      [Tn],
    ),
    [kn, An] = usePersistentState(`emergencyOn`, false),
    [jn, Mn] = usePersistentState(`actionsDone`, {
      day: $,
      ids: [],
    }),
    [Nn, Pn] = usePersistentState(`resourceProgress`, {}),
    [Fn, In] = usePersistentState(`toolkit`, {
      favourites: [],
      recent: [],
    }),
    [Rn, zn] = usePersistentState(`savedAdvice`, []),
    [Bn, Vn] = usePersistentState(`milestoneDates`, {}),
    [Hn, Un] = usePersistentState(`weeklyReviewViewed`, false),
    [Gn, Kn] = usePersistentState(`weeklyReviewWeekAnchor`, () => startOfWeekISO());
  useEffect(() => {
    let e = startOfWeekISO();
    if (e !== Gn) {
      Un(false);
      Kn(e);
    }
  }, []);
  let [Jn, Qn] = useState(null),
    [$n, er] = useState(`financial`),
    [tr, nr] = usePersistentState(`notifSeen`, {
      day: $,
      at: {},
    }),
    rr = (tr && tr.day === $ && tr.at) || {},
    ir = useCallback(
      (e) => {
        nr((t) => {
          let n =
              t && t.day === $
                ? t
                : {
                    day: $,
                    at: {},
                  },
            r = e.filter((e) => !(n.at || {})[e]);
          if (!r.length && n === t) {
            return t;
          }
          let i = {
              ...(n.at || {}),
            },
            a = Date.now();
          r.forEach((e) => {
            i[e] = a;
          });
          return {
            day: $,
            at: i,
          };
        });
      },
      [nr],
    ),
    [or, cr] = usePersistentState(`lastExport`, null),
    [lr, ur] = usePersistentState(`totalBudget`, () => u.monthlyBudget),
    [dr, fr] = usePersistentState(`allocation`, () => ({
      needs: Math.round(u.monthlyBudget * Er.needs),
      wants: Math.round(u.monthlyBudget * Er.wants),
      savings: Math.round(u.monthlyBudget * Er.savings),
    })),
    mr = (e) => {
      ur(e);
      fr((t) => {
        let n = t.needs + t.wants + t.savings;
        if (n <= e || n <= 0) {
          return t;
        }
        let r = e / n;
        return {
          needs: Math.round(t.needs * r),
          wants: Math.round(t.wants * r),
          savings: Math.round(t.savings * r),
        };
      });
    },
    hr = (e, t) => {
      fr((n) => {
        let r = n.needs + n.wants + n.savings - n[e],
          i = Math.max(0, Math.min(t, lr - r));
        return {
          ...n,
          [e]: i,
        };
      });
    },
    gr = useMemo(
      () =>
        f
          .filter((e) => e.type === `expense` && tu(e.category, x) === `needs`)
          .reduce((e, t) => e + Math.abs(t.amount), 0),
      [f, x],
    ),
    _r = useMemo(
      () =>
        f
          .filter((e) => e.type === `expense` && tu(e.category, x) === `wants`)
          .reduce((e, t) => e + Math.abs(t.amount), 0),
      [f, x],
    ),
    vr = Math.max(0, Math.min(dr.savings, lr - gr - _r)),
    yr = lr - gr - _r - vr,
    xr = useMemo(() => [...k].sort((e, t) => daysUntil(e.nextDate) - daysUntil(t.nextDate)), [k]),
    Sr = xr[0] || null,
    Cr = useMemo(() => k.reduce((e, t) => e + t.amount, 0), [k]),
    wr = (Sr && Mr[Sr.recurrence]) || 30,
    kr = Sr ? Math.max(daysUntil(Sr.nextDate), 0) : 0,
    Ar = Math.max(1, wr - kr),
    jr = (gr + _r) / Ar,
    // With no income date entered, spread what's left over the rest of this month.
    Pr = kr > 0 ? yr / kr : Sr ? yr : yr / daysLeftInMonth(),
    [Fr, Lr] = useState(null),
    Rr = Fr === null ? Pr : Fr,
    zr = Rr * 7,
    Br = jr > 0 ? yr / jr : 1 / 0,
    Vr = yr <= 0 ? `risk` : Br >= kr ? `onTrack` : Br >= kr * 0.6 ? `faster` : `risk`,
    Hr =
      Vr === `onTrack`
        ? `Your budget should comfortably last until your next student loan. You're spending about ${formatMoney(jr)}/day, under your ${formatMoney(Rr)}/day limit.`
        : `At your current spending, you'll run out of money in approximately ${Math.max(0, Math.round(Br))} days. You're spending about ${formatMoney(jr)}/day, above your ${formatMoney(Rr)}/day limit.`,
    Ur = ed({
      profile: u,
      placements: fe,
      careerProfile: F,
      skillTracker: he,
      interviewPrep: xe,
      experienceItems: Ce,
    }),
    Wr = N.filter((e) => assignmentProgress(e).status === `Submitted`).length,
    Gr = N.length > 0 ? (Wr / N.length) * 100 : 100,
    Kr = useMemo(() => {
      let e = {};
      Object.entries(se || {}).forEach(([t, n]) => {
        let r = (n || []).filter((e) => e.done).length;
        if (!r) {
          return;
        }
        let i = new Date(t),
          a = new Date(i.getTime() - ((i.getDay() + 6) % 7) * 864e5).toISOString().slice(0, 10);
        e[a] = (e[a] || 0) + r;
      });
      return Object.values(e).filter((e) => e >= 3).length;
    }, [se]),
    qr = dn(de),
    Jr = de.filter((e) => e.targetGrade != null),
    Xr =
      Jr.length > 0
        ? (Jr.filter((e) => {
            let t = qr.find((t) => t.id === e.id)?.currentAvg;
            return t != null && t >= e.targetGrade;
          }).length /
            Jr.length) *
          100
        : Gr,
    Zr = Math.round((Gr + Xr) / 2),
    Qr = Math.max(0, wr - kr),
    $r = wr > 0 ? Qr / wr : 0,
    ei = dr.needs + dr.wants,
    ti = ei > 0 ? (gr + _r) / ei : 0,
    ni = lr > 0 ? Math.max(0, Math.min(100, Math.round(100 - Math.max(0, ti - $r) * 100))) : 100,
    ri = Ge.filter((e) => e.doneToday).length,
    ii = Ge.length > 0 ? (ri / Ge.length) * 100 : 100,
    oi = Qe.length > 0 ? (Qe.filter((e) => e.hours >= 7).length / Qe.length) * 100 : 100,
    si = Ot[Ot.length - 1]?.level ?? 3,
    li = Math.max(0, 100 - (si / 5) * 100),
    di = Math.round((ii + oi + li) / 3),
    fi = Math.round((ni + Zr + Ur.readiness + di) / 4),
    pi = {
      budgetPct: ni,
      academicPct: Zr,
      careerPct: Ur.readiness,
      wellbeingPct: di,
      overallPct: fi,
    },
    mi = useMemo(() => {
      let e = today();
      e.setDate(e.getDate() - 6);
      return e;
    }, []);
  zr -
    useMemo(
      () =>
        f
          .filter((e) => e.type === `expense` && new Date(e.date) >= mi)
          .reduce((e, t) => e + Math.abs(t.amount), 0),
      [f, mi],
    );
  let hi = useRef(u.monthlyBudget);
  useEffect(() => {
    if (hi.current === u.monthlyBudget) {
      return;
    }
    let e = u.monthlyBudget / hi.current;
    ur((t) => Math.round(t * e));
    fr((t) =>
      t.needs + t.wants + t.savings <= 0
        ? t
        : {
            needs: Math.round(t.needs * e),
            wants: Math.round(t.wants * e),
            savings: Math.round(t.savings * e),
          },
    );
    hi.current = u.monthlyBudget;
  }, [u.monthlyBudget]);
  let _i = Vt === `Premium`,
    vi = useMemo(
      () => ({
        today: $,
        profile: u,
        assignments: N,
        moduleDetails: de,
        progressOf: assignmentProgress,
        nextStageFor: ku,
        bills: m,
        incomeSources: k,
        studentFinancePayments: A,
        placements: fe,
        events: nn,
        transactions: f,
        savingsGoals: g,
        totalBudget: lr,
        hourly: On.hourly,
        groceryLists: (_n || {}).lists,
        pantry: (_n || {}).pantry,
        customCountdowns: xn,
        remaining: yr,
        daysToNextIncome: kr,
        nextIncome: Sr,
        weeklyLeft:
          zr -
          f
            .filter((e) => e.type === `expense` && daysUntil(e.date) > -7)
            .reduce((e, t) => e + Math.abs(t.amount), 0),
        daysSinceReview: E,
        habits: Ge,
        sleepLog: Qe,
        sleepGoal: 7,
        workoutLog: et,
        stressToday: lt,
      }),
      [u, N, de, m, k, A, fe, nn, f, g, lr, On.hourly, _n, xn, yr, kr, Sr, zr, E, Ge, Qe, et, lt],
    ),
    z = useMemo(() => br(vi), [vi]),
    yi = useMemo(() => Wn(vi), [vi]),
    bi = useMemo(() => qn(vi), [vi]),
    xi = useMemo(
      () =>
        Xn({
          ...vi,
          ranked: bi,
        }),
      [vi, bi],
    ),
    Si = useMemo(
      () =>
        Yn({
          ...vi,
          ranked: bi,
          phase: z,
        }),
      [vi, bi, z],
    ),
    Ci = useMemo(() => Zn(vi, xi), [vi, xi]),
    wi = useMemo(() => Yr(vi), [vi]),
    Ti = useMemo(() => {
      let e = [
        ...(_i
          ? computeLifestyleProgress({
              today: $,
              profile: u,
              phase: z,
              transactions: f,
              bills: m,
              savingsGoals: g,
              totalBudget: lr,
              remaining: yr,
              dailyLimit: Rr,
              daysToNextIncome: kr,
              assignments: N,
              classification: fn(qr),
              studyWeeks: Kr,
              cvChecklist: Te,
              placements: fe,
              experienceItems: Ce,
              readiness: Ur.readiness,
              workoutLog: et,
              sleepLog: Qe,
              sleepGoal: 7,
              foodLog: Le,
              events: nn,
              journalEntries: nt,
            }).areas
          : []),
      ].sort((e, t) => e.health - t.health)[0];
      return buildNotifications({
        today: $,
        isPremium: _i,
        notifPrefs: It,
        transactions: f,
        bills: m,
        savingsGoals: g,
        remaining: yr,
        totalBudget: lr,
        dailyLimit: Rr,
        weeklyLimit: zr,
        daysToNextIncome: kr,
        nextIncome: Sr,
        incomeName: Sr?.label || Sr?.type,
        daysSinceReview: E,
        assignments: N,
        moduleDetails: de,
        progressOf: assignmentProgress,
        placements: fe,
        cvChecklist: Te,
        sleepLog: Qe,
        sleepGoal: 7,
        habits: Ge,
        stressToday: lt,
        weakestArea:
          e && e.health < 60
            ? {
                name: e.name,
                why: e.why,
                next: e.next,
              }
            : null,
        newMilestones: [],
        lastExport: or,
        recordCount: f.length + N.length + (an || []).length,
        houseMe: (yn || {}).me,
        houseOverdue: _i ? sr((yn || {}).expenses, $) : [],
        houseBalance: _i
          ? (
              ar((yn || {}).expenses || [], (yn || {}).members || []).find(
                (e) => e.person === (yn || {}).me,
              ) || {}
            ).amount
          : null,
        emergency: xi,
        emergencyOn: kn,
      });
    }, [
      _i,
      It,
      f,
      m,
      g,
      yr,
      lr,
      Rr,
      zr,
      kr,
      Sr,
      E,
      N,
      de,
      fe,
      Te,
      Qe,
      Ge,
      lt,
      or,
      an,
      u,
      qr,
      Kr,
      Ce,
      Ur,
      et,
      Le,
      nn,
      nt,
    ]);
  if (!i) {
    return (
      <AuthScreen
        profile={u}
        onContinue={() => {
          a(true);
          r(`Welcome back, ${u.name.split(` `)[0]}`, {
            tone: `success`,
          });
        }}
        onStartOver={() => {
          clearAllData();
          window.location.reload();
        }}
      />
    );
  }
  let Ei = (e) => {
      s(e);
      l(false);
      if (e !== `academics`) {
        tn(null);
      }
    },
    Di = (e) => {
      Wt(e);
      Ei(`budget`);
    },
    Oi = (e, t) => {
      qt(e);
      tn(t ?? null);
      s(`academics`);
      l(false);
    },
    ki = (e) => {
      Xt(e);
      Ei(`career`);
    },
    Ai = (e) => {
      Qt(e);
      Ei(`health`);
    },
    ji = (e) => {
      Qn(e);
      Ei(`settings`);
    },
    Mi = (e) => {
      er(e);
      Ei(`mentorchat`);
    },
    Ni = () => {
      a(false);
      s(`home`);
      l(false);
    },
    Fi = () => {
      let e = [];
      for (let t = 0; t < localStorage.length; t++) {
        let n = localStorage.key(t);
        if (n && n.startsWith(`unovia:`)) {
          e.push(n);
        }
      }
      e.forEach((e) => localStorage.removeItem(e));
      window.location.reload();
    },
    B = [
      `assistant`,
      `lifescore`,
      `insights`,
      `mentors`,
      `mentorchat`,
      `toolkit`,
      `grocery`,
      `actionhub`,
      `planner`,
      `countdowns`,
      `house`,
      `emergency`,
      `phase`,
      `income`,
      `growth`,
    ],
    Ii = Ti.shown.filter((e) => !rr[e.id]).length,
    Li = (e) => {
      if (e.tab === `budget`) {
        Di(e.section || `Overview`);
      } else {
        if (e.tab === `academics`) {
          Oi(e.section || `Overview`, e.focusId);
        } else {
          if (e.tab === `career`) {
            ki(e.section || `Overview`);
          } else {
            if (e.tab === `health`) {
              Ai(e.section || `Overview`);
            } else {
              if (e.tab === `settings`) {
                ji(null);
              } else {
                Ei(e.tab);
              }
            }
          }
        }
      }
    };
  return (
    <PlanContext.Provider value={Vt}>
      <div
        className="flex flex-col overflow-hidden"
        style={{
          height: `100dvh`,
        }}
      >
        <header
          className="flex items-center justify-between px-4 sm:px-6 py-4 border-b flex-shrink-0"
          style={{
            borderColor: `var(--border)`,
          }}
        >
          <button
            className="ss-focus ss-icon-btn rounded-full p-1.5"
            aria-label="Menu"
            onClick={() => l(true)}
            style={{
              color: `var(--ink)`,
            }}
          >
            <MenuIcon size={22} />
          </button>
          <span
            className="ss-display font-bold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {!_i && B.includes(o)
              ? ac.label
              : o === `mentorchat`
                ? lc[$n].label
                : sc[o] || `Student Survival`}
          </span>
          <div className="flex items-center gap-3">
            <button
              className="ss-focus ss-icon-btn p-2 rounded-full relative"
              style={{
                color: o === `notifications` ? `var(--cobalt)` : `var(--ink-soft)`,
              }}
              onClick={() => Ei(`notifications`)}
              aria-label={Ii > 0 ? `Notification Centre, ${Ii} unread` : `Notification Centre`}
              title="Notification Centre"
            >
              <BellIcon size={18} />
              {Ii > 0 && (
                <span
                  className="absolute ss-mono ss-pop"
                  aria-hidden="true"
                  style={{
                    top: -1,
                    right: -1,
                    minWidth: 18,
                    height: 18,
                    padding: `0 5px`,
                    borderRadius: 999,
                    background: Ti.counts.critical > 0 ? `var(--coral)` : `var(--cobalt)`,
                    color: `#fff`,
                    fontSize: 12,
                    fontWeight: 700,
                    lineHeight: `18px`,
                    textAlign: `center`,
                    letterSpacing: `-0.02em`,
                    border: `2px solid var(--surface)`,
                    boxSizing: `content-box`,
                  }}
                >
                  {Ii}
                </span>
              )}
            </button>
          </div>
        </header>
        <main className="flex-1 min-h-0 w-full max-w-3xl mx-auto p-4 sm:p-6 overflow-y-auto ss-scroll">
          {isExampleData() && <ExampleDataBanner onStartOwn={Fi} />}
          <div key={o === `mentorchat` ? `mentorchat-${$n}` : o}>
            {(() => {
              if (!_i && B.includes(o)) {
                return (
                  <PremiumScreen subscriptionPlan={Vt} setSubscriptionPlan={Ht} billing={billing} />
                );
              }
              switch (o) {
                case `home`:
                  return _i && kn ? (
                    <div className="ss-fade-in space-y-5">
                      <Card
                        style={{
                          background: `var(--coral-soft)`,
                          borderColor: `transparent`,
                        }}
                      >
                        <div className="flex items-start gap-2.5 mb-3">
                          <TriangleAlertIcon
                            size={17}
                            className="flex-shrink-0 mt-0.5"
                            style={{
                              color: `var(--coral)`,
                            }}
                          />
                          <div>
                            <div
                              className="ss-display text-sm font-semibold"
                              style={{
                                color: `var(--ink)`,
                              }}
                            >
                              Emergency Mode is on
                            </div>
                            <p
                              className="text-sm leading-relaxed mt-0.5"
                              style={{
                                color: `var(--ink)`,
                              }}
                            >
                              Home is down to what has to happen. Everything else is still there,
                              just not in your way.
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            className="ss-btn-primary text-sm ss-focus"
                            style={{
                              background: `var(--coral)`,
                            }}
                            onClick={() => Ei(`emergency`)}
                          >
                            See the plan
                          </button>
                          <button
                            className="ss-btn-ghost text-sm ss-focus"
                            onClick={() => {
                              An(false);
                              r(`Emergency Mode off — Home is back to normal`);
                            }}
                          >
                            Turn it off
                          </button>
                        </div>
                      </Card>
                      <TodayScreen
                        actions={Si}
                        countdownList={yi}
                        ranked={bi}
                        emergency={{
                          ...xi,
                          recommend: false,
                        }}
                        onOpen={Li}
                        onEmergency={() => Ei(`emergency`)}
                        profile={u}
                        done={jn}
                        setDone={Mn}
                      />
                    </div>
                  ) : (
                    <HomeScreen
                      profile={u}
                      transactions={f}
                      bills={m}
                      foodLog={Le}
                      placements={fe}
                      habits={Ge}
                      todayMood={Je}
                      assignments={N}
                      moduleDetails={de}
                      studySessionsThisWeek={ae}
                      sleepLog={Qe}
                      stressHistory={Ot}
                      mealsHistory={Tt}
                      careerProfile={F}
                      skillTracker={he}
                      interviewPrep={xe}
                      experienceItems={Ce}
                      savingsGoals={g}
                      totalBudget={lr}
                      allocation={dr}
                      needsSpent={gr}
                      wantsSpent={_r}
                      savingsProgress={vr}
                      remaining={yr}
                      dailyLimit={Rr}
                      weeklyLimit={zr}
                      daysToNextIncome={kr}
                      statusKey={Vr}
                      incomeCycleDays={wr}
                      nextIncome={Sr}
                      notifPrefs={It}
                      goTo={Ei}
                      goToBudget={Di}
                      goToAcademics={Oi}
                      goToCareer={ki}
                      goToWellbeing={Ai}
                      careerReadiness={Ur}
                      progress={pi}
                      events={nn}
                    />
                  );
                case `budget`:
                  return (
                    <FinanceScreen
                      transactions={f}
                      setTransactions={p}
                      profile={u}
                      section={Ut}
                      setSection={Wt}
                      allocation={dr}
                      setAllocation={fr}
                      setAllocationCategory={hr}
                      totalBudget={lr}
                      setTotalBudget={mr}
                      needsSpent={gr}
                      wantsSpent={_r}
                      savingsProgress={vr}
                      remaining={yr}
                      customDailyLimit={Fr}
                      setCustomDailyLimit={Lr}
                      incomeCycleDays={wr}
                      daysToNextIncome={kr}
                      avgDailySpend={jr}
                      dailyLimit={Rr}
                      weeklyLimit={zr}
                      statusKey={Vr}
                      forecastText={Hr}
                      bills={m}
                      setBills={h}
                      incomeSources={k}
                      setIncomeSources={te}
                      sortedIncome={xr}
                      nextIncome={Sr}
                      totalExpectedIncome={Cr}
                      savingsGoals={g}
                      setSavingsGoals={v}
                      customWantsCategories={y}
                      setCustomWantsCategories={b}
                      customNeedsCategories={x}
                      setCustomNeedsCategories={S}
                      hiddenWantsCategories={C}
                      setHiddenWantsCategories={w}
                      hiddenNeedsCategories={T}
                      setHiddenNeedsCategories={ee}
                      daysSinceReview={E}
                      markReviewed={O}
                      studentFinancePayments={A}
                      setStudentFinancePayments={j}
                      notifPrefs={It}
                    />
                  );
                case `academics`:
                  return (
                    <AcademicsScreen
                      timetable={re}
                      setTimetable={M}
                      assignments={N}
                      setAssignments={ie}
                      moduleDetails={de}
                      setModuleDetails={P}
                      profile={u}
                      studySessionsThisWeek={ae}
                      setStudySessionsThisWeek={oe}
                      customStudyTasks={se}
                      setCustomStudyTasks={ce}
                      onStudyLogged={Ct}
                      section={Kt}
                      setSection={qt}
                      focusAssignmentId={$t}
                    />
                  );
                case `career`:
                  return (
                    <CareerScreen
                      profile={u}
                      placements={fe}
                      setPlacements={pe}
                      careerProfile={F}
                      setCareerProfile={me}
                      skillTracker={he}
                      setSkillTracker={ge}
                      roadmapChecks={_e}
                      setRoadmapChecks={ve}
                      customRoadmapItems={De}
                      setCustomRoadmapItems={Oe}
                      roadmapItemEdits={ke}
                      setRoadmapItemEdits={Ae}
                      roadmapRemovedItems={je}
                      setRoadmapRemovedItems={Me}
                      interviewPrep={xe}
                      setInterviewPrep={Se}
                      experienceItems={Ce}
                      setExperienceItems={we}
                      cvChecklist={Te}
                      setCvChecklist={Ee}
                      section={Yt}
                      setSection={Xt}
                    />
                  );
                case `health`:
                  return (
                    <HealthScreen
                      habits={Ge}
                      setHabits={Ue}
                      moodHistory={Ke}
                      todayMood={Je}
                      setTodayMood={Ye}
                      profile={u}
                      sleepLog={Qe}
                      setSleepLog={Ze}
                      journalEntries={nt}
                      setJournalEntries={rt}
                      waterToday={it}
                      setWaterToday={at}
                      mealsToday={ot}
                      setMealsToday={st}
                      stressToday={lt}
                      setStressToday={ut}
                      socialToday={dt}
                      setSocialToday={ft}
                      waterHistory={wt}
                      mealsHistory={Tt}
                      setMealsHistory={Dt}
                      stressHistory={Ot}
                      setStressHistory={kt}
                      socialHistory={At}
                      studyHoursHistory={Mt}
                      breaksHistory={Nt}
                      workoutLog={et}
                      setWorkoutLog={tt}
                      healthStats={Fe}
                      setHealthStats={Ie}
                      foodLog={Le}
                      setFoodLog={Re}
                      transactions={f}
                      onCheckIn={St}
                      section={Zt}
                      setSection={Qt}
                    />
                  );
                case `assistant`:
                  return (
                    <AssistantScreen
                      today={$}
                      profile={u}
                      timetable={re}
                      assignments={N}
                      events={nn}
                      notes={an}
                      transactions={f}
                      bills={m}
                      savingsGoals={g}
                      dailyLimit={Rr}
                      remaining={yr}
                      nextIncome={Sr}
                      daysToNextIncome={kr}
                      habits={Ge}
                      workoutLog={et}
                      foodLog={Le}
                      healthStats={Fe}
                      customStudyTasks={se}
                    />
                  );
                case `lifescore`:
                  return (
                    <LifestyleProgressScreen
                      goTo={Ei}
                      today={$}
                      profile={u}
                      phase={z}
                      transactions={f}
                      bills={m}
                      savingsGoals={g}
                      totalBudget={lr}
                      remaining={yr}
                      dailyLimit={Rr}
                      daysToNextIncome={kr}
                      assignments={N}
                      classification={fn(qr)}
                      studyWeeks={Kr}
                      cvChecklist={Te}
                      placements={fe}
                      experienceItems={Ce}
                      readiness={Ur.readiness}
                      workoutLog={et}
                      sleepLog={Qe}
                      sleepGoal={7}
                      foodLog={Le}
                      events={nn}
                      journalEntries={nt}
                    />
                  );
                case `insights`:
                  return (
                    <MilestonesScreen
                      transactions={f}
                      bills={m}
                      savingsGoals={g}
                      allocation={dr}
                      totalBudget={lr}
                      nextIncome={Sr}
                      daysToNextIncome={kr}
                      dailyLimit={Rr}
                      assignments={N}
                      moduleDetails={de}
                      studySessionsThisWeek={ae}
                      progressOf={assignmentProgress}
                      placements={fe}
                      careerProfile={F}
                      skillTracker={he}
                      cvChecklist={Te}
                      experienceItems={Ce}
                      readiness={Ur.readiness}
                      foodLog={Le}
                      healthStats={Fe}
                      workoutLog={et}
                      habits={Ge}
                      journalEntries={nt}
                      onViewed={() => Un(true)}
                      today={$}
                      profile={u}
                      incomeSources={k}
                      customStudyTasks={se}
                      roadmapChecks={_e}
                      interviewPrepPct={Ur.interviewPrepPct}
                      weeklyLimit={zr}
                      wantsCategories={[...Tr, ...y]}
                      moduleAverages={qr}
                      classification={fn(qr)}
                      habitScore={Pd(Ge.filter((e) => !e.paused))}
                      sleepLog={Qe}
                      sleepGoal={7}
                      resourceProgress={Nn}
                      notes={an}
                      noteFolders={cn}
                      events={nn}
                      toolkit={Fn}
                      savedAdvice={Rn}
                      studentFinancePayments={A}
                      lastExport={or}
                      milestoneDates={Bn}
                      setMilestoneDates={Vn}
                    />
                  );
                case `events`:
                  return (
                    <div className="ss-fade-in">
                      <EventsScreen events={nn} setEvents={rn} />
                    </div>
                  );
                case `toolkit`:
                  return (
                    <CalculatorsScreen
                      toolkit={Fn}
                      setToolkit={In}
                      today={$}
                      totalBudget={lr}
                      remaining={yr}
                      daysToNextIncome={kr}
                      nextIncome={Sr}
                      allocation={dr}
                      savingsGoals={g}
                      bills={m}
                      totalExpectedIncome={Cr}
                      upcomingBillTotal={m.reduce(
                        (e, t) =>
                          t.dueDate && daysUntil(t.dueDate) >= 0 && daysUntil(t.dueDate) <= kr
                            ? e + (t.amount || 0)
                            : e,
                        0,
                      )}
                      healthStats={Fe}
                      sleepGoal={7}
                      sleepAvg7={(() => {
                        let e = Qe.filter((e) => nu(e.date) >= 0 && nu(e.date) < 7);
                        return e.length ? e.reduce((e, t) => e + t.hours, 0) / e.length : null;
                      })()}
                      weeklySessions={et.filter((e) => nu(e.date) >= 0 && nu(e.date) < 7).length}
                      moduleAverages={qr}
                      currentAvg={fn(qr).weightedAvg}
                      firstScores={de
                        .flatMap((e) =>
                          (e.assessments || []).filter((e) => e.score != null).map((e) => e.score),
                        )
                        .slice(0, 3)}
                      contactHours={re.length * 2}
                      daysToNextDeadline={(() => {
                        let e = N.filter((e) => !e.stages?.Submission && daysUntil(e.dueDate) >= 0);
                        return e.length ? Math.min(...e.map((e) => daysUntil(e.dueDate))) : null;
                      })()}
                      setAllocationAll={(e) => {
                        hr(`needs`, e.needs);
                        hr(`wants`, e.wants);
                        hr(`savings`, e.savings);
                      }}
                      addSavingsGoal={(e) =>
                        v((t) => [
                          ...t,
                          {
                            id: Date.now(),
                            ...e,
                          },
                        ])
                      }
                      setHealthGoal={(e, t) =>
                        Ie((n) => ({
                          ...n,
                          [e]: t,
                        }))
                      }
                      setHealthGoals={(e) =>
                        Ie((t) => ({
                          ...t,
                          ...e,
                        }))
                      }
                    />
                  );
                case `resources`:
                  return (
                    <ResourcesScreen
                      progress={Nn}
                      setProgress={Pn}
                      today={$}
                      profile={u}
                      transactions={f}
                      savingsGoals={g}
                      totalBudget={lr}
                      remaining={yr}
                      daysToNextIncome={kr}
                      nextIncome={Sr}
                      assignments={N}
                      studyWeeks={Kr}
                      events={nn}
                      cvChecklist={Te}
                      placements={fe}
                      experienceItems={Ce}
                      readiness={Ur.readiness}
                      sleepLog={Qe}
                      sleepGoal={7}
                      workoutLog={et}
                      foodLog={Le}
                      healthStats={Fe}
                      habits={Ge}
                    />
                  );
                case `notes`:
                  return (
                    <NotesScreen
                      notes={an}
                      setNotes={on}
                      folders={cn}
                      setFolders={un}
                      removedCategories={pn}
                      setRemovedCategories={mn}
                      bin={hn}
                      setBin={gn}
                      goTo={Ei}
                      setEvents={rn}
                      setPlacements={pe}
                      setCustomStudyTasks={ce}
                    />
                  );
                case `mentors`:
                  return (
                    <div className="ss-fade-in">
                      <MentorsScreen goToMentor={Mi} savedAdvice={Rn} setSavedAdvice={zn} />
                    </div>
                  );
                case `mentorchat`:
                  return (
                    <div className="ss-fade-in">
                      <MentorChat
                        mentorKey={$n}
                        goTo={Ei}
                        goToMentor={Mi}
                        savedAdvice={Rn}
                        setSavedAdvice={zn}
                        mentorApp={{
                          today: $,
                          profile: u,
                          transactions: f,
                          bills: m,
                          savingsGoals: g,
                          allocation: dr,
                          totalBudget: lr,
                          remaining: yr,
                          daysToNextIncome: kr,
                          nextIncome: Sr,
                          assignments: N,
                          moduleAverages: qr,
                          classification: fn(qr),
                          studyWeeks: Kr,
                          cvChecklist: Te,
                          placements: fe,
                          experienceItems: Ce,
                          readiness: Ur.readiness,
                          interviewPrepPct: Ur.interviewPrepPct,
                          sleepLog: Qe,
                          sleepGoal: 7,
                          workoutLog: et,
                          foodLog: Le,
                          healthStats: Fe,
                          habits: Ge,
                        }}
                      />
                    </div>
                  );
                case `actionhub`:
                  return (
                    <TodayScreen
                      actions={Si}
                      countdownList={yi}
                      ranked={bi}
                      emergency={xi}
                      onOpen={Li}
                      onEmergency={() => Ei(`emergency`)}
                      profile={u}
                      done={jn}
                      setDone={Mn}
                      phase={z}
                      onPhase={() => Ei(`phase`)}
                    />
                  );
                case `phase`:
                  return (
                    <YourYearScreen
                      phase={z}
                      plan={wi}
                      goTo={Ei}
                      onOpen={Li}
                      growth={{
                        challengeCount: ai(z, Dn).length,
                        skillCount: ui(z, On.skillsDone).inPhase.length,
                      }}
                    />
                  );
                case `income`:
                  return (
                    <IncomePlannerScreen
                      plan={wi}
                      hourly={On.hourly || 12.21}
                      setHourly={(e) =>
                        En((t) => ({
                          ...gi,
                          ...(t || {}),
                          hourly: e,
                        }))
                      }
                      phase={z}
                      goToBudget={Di}
                      goTo={Ei}
                    />
                  );
                case `growth`:
                  return (
                    <GrowthHubScreen
                      phase={z}
                      ctx={vi}
                      challengeState={Dn}
                      setChallengeState={(e) =>
                        wn((t) =>
                          e({
                            ...ci,
                            ...(t || {}),
                          }),
                        )
                      }
                      skillsDone={On.skillsDone}
                      setSkillsDone={(e) =>
                        En((t) => {
                          let n = {
                            ...gi,
                            ...(t || {}),
                          };
                          return {
                            ...n,
                            skillsDone: e(n.skillsDone),
                          };
                        })
                      }
                      routineSlots={On.routineSlots}
                      setRoutineSlots={(e) =>
                        En((t) => {
                          let n = {
                            ...gi,
                            ...(t || {}),
                          };
                          return {
                            ...n,
                            routineSlots: e(n.routineSlots),
                          };
                        })
                      }
                      routineTemplate={On.routineTemplate}
                      setRoutineTemplate={(e) =>
                        En((t) => ({
                          ...gi,
                          ...(t || {}),
                          routineTemplate: e,
                        }))
                      }
                      goTo={(e, t) =>
                        Li({
                          tab: e,
                          section: t,
                        })
                      }
                    />
                  );
                case `planner`:
                  return <StudyPlannerScreen ranked={bi} onOpen={Li} />;
                case `countdowns`:
                  return <CountdownsScreen items={yi} custom={xn} setCustom={Sn} onOpen={Li} />;
                case `house`:
                  return (
                    <HouseHubScreen
                      state={{
                        ...pr,
                        ...(yn || {}),
                      }}
                      setState={bn}
                      onOpen={Li}
                    />
                  );
                case `emergency`:
                  return (
                    <EmergencyModeScreen
                      signal={xi}
                      plan={Ci}
                      ctx={vi}
                      active={kn}
                      setActive={An}
                      onOpen={Li}
                    />
                  );
                case `grocery`:
                  return (
                    <GroceryKitScreen
                      state={{
                        ...Pi,
                        ...(_n || {}),
                      }}
                      setState={vn}
                      transactions={f}
                      goToBudget={Di}
                    />
                  );
                case `notifications`:
                  return (
                    <NotificationCentre
                      notifications={Ti.shown}
                      counts={Ti.counts}
                      seen={rr}
                      onSeen={ir}
                      onOpen={Li}
                    />
                  );
                case `settings`:
                  return (
                    <SettingsScreen
                      profile={u}
                      setProfile={d}
                      notifPrefs={It}
                      setNotifPrefs={Ft}
                      preferences={Bt}
                      setPreferences={Rt}
                      appearance={appearance}
                      setAppearance={setAppearance}
                      focusGroup={Jn}
                      onClearFocus={() => Qn(null)}
                      subscriptionPlan={Vt}
                      setSubscriptionPlan={Ht}
                      onSignOut={Ni}
                      onDeleteAccount={Fi}
                      onExported={() => cr(Date.now())}
                      goTo={Ei}
                    />
                  );
                case `subscription`:
                  if (!PAID_PLANS) return null;
                  return (
                    <PremiumScreen
                      subscriptionPlan={Vt}
                      setSubscriptionPlan={Ht}
                      billing={billing}
                    />
                  );
                default:
                  return null;
              }
            })()}
          </div>
        </main>
        <nav
          className="flex-shrink-0 flex items-stretch py-2 px-1 border-t"
          style={{
            background: `var(--surface)`,
            borderColor: `var(--border)`,
          }}
        >
          {nc.map((e) => (
            <button
              key={e.key}
              onClick={() => Ei(e.key)}
              className="flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl ss-focus"
              style={{
                color: o === e.key ? `var(--cobalt)` : `var(--ink-faint)`,
              }}
            >
              <e.icon size={19} />
              <span
                style={{
                  fontSize: 9,
                  fontWeight: 600,
                  textAlign: `center`,
                  lineHeight: 1.1,
                  whiteSpace: `nowrap`,
                }}
              >
                {e.navLabel}
              </span>
            </button>
          ))}
        </nav>
        {c && (
          <div
            className="fixed inset-0 z-50 flex justify-start"
            style={{
              background: `rgba(10,14,26,0.5)`,
            }}
            onClick={() => l(false)}
          >
            <div
              className="w-72 max-w-[80%] p-5 ss-fade-in overflow-y-auto ss-scroll"
              style={{
                background: `var(--surface)`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className="ss-display font-bold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  Menu
                </span>
                <button
                  onClick={() => l(false)}
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                  className="ss-icon-btn rounded-full p-1"
                >
                  <XIcon size={20} />
                </button>
              </div>
              <div
                className="rounded-xl p-3 mb-3 cursor-pointer"
                style={{
                  background: `var(--cobalt-soft)`,
                }}
                onClick={() => ji(`Account`)}
              >
                <div
                  className="text-sm font-semibold truncate"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {u.name}
                </div>
                <div
                  className="text-xs truncate mb-2"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {u.course}
                  {` · `}
                  {u.year}
                </div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span
                    style={{
                      color: `var(--cobalt)`,
                    }}
                  >
                    Overall Progress
                  </span>
                  <span
                    className="ss-mono font-semibold"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {pi.overallPct}%
                  </span>
                </div>
                <div
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{
                    background: `var(--ring-track)`,
                  }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pi.overallPct}%`,
                      background: `var(--cobalt)`,
                    }}
                  />
                </div>
              </div>
              <nav className="flex flex-col gap-1">
                {rc.map((e) => (
                  <div
                    key={e.key}
                    className={`ss-nav-link ${o === e.key ? `active` : ``}`}
                    onClick={() => Ei(e.key)}
                  >
                    <e.icon size={17} />
                    {e.label}
                  </div>
                ))}
                {_i &&
                  ic.map((e) => (
                    <div
                      key={e.key}
                      className={`ss-nav-link ${o === e.key || (e.key === `mentors` && o === `mentorchat`) ? `active` : ``}`}
                      onClick={() => Ei(e.key)}
                    >
                      <e.icon size={17} />
                      {e.label}
                    </div>
                  ))}
                {PAID_PLANS && (
                  <div
                    className={`ss-nav-link ${o === ac.key ? `active` : ``}`}
                    onClick={() => Ei(ac.key)}
                  >
                    <ac.icon size={17} />
                    {ac.label}
                  </div>
                )}
                <div
                  className={`ss-nav-link ${o === `settings` ? `active` : ``}`}
                  onClick={() => Ei(`settings`)}
                >
                  <SettingsIcon size={17} />
                  {` Settings`}
                </div>
                <div
                  className="ss-nav-link"
                  style={{
                    color: `var(--coral)`,
                  }}
                  onClick={Ni}
                >
                  <LogOutIcon size={17} />
                  {` Sign out`}
                </div>
              </nav>
            </div>
          </div>
        )}
      </div>
    </PlanContext.Provider>
  );
}
