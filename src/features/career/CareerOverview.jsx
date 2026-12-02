import {
  CheckIcon,
  LockIcon,
  MicIcon,
  TargetIcon,
  TriangleAlertIcon,
  UserIcon,
} from "lucide-react";
import { Card, SectionHeader, StatCard } from "../../components/ui.jsx";
import { ys } from "../../data/seed.js";
import { ed } from "./careerLogic.js";
import { Q } from "../finance/financeLogic.js";
import { daysUntil } from "../../lib/dates.js";
export function CareerOverview({
  profile,
  placements,
  careerProfile,
  skillTracker,
  interviewPrep,
  experienceItems,
  goToTab,
}) {
  let s = ed({
      profile: profile,
      placements: placements,
      careerProfile: careerProfile,
      skillTracker: skillTracker,
      interviewPrep: interviewPrep,
      experienceItems: experienceItems,
    }),
    c = s.readiness >= 70 ? `var(--mint)` : s.readiness >= 40 ? `var(--amber)` : `var(--coral)`;
  return (
    <div className="space-y-6">
      <Card
        style={{
          background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
          borderColor: `transparent`,
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="flex flex-col items-center flex-shrink-0">
            <span
              className="ss-mono text-4xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {s.readiness}%
            </span>
            <span
              className="text-xs font-semibold uppercase tracking-wide mt-1"
              style={{
                color: c,
              }}
            >
              Career Readiness
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--cobalt)`,
              }}
            >
              Next step
            </div>
            <p
              className="ss-display text-lg font-semibold leading-snug mb-2"
              style={{
                color: `var(--ink)`,
              }}
            >
              {s.nextAction.text}
            </p>
            <button
              className="ss-btn-primary text-sm ss-focus"
              onClick={() => goToTab(s.nextAction.goTo)}
            >
              Go there
            </button>
          </div>
        </div>
      </Card>
      {s.upcomingDeadlines.length > 0 && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-start gap-2.5">
            <TriangleAlertIcon
              size={16}
              className="flex-shrink-0 mt-0.5"
              style={{
                color: `var(--amber)`,
              }}
            />
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-1"
                style={{
                  color: `var(--amber)`,
                }}
              >
                Interview coming up
              </div>
              {s.upcomingDeadlines.map((e) => (
                <p
                  key={e.id}
                  className="text-sm"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.company}
                  {` — `}
                  {e.role}
                  {` · in `}
                  {daysUntil(e.interviewDate)}d
                </p>
              ))}
            </div>
          </div>
        </Card>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Profile"
          value={s.profileCompletionPct}
          format={(e) => `${Math.round(e)}%`}
          icon={UserIcon}
          onClick={() => goToTab(`Profile`)}
        />
        <StatCard
          label="Skills"
          value={s.skillsPct}
          format={(e) => `${Math.round(e)}%`}
          icon={TargetIcon}
          onClick={() => goToTab(`Skills`)}
        />
        <StatCard
          label="Interview prep"
          value={s.interviewPrepPct}
          format={(e) => `${Math.round(e)}%`}
          icon={MicIcon}
          onClick={() => goToTab(`Interview Prep`)}
        />
      </div>
      <Card>
        <SectionHeader eyebrow="Only the important ones" title="Milestones" />
        <div className="flex flex-wrap gap-2">
          {ys.map((e) => {
            let t = s.milestones[e.key];
            return (
              <span
                key={e.key}
                className="ss-badge"
                style={{
                  color: t ? `var(--mint)` : `var(--ink-faint)`,
                  background: t ? `var(--mint-soft)` : `var(--surface-alt)`,
                }}
              >
                {t ? <CheckIcon size={12} /> : <LockIcon size={11} />}
                {` `}
                {e.label}
              </span>
            );
          })}
        </div>
      </Card>
      <Card>
        <SectionHeader title="This week" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
          <div>
            <div
              className="ss-mono text-lg font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {placements.filter((e) => e.interviewDate).length}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              interviews logged
            </div>
          </div>
          <div>
            <div
              className="ss-mono text-lg font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {s.skillsPct}%
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              skills progress
            </div>
          </div>
          <div className="min-w-0">
            <div
              className="text-sm font-semibold truncate"
              style={{
                color: `var(--ink)`,
              }}
            >
              {s.nextAction.text}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              next career action
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
