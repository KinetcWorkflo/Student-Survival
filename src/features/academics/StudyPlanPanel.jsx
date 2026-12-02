import { useMemo, useState } from "react";
import { PlusIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import { Badge, Card, SectionHeader } from "../../components/ui.jsx";
import { nn, on } from "../../data/academicSeed.js";
import { Au, ku } from "./academicsLogic.js";
import { Q } from "../finance/financeLogic.js";
import { useToast } from "../../lib/contexts.js";
import { assignmentProgress, daysUntil } from "../../lib/dates.js";
import { dn } from "../../lib/grades.js";
import { today } from "../../lib/dataMode.js";
const Hu = [
  {
    label: `30 mins`,
    minutes: 30,
  },
  {
    label: `1 hour`,
    minutes: 60,
  },
  {
    label: `2 hours`,
    minutes: 120,
  },
  {
    label: `3+ hours`,
    minutes: 200,
  },
];
const Uu = {
  High: 20,
  Medium: 10,
  Low: 0,
};
function Wu(e, t) {
  let n = dn(t);
  return e
    .filter((e) => assignmentProgress(e).status !== `Submitted`)
    .map((e) => {
      let r = daysUntil(e.dueDate),
        i = Math.max(0, 30 - r),
        a = Uu[e.priority] ?? Uu.Medium,
        o = t.find((t) => t.name === e.module),
        s = o ? n.find((e) => e.id === o.id)?.currentAvg : null,
        c = o && o.targetGrade != null && s != null ? Math.max(0, o.targetGrade - s) : 0;
      return {
        ...e,
        days: r,
        score: i + a + c,
        performanceGap: c,
      };
    })
    .sort((e, t) => t.score - e.score);
}
function Gu(e, t) {
  let n = e[0];
  if (!n) {
    return {
      text: `No outstanding assignments — a good time to get ahead or revisit a weaker module.`,
      assignment: null,
      stage: null,
    };
  }
  let r = ku(n) || `final review`,
    i;
  i =
    t <= 30
      ? `Spend 30 minutes on "${n.title}" — focus on ${r} for ${n.module}.`
      : t <= 60
        ? `Use this hour to make progress on ${r} for "${n.title}" (${n.module}).`
        : t <= 120
          ? `You've got 2 hours — a good block to finish ${r} on "${n.title}" and start the next stage.`
          : `With 3+ hours, go deep on "${n.title}" — aim to finish ${r} and move into the stage after it.`;
  if (n.days <= 1) {
    i =
      `"${n.title}" is due ${n.days === 0 ? `today` : `tomorrow`} — make this your only focus. ` +
      i;
  }
  return {
    text: i,
    assignment: n,
    stage: r,
  };
}
export function StudyPlanPanel({
  assignments,
  moduleDetails,
  studySessionsThisWeek,
  setStudySessionsThisWeek,
  customStudyTasks,
  setCustomStudyTasks,
  onStudyLogged,
  goToTab,
}) {
  let c = useToast(),
    [l, u] = useState(null),
    [d, f] = useState(null),
    [p, m] = useState(``),
    h = Au(assignments),
    g = useMemo(() => Wu(assignments, moduleDetails), [assignments, moduleDetails]),
    v = l === null ? null : Gu(g, l),
    y = g[0],
    b = useMemo(() => {
      let e = [];
      for (let t = 0; t < 7; t++) {
        let n = today();
        n.setDate(n.getDate() + t);
        let r = g.filter((e) => e.days === t),
          a = n.toISOString().slice(0, 10);
        e.push({
          label: t === 0 ? `Today` : nn[(n.getDay() + 6) % 7],
          date: n,
          dateKey: a,
          items: r,
          custom: customStudyTasks[a] || [],
        });
      }
      return e;
    }, [g, customStudyTasks]),
    x = (e, t) =>
      setCustomStudyTasks((n) => ({
        ...n,
        [e]: (n[e] || []).map((e) =>
          e.id === t
            ? {
                ...e,
                done: !e.done,
              }
            : e,
        ),
      })),
    S = (e, t) =>
      setCustomStudyTasks((n) => ({
        ...n,
        [e]: (n[e] || []).filter((e) => e.id !== t),
      })),
    C = (e) => {
      let t = p.trim();
      if (t) {
        setCustomStudyTasks((n) => ({
          ...n,
          [e]: [
            ...(n[e] || []),
            {
              id: Date.now(),
              text: t,
              done: false,
            },
          ],
        }));
        m(``);
        f(null);
      }
    };
  return (
    <div className="space-y-6">
      <Card
        style={{
          background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
          borderColor: `transparent`,
        }}
      >
        <SectionHeader eyebrow="Today's Study Priority" title={y ? y.title : `Nothing urgent`} />
        {y ? (
          <>
            <p
              className="text-sm mb-2"
              style={{
                color: `var(--ink)`,
              }}
            >
              {y.module}
              {` · due in `}
              {y.days}
              {`d · next stage: `}
              {ku(y) || `final review`}
            </p>
            <div className="flex items-center gap-2 mb-3">
              {y.priority && (
                <Badge color={on[y.priority].color} bg={on[y.priority].bg}>
                  {y.priority}
                  {` priority`}
                </Badge>
              )}
              {y.performanceGap > 0 && (
                <Badge color="var(--coral)" bg="var(--coral-soft)">
                  Module below target
                </Badge>
              )}
            </div>
            <button
              className="ss-btn-primary text-sm ss-focus"
              onClick={() => goToTab(`Assignments`)}
            >
              Open assignment
            </button>
          </>
        ) : (
          <p
            className="text-sm"
            style={{
              color: `var(--ink)`,
            }}
          >
            No open assignments right now — a good day to get ahead or review a weaker module.
          </p>
        )}
      </Card>
      <Card>
        <SectionHeader
          eyebrow={`Ranked by deadline, priority & module performance`}
          title="Upcoming Study Tasks"
        />
        <div className="space-y-2">
          {g.slice(0, 6).map((e) => (
            <div
              key={e.id}
              className="flex items-center gap-3 py-2 border-b"
              style={{
                borderColor: `var(--border)`,
              }}
            >
              <div className="flex-1 min-w-0">
                <div
                  className="text-sm font-medium truncate"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.title}
                </div>
                <div
                  className="text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {e.module}
                </div>
              </div>
              {e.priority && (
                <Badge color={on[e.priority].color} bg={on[e.priority].bg}>
                  {e.priority}
                </Badge>
              )}
              <span
                className="ss-mono text-xs w-14 text-right flex-shrink-0"
                style={{
                  color: e.days <= 3 ? `var(--coral)` : `var(--ink-faint)`,
                }}
              >
                {e.days}d
              </span>
            </div>
          ))}
          {g.length === 0 && (
            <p
              className="text-sm py-2"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Nothing outstanding — you're all caught up.
            </p>
          )}
        </div>
      </Card>
      <Card>
        <SectionHeader eyebrow="Type your own tasks onto any day" title="Weekly Study Plan" />
        <div className="space-y-3">
          {b.map((e) => (
            <div
              key={e.label}
              className="flex items-start gap-3 py-1.5 border-b"
              style={{
                borderColor: `var(--border)`,
              }}
            >
              <span
                className="text-xs font-semibold w-16 flex-shrink-0 pt-0.5"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {e.label}
              </span>
              <div className="flex-1 min-w-0">
                {e.items.length === 0 && e.custom.length === 0 ? (
                  <span
                    className="text-xs"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    No fixed deadline — good day for review
                  </span>
                ) : (
                  <div className="flex flex-wrap gap-1.5 mb-1.5">
                    {e.items.map((e) => (
                      <Badge key={e.id} color="var(--cobalt)" bg="var(--cobalt-soft)">
                        {e.title}
                      </Badge>
                    ))}
                    {e.custom.map((t) => (
                      <span
                        key={t.id}
                        className="ss-badge cursor-pointer"
                        style={{
                          color: t.done ? `var(--ink-faint)` : `#7A4CE1`,
                          background: t.done ? `var(--surface-alt)` : `#EFE9FB`,
                          textDecoration: t.done ? `line-through` : `none`,
                        }}
                        onClick={() => x(e.dateKey, t.id)}
                      >
                        {t.text}
                        <button
                          onClick={(n) => {
                            n.stopPropagation();
                            S(e.dateKey, t.id);
                          }}
                          className="ss-focus"
                          style={{
                            marginLeft: 4,
                          }}
                        >
                          <XIcon size={11} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                {d === e.dateKey ? (
                  <div className="flex items-center gap-1.5 mt-1">
                    <input
                      autoFocus={true}
                      className="ss-input"
                      style={{
                        padding: `5px 8px`,
                        fontSize: 12,
                      }}
                      placeholder="Type a task…"
                      value={p}
                      onChange={(e) => m(e.target.value)}
                      onKeyDown={(t) => t.key === `Enter` && C(e.dateKey)}
                      onBlur={() => !p && f(null)}
                    />
                    <button
                      className="ss-btn-primary ss-focus flex-shrink-0"
                      style={{
                        padding: `5px 8px`,
                      }}
                      onClick={() => C(e.dateKey)}
                    >
                      <PlusIcon size={13} />
                    </button>
                  </div>
                ) : (
                  <button
                    className="text-xs font-semibold ss-focus"
                    style={{
                      color: `var(--cobalt)`,
                    }}
                    onClick={() => {
                      f(e.dateKey);
                      m(``);
                    }}
                  >
                    + Add task
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionHeader eyebrow="Suggested Study Time" title="How much time do you have today?" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
          {Hu.map((e) => (
            <button
              key={e.label}
              onClick={() => u(e.minutes)}
              className="py-3 rounded-xl text-sm font-semibold ss-focus"
              style={{
                background: l === e.minutes ? `var(--cobalt)` : `var(--surface-alt)`,
                color: l === e.minutes ? `var(--on-accent)` : `var(--ink-soft)`,
                border: `1px solid var(--border)`,
              }}
            >
              {e.label}
            </button>
          ))}
        </div>
        {v && (
          <div
            className="rounded-xl p-4 ss-fade-in"
            style={{
              background: Q,
            }}
          >
            <p
              className="text-sm leading-relaxed mb-3"
              style={{
                color: `var(--ink)`,
              }}
            >
              {v.text}
            </p>
            <button
              className="ss-btn-primary text-sm ss-focus"
              onClick={() => {
                let e = studySessionsThisWeek + 1;
                setStudySessionsThisWeek(e);
                if (onStudyLogged) {
                  onStudyLogged();
                }
                c(
                  e === 1
                    ? `First study session logged this week — a solid start.`
                    : e === 3
                      ? `3 sessions this week — that's real consistency building.`
                      : e >= 5
                        ? `${e} sessions this week — you're well ahead of a typical week.`
                        : `Study session logged — nice work.`,
                  {
                    tone: `default`,
                  },
                );
              }}
            >
              I did this — log the session
            </button>
          </div>
        )}
      </Card>
      <Card>
        <SectionHeader title="This week" />
        <div className="flex items-center gap-4">
          <div>
            <div
              className="ss-mono text-lg font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {studySessionsThisWeek}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              sessions logged
            </div>
          </div>
          {studySessionsThisWeek === 0 && (
            <p
              className="text-xs"
              style={{
                color: `var(--amber)`,
              }}
            >
              Nothing logged yet — even 30 minutes counts.
            </p>
          )}
        </div>
      </Card>
      {h.length >= 2 && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <p
            className="text-sm"
            style={{
              color: `var(--ink)`,
            }}
          >
            {`You have `}
            {h.length}
            {` deadlines within 7 days — try spreading study sessions across several days this week.`}
          </p>
        </Card>
      )}
      {studySessionsThisWeek < 3 && (
        <Card
          style={{
            background: `var(--coral-soft)`,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-start gap-2.5">
            <TriangleAlertIcon
              size={16}
              className="flex-shrink-0 mt-0.5"
              style={{
                color: `var(--coral)`,
              }}
            />
            <p
              className="text-sm"
              style={{
                color: `var(--ink)`,
              }}
            >
              {`Only `}
              {studySessionsThisWeek}
              {` session`}
              {studySessionsThisWeek === 1 ? `` : `s`}
              {` logged this week — aim for at least 3 to stay ahead of deadlines. Pick a time above and log one now.`}
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
