import { useMemo } from "react";
import { AwardIcon, CalendarClockIcon, FileTextIcon, TargetIcon } from "lucide-react";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { tn } from "../../data/academicSeed.js";
import { WeeklyTimetable } from "./WeeklyTimetable.jsx";
import { Au, Ou, ku } from "./academicsLogic.js";
import { AreaTile } from "../home/HomeScreen.jsx";
import { assignmentProgress, daysUntil } from "../../lib/dates.js";
import { dn, fn, mn, pn } from "../../lib/grades.js";
import { todayForDisplay } from "../../lib/dataMode.js";
function ClassificationCard({ moduleDetails, goToTab }) {
  let n = useMemo(() => dn(moduleDetails), [moduleDetails]),
    { weightedAvg, classification, gradedCount } = fn(n),
    o = mn(weightedAvg),
    s =
      gradedCount === 0
        ? `var(--ink-faint)`
        : weightedAvg >= 70
          ? `var(--mint)`
          : weightedAvg >= 60
            ? `var(--cobalt)`
            : weightedAvg >= 50
              ? `var(--amber)`
              : `var(--coral)`,
    c = n.filter((e) => e.currentAvg !== null),
    l = c.length ? [...c].sort((e, t) => t.currentAvg - e.currentAvg)[0] : null,
    u = c.length > 1 ? [...c].sort((e, t) => e.currentAvg - t.currentAvg)[0] : null,
    d = moduleDetails.filter((e) => e.targetGrade != null),
    f = d.filter((e) => {
      let t = n.find((t) => t.id === e.id)?.currentAvg;
      return t != null && t >= e.targetGrade;
    }).length,
    p = gradedCount > 0 ? pn(weightedAvg) : null,
    m =
      gradedCount === 0
        ? `No grades logged yet — add an assessment mark in Grade Calculator to see your average here.`
        : p
          ? `Your current average is ${weightedAvg.toFixed(0)}%. You're ${p.pointsNeeded}% away from a ${p.label}.`
          : `Your current average is ${weightedAvg.toFixed(0)}% — already in First-Class territory.`;
  return (
    <Card>
      <SectionHeader
        title="Overall classification"
        action={
          goToTab && (
            <button
              className="ss-btn-ghost text-xs ss-focus"
              onClick={() => goToTab(`Grade Calculator`)}
            >
              Update grades
            </button>
          )
        }
      />
      <div className="flex flex-col sm:flex-row gap-6 items-center mb-4">
        <div className="flex flex-col items-center">
          <span
            className="ss-mono text-4xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {gradedCount > 0 ? `${o.toFixed(1)}%` : `—`}
          </span>
          <span
            className="ss-badge mt-2"
            style={{
              color: s,
              background: `${s}1A`,
            }}
          >
            <AwardIcon size={13} />
            {` `}
            {classification}
          </span>
        </div>
        <p
          className="text-sm flex-1"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {m}
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div
          className="rounded-xl p-3"
          style={{
            background: `var(--surface-alt)`,
          }}
        >
          <div
            className="ss-mono text-lg font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {moduleDetails.length}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            modules tracked
          </div>
        </div>
        <div
          className="rounded-xl p-3"
          style={{
            background: `var(--surface-alt)`,
          }}
        >
          <div
            className="text-sm font-semibold truncate"
            style={{
              color: l ? `var(--mint)` : `var(--ink-faint)`,
            }}
          >
            {l ? `${l.name} ${l.currentAvg.toFixed(0)}%` : `—`}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            strongest module
          </div>
        </div>
        <div
          className="rounded-xl p-3"
          style={{
            background: `var(--surface-alt)`,
          }}
        >
          <div
            className="text-sm font-semibold truncate"
            style={{
              color: u ? `var(--coral)` : `var(--ink-faint)`,
            }}
          >
            {u ? `${u.name} ${u.currentAvg.toFixed(0)}%` : `—`}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            focus module
          </div>
        </div>
        <div
          className="rounded-xl p-3"
          style={{
            background: `var(--surface-alt)`,
          }}
        >
          <div
            className="ss-mono text-lg font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {f}/{d.length}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            on track for target
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {n.map((e) => (
          <div key={e.id} className="flex items-center gap-3">
            <span
              className="text-sm flex-1 min-w-0 truncate"
              style={{
                color: `var(--ink)`,
              }}
            >
              {e.name}
            </span>
            <span
              className="text-xs ss-mono flex-shrink-0"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {e.credits}
              {` credits`}
            </span>
            <span
              className="ss-mono text-sm font-semibold w-16 text-right flex-shrink-0"
              style={{
                color: e.currentAvg === null ? `var(--ink-faint)` : `var(--ink)`,
              }}
            >
              {e.currentAvg === null ? `Pending` : `${e.currentAvg.toFixed(1)}%`}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
function Nu(props) {
  let t = todayForDisplay().getDay(),
    n = t === 0 ? 6 : t - 1,
    r = [...props].sort((e, t) => e.start.localeCompare(t.start));
  for (let e = 0; e < 7; e++) {
    let t = tn[(n + e) % 5];
    if (!t) {
      continue;
    }
    let i = r.find((e) => e.day === t);
    if (i) {
      return {
        ...i,
        inDays: e,
      };
    }
  }
  return null;
}
function Pu({ assignments, moduleDetails: t, studySessionsThisWeek }) {
  return useMemo(() => {
    let r = Ou(assignments),
      i = Au(assignments),
      a = dn(t),
      o = t.filter((e) => {
        let t = a.find((t) => t.id === e.id)?.currentAvg;
        return e.targetGrade != null && t != null && t < e.targetGrade;
      })[0];
    if (r) {
      let e = daysUntil(r.dueDate),
        t = ku(r);
      if (e <= 1) {
        return {
          text: `"${r.title}" is due ${e === 0 ? `today` : `tomorrow`} — this is today's top priority.`,
          tone: `warning`,
          assignment: r,
        };
      }
      if (e <= 7) {
        return {
          text: `"${r.title}" is due in ${e} days — spend today on ${(t || `the next stage`).toLowerCase()}.`,
          tone: `warning`,
          assignment: r,
        };
      }
    }
    if (i.length >= 2) {
      return {
        text: `You have ${i.length} deadlines this week — spread the work across a few days rather than one.`,
        tone: `warning`,
        assignment: r,
      };
    }
    if (o) {
      let e = dn(t).find((e) => e.id === o.id)?.currentAvg;
      if (e != null) {
        Math.max(0, Math.round(o.targetGrade - e));
      }
      return {
        text: `${o.name} is below your ${o.targetGrade}% target — check Grade Calculator for what you need in what's left.`,
        tone: `warning`,
        assignment: null,
      };
    }
    return studySessionsThisWeek === 0
      ? {
          text: `You haven't logged a study session this week — even 30 minutes in Study Planner counts.`,
          tone: `warning`,
          assignment: null,
        }
      : r
        ? {
            text: `Next up: "${r.title}" in ${daysUntil(r.dueDate)} days — nothing urgent, just keep it moving.`,
            tone: `positive`,
            assignment: r,
          }
        : {
            text: `Nothing urgent is due — a good day to get ahead or review a weaker module.`,
            tone: `positive`,
            assignment: null,
          };
  }, [assignments, t, studySessionsThisWeek]);
}
export function AcademicsOverview({
  timetable,
  setTimetable,
  assignments: n,
  moduleDetails: r,
  studySessionsThisWeek: i,
  goToTab: a,
}) {
  let o = useMemo(() => Nu(timetable), [timetable]),
    s = useMemo(
      () =>
        [...n]
          .filter((e) => daysUntil(e.dueDate) >= 0 && assignmentProgress(e).status !== `Submitted`)
          .sort((e, t) => daysUntil(e.dueDate) - daysUntil(t.dueDate)),
      [n],
    ),
    c = Pu({
      assignments: n,
      moduleDetails: r,
      studySessionsThisWeek: i,
    }),
    { weightedAvg: l, gradedCount: u } = fn(dn(r));
  return (
    <div className="space-y-6">
      <Card
        style={{
          background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="rounded-full p-2.5 flex-shrink-0"
            style={{
              background: `var(--surface)`,
            }}
          >
            <TargetIcon
              size={20}
              style={{
                color: `var(--cobalt)`,
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--cobalt)`,
              }}
            >
              Today's Priority
            </div>
            <p
              className="ss-display text-lg font-semibold leading-snug mb-2"
              style={{
                color: `var(--ink)`,
              }}
            >
              {c.text}
            </p>
            {c.assignment && (
              <button className="ss-btn-primary text-sm ss-focus" onClick={() => a(`Assignments`)}>
                Open assignment
              </button>
            )}
          </div>
        </div>
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <AreaTile
          icon={CalendarClockIcon}
          accent="cobalt"
          title="Next Lecture"
          onClick={() => a(`Overview`)}
        >
          {o ? (
            <>
              <div
                className="text-sm font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {o.module}
              </div>
              <div
                className="text-xs"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {o.inDays === 0 ? `Today` : `In ${o.inDays}d`}
                {` · `}
                {o.start}
                {` · `}
                {o.room}
              </div>
            </>
          ) : (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              No classes scheduled
            </p>
          )}
        </AreaTile>
        <AreaTile
          icon={FileTextIcon}
          accent="cobalt"
          title="Upcoming Deadlines"
          onClick={() => a(`Assignments`)}
        >
          <div
            className="ss-mono text-2xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {s.length}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {s[0] ? `Next: ${s[0].title} in ${daysUntil(s[0].dueDate)}d` : `Nothing outstanding`}
          </div>
        </AreaTile>
        <AreaTile
          icon={AwardIcon}
          accent="cobalt"
          title="Grade Target"
          onClick={() => a(`Grade Calculator`)}
        >
          <div
            className="ss-mono text-2xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {u > 0 ? `${l.toFixed(0)}%` : `—`}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            current weighted average
          </div>
        </AreaTile>
      </div>
      <ClassificationCard moduleDetails={r} goToTab={a} />
      <WeeklyTimetable timetable={timetable} setTimetable={setTimetable} />
    </div>
  );
}
