import {
  BanknoteIcon,
  CalendarRangeIcon,
  CheckIcon,
  ChevronRightIcon,
  SproutIcon,
  TargetIcon,
  TrendingUpIcon,
} from "lucide-react";
import { CircularProgress } from "../../components/CircularProgress.jsx";
import { highlightNumbers } from "../../components/highlightNumbers.jsx";
import { Badge, Card, SectionHeader } from "../../components/ui.jsx";
import { $ } from "../health/ExercisePlan.jsx";
import { _r } from "../house/houseMoney.js";
import { Sr } from "./academicPhase.js";
import { formatLongDate } from "../../lib/dates.js";
const rf = {
  coral: `var(--coral)`,
  amber: `var(--amber)`,
  mint: `var(--mint)`,
  cobalt: `var(--cobalt)`,
  skyblue: `var(--skyblue)`,
};
const af = {
  coral: `var(--coral-soft)`,
  amber: `var(--amber-soft)`,
  mint: `var(--mint-soft)`,
  cobalt: `var(--cobalt-soft)`,
  skyblue: `var(--skyblue-soft)`,
};
const of = {
  academics: `Academics`,
  career: `Career`,
  money: `Money`,
  health: `Health`,
};
export function YourYearScreen({ phase, plan, growth, goTo, onOpen }) {
  let a = rf[phase.color] || `var(--cobalt)`,
    o = af[phase.color] || `var(--cobalt-soft)`,
    s = new Date($).getUTCMonth() + 1;
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow="Adaptive, without being asked" title="Your Year" />
      <Card
        style={{
          background: o,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-start gap-3 mb-3">
          <span
            className="rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              width: 42,
              height: 42,
              background: `var(--surface)`,
            }}
          >
            <CalendarRangeIcon
              size={20}
              style={{
                color: a,
              }}
            />
          </span>
          <div className="flex-1 min-w-0">
            <div
              className="text-xs font-semibold uppercase tracking-wide"
              style={{
                color: a,
              }}
            >
              Right now
            </div>
            <div
              className="ss-display text-2xl font-semibold leading-tight"
              style={{
                color: `var(--ink)`,
              }}
            >
              {phase.label}
            </div>
            <p
              className="text-sm leading-relaxed mt-1"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {phase.tagline}
            </p>
          </div>
        </div>
        <div
          className="rounded-xl p-3"
          style={{
            background: `var(--surface)`,
          }}
        >
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-1.5"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            How it worked that out
          </div>
          {phase.why.map((e, t) => (
            <div key={t} className="flex items-start gap-2 mb-1 last:mb-0">
              <span
                className="rounded-full flex-shrink-0 mt-1.5"
                style={{
                  width: 5,
                  height: 5,
                  background: a,
                }}
              />
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {highlightNumbers(e)}
              </p>
            </div>
          ))}
          <p
            className="text-[11px] leading-snug mt-2"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Read from your deadlines, assessments, applications and income — nothing you have to
            set, and nothing you can forget to change.
          </p>
        </div>
      </Card>
      <Card>
        <SectionHeader eyebrow="What the app does differently" title="This phase changes things" />
        <div className="space-y-2">
          {phase.changes.map((e, t) => (
            <div
              key={t}
              className="flex items-start gap-2.5 rounded-xl p-3"
              style={{
                background: `var(--surface-alt)`,
              }}
            >
              <CheckIcon
                size={15}
                className="flex-shrink-0 mt-0.5"
                style={{
                  color: a,
                }}
              />
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {phase.focus.map((e) => (
            <Badge key={e} color={a} bg={o}>
              {`Leading: `}
              {of[e] || e}
            </Badge>
          ))}
          {phase.quiet.map((e) => (
            <Badge key={e} color="var(--ink-faint)" bg="var(--surface-alt)">
              {`Quiet: `}
              {of[e] || e}
            </Badge>
          ))}
        </div>
      </Card>
      {phase.next && (
        <Card>
          <SectionHeader eyebrow="What's coming" title={phase.next.label} />
          <div className="flex items-center gap-3">
            <CircularProgress
              pct={Math.max(4, Math.min(100, 100 - (phase.next.days / 120) * 100))}
              size={56}
              stroke={6}
              color={a}
            >
              <span className="ss-mono text-sm font-semibold">{phase.next.days}</span>
            </CircularProgress>
            <div className="flex-1 min-w-0">
              <div
                className="ss-display text-base font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {phase.next.days}
                {` day`}
                {phase.next.days === 1 ? `` : `s`}
                {` away`}
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {phase.next.note}
                {` `}
                {formatLongDate(phase.next.date)}.
              </p>
            </div>
          </div>
        </Card>
      )}
      <Card>
        <SectionHeader eyebrow="The shape of a UK academic year" title="Where this sits" />
        <div className="flex gap-1 overflow-x-auto ss-scroll pb-1">
          {Sr.map((e) => {
            let t = rf[_r[e.phase].color],
              n = e.month === s;
            return (
              <div
                key={e.month}
                className="flex-1 min-w-[52px] rounded-xl p-2 text-center"
                style={{
                  background: n ? t : `var(--surface-alt)`,
                  border: n ? `none` : `1px solid var(--border)`,
                }}
              >
                <div
                  className="text-xs font-semibold"
                  style={{
                    color: n ? `#fff` : `var(--ink-soft)`,
                  }}
                >
                  {e.label}
                </div>
                <span
                  className="block rounded-full mx-auto mt-1.5"
                  style={{
                    width: 6,
                    height: 6,
                    background: n ? `#fff` : t,
                  }}
                />
              </div>
            );
          })}
        </div>
        <p
          className="text-[11px] leading-snug mt-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          A general shape, not a prediction about you. Your actual phase above comes from your own
          records — which is why it can say exam season in a month this strip calls summer.
        </p>
      </Card>
      <Card>
        <SectionHeader eyebrow="Where it's being used" title="Connected to the rest of the app" />
        <div className="space-y-1">
          <YearActionRow
            icon={TargetIcon}
            label="Today"
            desc="Actions reordered by this phase's weighting."
            onClick={() => goTo(`actionhub`)}
          />
          <YearActionRow
            icon={BanknoteIcon}
            label="Income Planner"
            desc={
              plan.gap
                ? `${plan.gapDays} days until ${plan.gapLabel.toLowerCase()} lands.`
                : `No future payment recorded yet.`
            }
            onClick={() => goTo(`income`)}
          />
          <YearActionRow
            icon={SproutIcon}
            label="Growth Hub"
            desc={`${growth.challengeCount} challenge${growth.challengeCount === 1 ? `` : `s`} suited to this phase, ${growth.skillCount} skills worth having now.`}
            onClick={() => goTo(`growth`)}
          />
          <YearActionRow
            icon={TrendingUpIcon}
            label="Lifestyle Progress"
            desc={
              phase.quiet.length
                ? `${phase.quiet.map((e) => of[e] || e).join(` and `)} is out of season and isn't being judged.`
                : `All five areas are being judged this phase.`
            }
            onClick={() => goTo(`lifescore`)}
          />
        </div>
      </Card>
    </div>
  );
}
function YearActionRow({ icon: E5, label, desc, onClick }) {
  return (
    <button
      onClick={onClick}
      className="ss-set-row w-full flex items-center gap-3 text-left ss-focus"
    >
      <span
        className="rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          width: 34,
          height: 34,
          background: `var(--surface-alt)`,
        }}
      >
        <E5
          size={16}
          style={{
            color: `var(--cobalt)`,
          }}
        />
      </span>
      <span className="flex-1 min-w-0">
        <span
          className="block text-sm font-semibold"
          style={{
            color: `var(--ink)`,
          }}
        >
          {label}
        </span>
        <span
          className="block text-xs leading-snug"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {desc}
        </span>
      </span>
      <ChevronRightIcon
        size={16}
        style={{
          color: `var(--ink-faint)`,
        }}
      />
    </button>
  );
}
