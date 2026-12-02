import { AwardIcon, BookOpenIcon, ListChecksIcon, TargetIcon } from "lucide-react";
import { Card, SectionHeader, StatCard } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { assignmentProgress } from "../../lib/dates.js";
import { dn, fn } from "../../lib/grades.js";
export function ModulesNeedingAttention({
  assignments,
  moduleDetails,
  studySessionsThisWeek,
  goToTab,
}) {
  let i = assignments.filter((e) => assignmentProgress(e).status === `Submitted`).length,
    a = dn(moduleDetails),
    { weightedAvg, gradedCount } = fn(a),
    c = moduleDetails.filter((e) => e.targetGrade != null),
    l = c.filter((e) => {
      let t = a.find((t) => t.id === e.id)?.currentAvg;
      return t != null && t >= e.targetGrade;
    }).length,
    u = c.filter((e) => {
      let t = a.find((t) => t.id === e.id)?.currentAvg;
      return t != null && t < e.targetGrade;
    }),
    d = Math.min(100, Math.round((studySessionsThisWeek / 5) * 100));
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Assignments Completed"
          value={`${i}/${assignments.length}`}
          icon={ListChecksIcon}
          onClick={() => goToTab(`Assignments`)}
        />
        <StatCard
          label="Study Consistency"
          value={d}
          format={(e) => `${Math.round(e)}%`}
          sub={`${studySessionsThisWeek}/5 sessions this week`}
          icon={BookOpenIcon}
          tone={d >= 60 ? `positive` : `default`}
          onClick={() => goToTab(`Study Planner`)}
        />
        <StatCard
          label="Semester Average"
          value={gradedCount > 0 ? weightedAvg : 0}
          format={(e) => (gradedCount > 0 ? `${e.toFixed(0)}%` : `—`)}
          icon={AwardIcon}
          onClick={() => goToTab(`Grade Calculator`)}
        />
        <StatCard
          label="Target Grade Progress"
          value={c.length > 0 ? `${l}/${c.length}` : `—`}
          sub="modules on track"
          icon={TargetIcon}
          tone={u.length === 0 ? `positive` : `default`}
          onClick={() => goToTab(`Grade Calculator`)}
        />
      </div>
      {u.length > 0 && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <SectionHeader eyebrow="Below target" title="Modules needing attention" />
          <div className="space-y-1.5">
            {u.map((e) => {
              let t = a.find((t) => t.id === e.id)?.currentAvg;
              return (
                <p
                  key={e.id}
                  className="text-sm"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.name}
                  {` — currently `}
                  {t?.toFixed(0)}
                  {`%, targeting `}
                  {e.targetGrade}%.
                </p>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
