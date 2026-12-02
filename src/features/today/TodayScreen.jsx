import {
  BookOpenIcon,
  BriefcaseIcon,
  CalendarRangeIcon,
  CheckIcon,
  ChevronRightIcon,
  HeartIcon,
  ShoppingCartIcon,
  TriangleAlertIcon,
  WalletIcon,
} from "lucide-react";
import { CircularProgress } from "../../components/CircularProgress.jsx";
import { highlightNumbers } from "../../components/highlightNumbers.jsx";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { CountdownRow } from "../countdowns/CountdownsScreen.jsx";
import { Q } from "../finance/financeLogic.js";
import { $ } from "../health/ExercisePlan.jsx";
const Jd = {
  Money: {
    icon: WalletIcon,
    color: `var(--mint)`,
  },
  Academics: {
    icon: BookOpenIcon,
    color: `var(--cobalt)`,
  },
  Career: {
    icon: BriefcaseIcon,
    color: `#7A4CE1`,
  },
  Food: {
    icon: ShoppingCartIcon,
    color: `var(--amber)`,
  },
  Wellbeing: {
    icon: HeartIcon,
    color: `var(--coral)`,
  },
};
export function TodayScreen({
  actions,
  countdownList,
  ranked,
  emergency,
  onOpen,
  onEmergency,
  profile,
  done,
  setDone,
  phase,
  onPhase,
}) {
  let d = (profile?.name || `there`).split(` `)[0],
    f = done.day === $ ? done.ids : [],
    p = actions.filter((e) => !f.includes(e.id)),
    m = (e) =>
      setDone((t) => {
        let n =
          t.day === $
            ? t
            : {
                day: $,
                ids: [],
              };
        return {
          day: $,
          ids: n.ids.includes(e) ? n.ids.filter((t) => t !== e) : [...n.ids, e],
        };
      });
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow="What to do, not what happened" title="Today" />
      {phase && (
        <button
          onClick={onPhase}
          className="ss-set-row w-full flex items-center gap-3 text-left ss-focus"
        >
          <CalendarRangeIcon
            size={16}
            className="flex-shrink-0"
            style={{
              color: `var(--cobalt)`,
            }}
          />
          <span className="flex-1 min-w-0">
            <span
              className="block text-sm font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {phase.label}
            </span>
            <span
              className="block text-xs leading-snug"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {phase.quiet.length
                ? `Ranked for this phase — ${phase.quiet.join(` and `)} is turned down.`
                : `Ranked for this phase.`}
            </span>
          </span>
          <ChevronRightIcon
            size={16}
            style={{
              color: `var(--ink-faint)`,
            }}
          />
        </button>
      )}
      {emergency.recommend && (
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
                className="ss-display text-sm font-semibold mb-1"
                style={{
                  color: `var(--ink)`,
                }}
              >
                This looks like a hard week
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {emergency.signals
                  .slice(0, 2)
                  .map((e) => e.text)
                  .join(` `)}
                {` Emergency Mode strips this back to what actually has to happen.`}
              </p>
            </div>
          </div>
          <button
            className="ss-btn-primary w-full ss-focus"
            style={{
              background: `var(--coral)`,
            }}
            onClick={onEmergency}
          >
            Open Emergency Mode
          </button>
        </Card>
      )}
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-center gap-3">
          <div className={p.length ? `ss-halo` : ``}>
            <CircularProgress
              pct={actions.length ? Math.round((f.length / actions.length) * 100) : 100}
              size={54}
              stroke={6}
              color={p.length ? `var(--cobalt)` : `var(--mint)`}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div
              className="ss-display text-lg font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {p.length === 0
                ? `Nothing left, ${d}`
                : `${p.length} thing${p.length === 1 ? `` : `s`} worth doing`}
            </div>
            <p
              className="text-xs"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {p.length === 0
                ? `Everything the app can see is handled.`
                : `Ranked across your money, work, career and health.`}
            </p>
          </div>
        </div>
      </Card>
      {actions.length > 0 && (
        <div className="space-y-2">
          {actions.map((e, t) => {
            let n = Jd[e.area] || Jd.Wellbeing,
              r = f.includes(e.id);
            return (
              <Card
                key={e.id}
                className="ss-fade-in"
                style={{
                  animationDelay: `${Math.min(t, 8) * 45}ms`,
                  opacity: r ? 0.55 : 1,
                }}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => m(e.id)}
                    aria-pressed={r}
                    aria-label={`${r ? `Undo` : `Done`}: ${e.verb}`}
                    className={`ss-check w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ss-focus ${r ? `ss-pop` : ``}`}
                    style={{
                      background: r ? `var(--mint)` : `var(--surface-alt)`,
                      border: `1px solid var(--border)`,
                    }}
                  >
                    {r && <CheckIcon size={14} color="#fff" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <n.icon
                        size={13}
                        style={{
                          color: n.color,
                        }}
                      />
                      <span
                        className="text-xs font-semibold uppercase tracking-wide"
                        style={{
                          color: n.color,
                        }}
                      >
                        {e.area}
                      </span>
                    </div>
                    <div
                      className="ss-display text-base font-semibold leading-snug ss-strike"
                      style={{
                        color: `var(--ink)`,
                        textDecoration: r ? `line-through` : `none`,
                      }}
                    >
                      {e.verb}
                    </div>
                    <p
                      className="text-sm leading-relaxed mt-1"
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {highlightNumbers(e.why)}
                    </p>
                    {!r && (
                      <button
                        className="ss-btn-ghost text-sm mt-2.5 ss-focus flex items-center gap-1.5"
                        onClick={() => onOpen(e)}
                      >
                        {`Open `}
                        <ChevronRightIcon size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
      {countdownList.length > 0 && (
        <Card>
          <SectionHeader eyebrow="Closing in" title="Next up" />
          <div className="space-y-1">
            {countdownList.slice(0, 5).map((e) => (
              <CountdownRow key={e.id} c={e} onOpen={onOpen} compact={true} />
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
