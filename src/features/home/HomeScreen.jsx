import { useMemo } from "react";
import {
  BookOpenIcon,
  BriefcaseIcon,
  CheckIcon,
  ChevronRightIcon,
  HeartIcon,
  PartyPopperIcon,
  WalletIcon,
} from "lucide-react";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { Ou } from "../academics/academicsLogic.js";
import { Q, au, iu, yu } from "../finance/financeLogic.js";
import { $ } from "../health/ExercisePlan.jsx";
import { pd } from "../health/NutritionPanel.jsx";
import { assignmentProgress, daysUntil } from "../../lib/dates.js";
import { formatMoney } from "../../lib/format.js";
import { termWeek, today, todayForDisplay } from "../../lib/dataMode.js";
function getGreeting() {
  let e = new Date().getHours();
  return e < 12 ? `Good Morning` : e < 17 ? `Good Afternoon` : `Good Evening`;
}
function DashboardRing({ pct, color, label, valueText, size = 64 }) {
  let a = size - 18,
    o = Math.max(0, Math.min(100, pct)),
    s = String(valueText).replace(/^(-?)£(\d{5,})(\.\d+)?$/, (e, t, n) => {
      let r = Number(n);
      return r >= 1e6 ? `${t}£${(r / 1e6).toFixed(1)}m` : `${t}£${(r / 1e3).toFixed(1)}k`;
    }),
    c = s.length,
    l = c <= 5 ? 11 : c <= 7 ? 9.5 : c <= 9 ? 8 : 7;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: `50%`,
        background: `conic-gradient(${color} ${o}%, var(--ring-track) ${o}% 100%)`,
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        flexShrink: 0,
        transition: `background .4s ease`,
      }}
    >
      <div
        style={{
          width: a,
          height: a,
          borderRadius: `50%`,
          background: `var(--surface)`,
          display: `flex`,
          flexDirection: `column`,
          alignItems: `center`,
          justifyContent: `center`,
          overflow: `hidden`,
          padding: `0 2px`,
        }}
      >
        <div
          style={{
            fontSize: 8,
            fontWeight: 700,
            color: `var(--ink-faint)`,
            textTransform: `uppercase`,
            letterSpacing: `0.03em`,
          }}
        >
          {label}
        </div>
        <div
          className="ss-mono"
          style={{
            fontSize: l,
            lineHeight: 1.15,
            fontWeight: 800,
            color: color,
            maxWidth: a - 4,
            whiteSpace: `nowrap`,
            overflow: `hidden`,
            textOverflow: `ellipsis`,
          }}
        >
          {s}
        </div>
      </div>
    </div>
  );
}
export function AreaTile({ icon: E4, accent = `cobalt`, title, onClick, children, delay = 0 }) {
  let o = typeof onClick == `function`,
    s = o
      ? {
          onClick: onClick,
          role: `button`,
        }
      : {};
  return (
    <Card
      hover={o}
      className={`flex flex-col gap-3 ss-fade-in ${o ? `cursor-pointer` : ``}`}
      style={{
        animationDelay: `${delay}ms`,
      }}
    >
      <div className="flex items-center justify-between" {...s}>
        <div className="flex items-center gap-2.5">
          <div
            className="rounded-full p-2 flex-shrink-0"
            style={{
              background: `var(--${accent}-soft)`,
            }}
          >
            <E4
              size={16}
              style={{
                color: `var(--${accent})`,
              }}
            />
          </div>
          <span
            className="text-sm font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {title}
          </span>
        </div>
        {o && (
          <ChevronRightIcon
            size={16}
            style={{
              color: `var(--ink-faint)`,
            }}
          />
        )}
      </div>
      <div {...s}>{children}</div>
    </Card>
  );
}
function il() {
  return todayForDisplay().toLocaleDateString(`en-GB`, {
    weekday: `long`,
    day: `numeric`,
    month: `long`,
  });
}
function getFocusLine({ assignments, placements, daysToNextIncome, incomeCycleDays }) {
  let i = assignments.some(
      (e) => assignmentProgress(e).status !== `Submitted` && daysUntil(e.dueDate) <= 7,
    ),
    a = placements.some((e) => e.interviewDate && !e.interviewCompleted),
    o = incomeCycleDays > 0 && incomeCycleDays - daysToNextIncome <= 3;
  return i
    ? {
        key: `exam`,
        label: `Deadlines are close — study time and coursework come first right now.`,
      }
    : a
      ? {
          key: `placement`,
          label: `You've got an interview coming up — placement prep is front and centre.`,
        }
      : o
        ? {
            key: `income`,
            label: `Money just landed — a good moment to plan the term's budget.`,
          }
        : {
            key: `quiet`,
            label: `A quieter period — a good time to review and get ahead.`,
          };
}
function getTodayPriorities({
  assignments: e,
  weeklyLeft,
  dailyLimit,
  placements: r,
  bills,
  habits,
  studySessionsThisWeek,
  savingsGoals,
  notif,
  goToAcademics,
  goToBudget,
  goToCareer,
  goToWellbeing,
}) {
  let p = [],
    m = (e) => !notif || notif[e] !== false;
  if (
    (m(`assignmentDeadlines`) &&
      e
        .filter((e) => assignmentProgress(e).status !== `Submitted`)
        .forEach((e) => {
          let t = daysUntil(e.dueDate);
          if (t >= 0 && t <= 3) {
            p.push({
              id: `a${e.id}`,
              text: `"${e.title}" due ${t === 0 ? `today` : t === 1 ? `tomorrow` : `in ${t} days`}`,
              severity: 10 - t,
              onClick: () => goToAcademics(`Assignments`, e.id),
            });
          }
        }),
    m(`budgetReminders`) &&
      (weeklyLeft < 0
        ? p.push({
            id: `budget`,
            text: `You're £${Math.abs(weeklyLeft).toFixed(2)} over your weekly budget`,
            severity: 9,
            onClick: () => goToBudget(`Budget`),
          })
        : weeklyLeft <= dailyLimit &&
          p.push({
            id: `budget`,
            text: `Weekly budget nearly used — £${weeklyLeft.toFixed(2)} left`,
            severity: 6,
            onClick: () => goToBudget(`Budget`),
          })),
    m(`billReminders`) &&
      bills.forEach((e) => {
        let t = daysUntil(e.dueDate);
        if (t < 0 || t > 5) {
          return;
        }
        let n = e.name.toLowerCase().includes(`rent`);
        p.push({
          id: `b${e.id}`,
          text: `${e.name} due in ${t} day${t === 1 ? `` : `s`}`,
          severity: n ? 8 : 5,
          onClick: () => goToBudget(`Needs`),
        });
      }),
    m(`jobApplicationReminders`) &&
      r
        .filter((e) => e.interviewDate && !e.interviewCompleted)
        .forEach((e) => {
          let t = daysUntil(e.interviewDate);
          if (t >= 0 && t <= 7) {
            p.push({
              id: `p${e.id}`,
              text: `${e.company} interview in ${t} day${t === 1 ? `` : `s`}`,
              severity: 7,
              onClick: () => goToCareer(`Interviews`),
            });
          }
        }),
    m(`habitReminders`))
  ) {
    let e = (habits || []).filter(
      (e) => !e.paused && e.type !== `bad` && !(e.history || []).includes($),
    );
    if (e.length) {
      let t = Math.max(0, ...e.map((e) => e.streak || 0));
      p.push({
        id: `habits`,
        text:
          e.length === 1
            ? `${e[0].name} not done yet${t >= 3 ? ` — ${t}-day streak riding on it` : ``}`
            : `${e.length} habits still to do${t >= 3 ? ` — ${t}-day streak riding on them` : ``}`,
        severity: t >= 3 ? 6 : 4,
        onClick: () => goToWellbeing(`Habits`),
      });
    }
  }
  let h = savingsGoals.find(
    (e) => e.target > 0 && e.current < e.target && e.current / e.target >= 0.9,
  );
  if (h) {
    p.push({
      id: `goal`,
      text: `Almost at your "${h.name}" savings goal`,
      severity: 3,
      onClick: () => goToBudget(`Savings`),
    });
  }
  if (studySessionsThisWeek === 0) {
    p.push({
      id: `study`,
      text: `Complete today's study session`,
      severity: 2,
      onClick: () => goToAcademics(`Study Planner`),
    });
  }
  return p.sort((e, t) => t.severity - e.severity).slice(0, 5);
}
export function HomeScreen({
  profile,
  transactions,
  bills: n,
  foodLog,
  placements: i,
  habits: a,
  todayMood,
  assignments: s,
  moduleDetails,
  studySessionsThisWeek: l,
  sleepLog,
  stressHistory,
  mealsHistory,
  careerProfile,
  skillTracker,
  interviewPrep,
  experienceItems,
  savingsGoals: v,
  totalBudget,
  allocation,
  needsSpent,
  wantsSpent: S,
  savingsProgress: C,
  remaining,
  dailyLimit: T,
  weeklyLimit,
  daysToNextIncome: E,
  statusKey: D,
  incomeCycleDays: O,
  nextIncome,
  notifPrefs,
  goTo: A,
  goToBudget: ne,
  goToAcademics: j,
  goToCareer: M,
  goToWellbeing: N,
  careerReadiness,
  progress,
  events,
}) {
  let ce = profile.name.split(` `)[0],
    le = useMemo(() => {
      let e = today();
      e.setDate(e.getDate() - 6);
      return e;
    }, []),
    ue =
      weeklyLimit -
      useMemo(
        () =>
          transactions
            .filter((e) => e.type === `expense` && new Date(e.date) >= le)
            .reduce((e, t) => e + Math.abs(t.amount), 0),
        [transactions, le],
      ),
    de = n.find((e) => e.name.toLowerCase().includes(`rent`));
  if (de) {
    daysUntil(de.dueDate);
  }
  let fe = a.filter((e) => !e.paused && (e.type || `good`) === `good` && e.doneToday).length,
    pe = pd((foodLog || []).filter((e) => e.date === $)).calories;
  s.filter((e) => assignmentProgress(e).status === `Submitted`).length;
  let me = Ou(s),
    he = useMemo(
      () =>
        getFocusLine({
          assignments: s,
          placements: i,
          daysToNextIncome: E,
          incomeCycleDays: O,
        }),
      [s, i, E, O],
    ),
    ge = useMemo(
      () =>
        getTodayPriorities({
          assignments: s,
          weeklyLeft: ue,
          dailyLimit: T,
          placements: i,
          bills: n,
          habits: a,
          studySessionsThisWeek: l,
          savingsGoals: v,
          notif: notifPrefs,
          goToAcademics: j,
          goToBudget: ne,
          goToCareer: M,
          goToWellbeing: N,
        }),
      [s, ue, T, i, n, a, l, v, notifPrefs],
    ),
    _e = useMemo(() => {
      let e = [];
      if (notifPrefs.assignmentDeadlines) {
        s.filter((e) => assignmentProgress(e).status !== `Submitted`).forEach((t) => {
          let n = daysUntil(t.dueDate);
          if (n >= 0 && n <= 14) {
            e.push({
              id: `a${t.id}`,
              label: t.title,
              days: n,
              color: `var(--cobalt)`,
              onClick: () => j(`Assignments`, t.id),
            });
          }
        });
      }
      if (notifPrefs.examReminders) {
        (moduleDetails || []).forEach((t) =>
          (t.assessments || []).forEach((n) => {
            if (!n.dueDate || n.score !== null) {
              return;
            }
            let r = daysUntil(n.dueDate);
            if (r >= 0 && r <= 14) {
              e.push({
                id: `x${t.id}-${n.id}`,
                label: `${n.name} · ${t.name}`,
                days: r,
                color: `var(--skyblue)`,
                onClick: () => j(`Assessments`),
              });
            }
          }),
        );
      }
      if (notifPrefs.jobApplicationReminders) {
        i.forEach((t) => {
          if (!t.interviewDate || t.interviewCompleted) {
            return;
          }
          let n = daysUntil(t.interviewDate);
          if (n >= 0 && n <= 14) {
            e.push({
              id: `p${t.id}`,
              label: `${t.company} interview`,
              days: n,
              color: `#7A4CE1`,
              onClick: () => M(`Interviews`),
            });
          }
        });
      }
      if (notifPrefs.billReminders) {
        n.forEach((t) => {
          let n = daysUntil(t.dueDate);
          if (!(n < 0 || n > 14)) {
            e.push({
              id: `b${t.id}`,
              label: t.name,
              days: n,
              color: `var(--amber)`,
              onClick: () => ne(`Needs`),
            });
          }
        });
      }
      (events || []).forEach((t) => {
        let n = daysUntil(t.date);
        if (n >= 0 && n <= 14) {
          e.push({
            id: `e${t.id}`,
            label: t.title,
            days: n,
            color: `#7A4CE1`,
            onClick: () => A(`events`),
          });
        }
      });
      return e.sort((e, t) => e.days - t.days).slice(0, 5);
    }, [s, i, n, moduleDetails, notifPrefs, events]),
    ve = useMemo(
      () =>
        iu({
          bills: n,
          needsSpent: needsSpent,
          needsBudget: allocation.needs,
          wantsSpent: S,
          wantsBudget: allocation.wants,
          remaining: remaining,
          totalBudget: totalBudget,
          daysToNextIncome: E,
          avgDailySpend: (needsSpent + S) / Math.max(1, O - E),
          dailyLimit: T,
          statusKey: D,
          transactions: transactions,
          savingsGoals: v,
          weeklyLeft: ue,
          daysSinceReview: 0,
        })[0],
      [n, needsSpent, allocation, S, remaining, totalBudget, E, T, D, transactions, v, ue, O],
    ),
    ye = au[ve.tone],
    be = useMemo(() => {
      let e = v.find((e) => e.target > 0 && e.current >= e.target),
        t = s.find((e) => assignmentProgress(e).status === `Submitted`),
        n = i.find((e) => e.interviewDate);
      return e
        ? `Reached your "${e.name}" savings goal.`
        : t
          ? `Submitted "${t.title}".`
          : n
            ? `Logged an interview with ${n.company}.`
            : l >= 3
              ? `Completed ${l} study sessions this week.`
              : null;
    }, [v, s, i, l]);
  return (
    <div className="ss-fade-in space-y-6">
      <div>
        <h1
          className="ss-display text-2xl sm:text-3xl font-semibold"
          style={{
            color: `var(--ink)`,
          }}
        >
          {getGreeting()}
          {`, `}
          {ce}
        </h1>
        <p
          className="text-sm mt-1"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {il()}
          {termWeek(profile.termStart) && ` · Semester Week ${termWeek(profile.termStart)}`}
        </p>
        <p
          className="text-xs mt-1.5"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {he.label}
        </p>
      </div>
      <Card
        style={{
          background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
          borderColor: `transparent`,
        }}
      >
        <SectionHeader title="Today's Priorities" />
        {ge.length === 0 ? (
          <div className="flex items-center gap-2.5">
            <CheckIcon
              size={16}
              style={{
                color: `var(--mint)`,
              }}
            />
            <p
              className="text-sm"
              style={{
                color: `var(--ink)`,
              }}
            >
              You're all caught up. Try reviewing next week's assignments, updating your budget, or
              preparing one career application.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {ge.map((e) => (
              <button
                key={e.id}
                onClick={e.onClick}
                className="w-full flex items-center gap-3 py-2.5 text-left ss-focus rounded-lg"
                style={{
                  borderBottom: `1px solid var(--border)`,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{
                    background:
                      e.severity >= 8
                        ? `var(--coral)`
                        : e.severity >= 5
                          ? `var(--amber)`
                          : `var(--cobalt)`,
                  }}
                />
                <span
                  className="text-sm flex-1"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.text}
                </span>
                <ChevronRightIcon
                  size={15}
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                />
              </button>
            ))}
          </div>
        )}
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AreaTile
          icon={WalletIcon}
          accent="cobalt"
          title="Finance"
          onClick={() => ne(`Overview`)}
          delay={0}
        >
          <div className="flex items-center gap-3">
            <DashboardRing
              pct={totalBudget > 0 ? (remaining / totalBudget) * 100 : 0}
              color={yu[D].color}
              label="Left"
              valueText={formatMoney(remaining)}
            />
            <div className="min-w-0">
              <div
                className="text-xs"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {`of `}
                {formatMoney(totalBudget)}
                {` this cycle`}
              </div>
              <div
                className="text-xs mt-1"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {nextIncome ? `${E}d until next income` : `Add your income in Finance`}
              </div>
            </div>
          </div>
        </AreaTile>
        <AreaTile
          icon={BookOpenIcon}
          accent="cobalt"
          title="Academics"
          onClick={() => j(`Overview`)}
          delay={40}
        >
          <div
            className="text-sm font-semibold truncate"
            style={{
              color: `var(--ink)`,
            }}
          >
            {me ? me.title : `No open assignments`}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {me ? `due in ${daysUntil(me.dueDate)}d` : `you're clear for now`}
          </div>
        </AreaTile>
        <AreaTile
          icon={BriefcaseIcon}
          accent="cobalt"
          title="Career"
          onClick={() => M(`Overview`)}
          delay={80}
        >
          <div
            className="ss-mono text-xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {careerReadiness.readiness}%
          </div>
          <div
            className="text-xs truncate"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {careerReadiness.nextAction.text}
          </div>
        </AreaTile>
        <AreaTile
          icon={HeartIcon}
          accent="cobalt"
          title={`Health & Wellbeing`}
          onClick={() => N(`Overview`)}
          delay={120}
        >
          <div
            className="ss-mono text-2xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {fe}/{a.filter((e) => !e.paused).length}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {`habits today · `}
            {Math.round(pe).toLocaleString()}
            {` kcal logged`}
          </div>
        </AreaTile>
      </div>
      <Card>
        <SectionHeader title="Coming Up" />
        {_e.length === 0 ? (
          <p
            className="text-sm"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Nothing on the horizon in the next two weeks.
          </p>
        ) : (
          <div className="space-y-1">
            {_e.map((e) => (
              <button
                key={e.id}
                onClick={e.onClick}
                className="w-full flex items-center gap-2 py-1.5 text-left ss-focus"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{
                    background: e.color,
                  }}
                />
                <span
                  className="text-sm flex-1 truncate"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.label}
                </span>
                <span
                  className="text-xs ss-mono flex-shrink-0"
                  style={{
                    color: e.days <= 2 ? `var(--coral)` : `var(--ink-faint)`,
                  }}
                >
                  {e.days === 0 ? `today` : `${e.days}d`}
                </span>
              </button>
            ))}
          </div>
        )}
      </Card>
      <Card>
        <SectionHeader title="Weekly Progress" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              label: `Finance`,
              pct: progress.budgetPct,
              color: `var(--cobalt)`,
              onClick: () => ne(`Overview`),
            },
            {
              label: `Academics`,
              pct: progress.academicPct,
              color: `var(--amber)`,
              onClick: () => j(`Progress`),
            },
            {
              label: `Career`,
              pct: progress.careerPct,
              color: `#7A4CE1`,
              onClick: () => M(`Overview`),
            },
            {
              label: `Health`,
              pct: progress.wellbeingPct,
              color: `var(--mint)`,
              onClick: () => N(`Progress`),
            },
          ].map((e) => (
            <button key={e.label} onClick={e.onClick} className="text-left ss-focus">
              <div className="flex items-center justify-between mb-1">
                <span
                  className="text-xs font-medium"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {e.label}
                </span>
                <span
                  className="ss-mono text-xs font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.pct}%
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
                    width: `${Math.max(0, Math.min(100, e.pct))}%`,
                    background: e.color,
                    transition: `width .5s ease`,
                  }}
                />
              </div>
            </button>
          ))}
        </div>
      </Card>
      {notifPrefs.dailyInsights && (
        <Card
          style={{
            background: ve.tone === `info` ? Q : `var(--${ye.color}-soft)`,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-start gap-2.5">
            <ye.icon
              size={16}
              className="flex-shrink-0 mt-0.5"
              style={{
                color: `var(--${ye.color})`,
              }}
            />
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-0.5"
                style={{
                  color: `var(--${ye.color})`,
                }}
              >
                Smart Insight
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {ve.text}
              </p>
            </div>
          </div>
        </Card>
      )}
      {be && (
        <Card
          style={{
            background: `var(--mint-soft)`,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-center gap-2.5">
            <PartyPopperIcon
              size={16}
              style={{
                color: `var(--mint)`,
              }}
            />
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide"
                style={{
                  color: `var(--mint)`,
                }}
              >
                Recent Achievement
              </div>
              <p
                className="text-sm"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {be}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
