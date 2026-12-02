import { useEffect, useMemo, useState } from "react";
import {
  AwardIcon,
  CheckIcon,
  ChevronRightIcon,
  LockIcon,
  SparklesIcon,
  TargetIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Badge, Card, PillTabs, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { $ } from "../health/ExercisePlan.jsx";
import { aa, buildInsights, oa, xa } from "../insights/insights.js";
import { Ja, Sa, qa } from "./milestones.js";
import { formatLongDate } from "../../lib/dates.js";
const jl = {
  positive: {
    color: `var(--mint)`,
    label: `Good`,
    icon: CheckIcon,
  },
  warning: {
    color: `var(--amber)`,
    label: `Watch`,
    icon: TriangleAlertIcon,
  },
  negative: {
    color: `var(--coral)`,
    label: `Act`,
    icon: TriangleAlertIcon,
  },
  info: {
    color: `var(--cobalt)`,
    label: `Info`,
    icon: SparklesIcon,
  },
};
function InsightCard({ insight, index }) {
  let n = jl[insight.status];
  return (
    <Card
      className="ss-fade-in"
      style={{
        animationDelay: `${Math.min(index, 12) * 35}ms`,
      }}
    >
      <div className="flex items-start gap-3">
        <span
          className="rounded-full flex-shrink-0"
          style={{
            width: 8,
            height: 8,
            background: n.color,
            marginTop: 7,
          }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span
              className="text-xs font-semibold uppercase tracking-wide"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {insight.category}
            </span>
            <span
              className="ss-badge flex-shrink-0"
              style={{
                color: n.color,
                background: `var(--surface-alt)`,
                fontSize: 10,
                padding: `2px 8px`,
              }}
            >
              {n.label}
            </span>
          </div>
          <div
            className="text-sm font-semibold mb-1"
            style={{
              color: `var(--ink)`,
            }}
          >
            {insight.title}
          </div>
          <p
            className="text-sm leading-relaxed mb-2"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {insight.explanation}
          </p>
          <div className="flex items-start gap-1.5">
            <ChevronRightIcon
              size={13}
              className="flex-shrink-0 mt-0.5"
              style={{
                color: n.color,
              }}
            />
            <p
              className="text-xs leading-relaxed"
              style={{
                color: `var(--ink)`,
              }}
            >
              {insight.action}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
const Zl = (e) =>
  e.unit === `£`
    ? `£${Math.round(e.current)} / £${Math.round(e.target)}`
    : `${e.current} / ${e.target} ${e.unit}`;
function MilestoneCard({ m, earnedOn, index: n }) {
  let r = m.unlocked ? `earned` : m.yearLocked ? `locked` : `progress`,
    i = r === `earned` ? `var(--mint)` : r === `locked` ? `var(--ink-faint)` : `var(--cobalt)`;
  return (
    <Card
      className="ss-fade-in"
      style={{
        animationDelay: `${Math.min(n, 8) * 30}ms`,
        opacity: r === `locked` ? 0.55 : 1,
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="rounded-full flex items-center justify-center flex-shrink-0"
          style={{
            width: 34,
            height: 34,
            background: r === `earned` ? `var(--mint-soft)` : `var(--surface-alt)`,
          }}
        >
          {r === `earned` ? (
            <AwardIcon
              size={17}
              style={{
                color: `var(--mint)`,
              }}
            />
          ) : r === `locked` ? (
            <LockIcon
              size={15}
              style={{
                color: `var(--ink-faint)`,
              }}
            />
          ) : (
            <TargetIcon
              size={16}
              style={{
                color: `var(--ink-faint)`,
              }}
            />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <span
              className="ss-display text-sm font-semibold leading-snug"
              style={{
                color: `var(--ink)`,
              }}
            >
              {m.title}
            </span>
            {r === `earned` && (
              <Badge color="var(--mint)" bg="var(--mint-soft)">
                Earned
              </Badge>
            )}
          </div>
          <p
            className="text-sm leading-relaxed mb-2"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {m.description}
          </p>
          {r === `locked` ? (
            <div
              className="text-xs font-semibold"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {`Opens in Year `}
              {m.year}
            </div>
          ) : (
            <>
              {r === `progress` && (
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div
                    className="flex-1 h-1.5 rounded-full overflow-hidden"
                    style={{
                      background: `var(--ring-track)`,
                    }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${m.progressPct}%`,
                        background: i,
                        transition: `width .5s ease`,
                      }}
                    />
                  </div>
                  <span
                    className="ss-mono text-xs flex-shrink-0"
                    style={{
                      color: `var(--ink-soft)`,
                    }}
                  >
                    {Zl(m)}
                  </span>
                </div>
              )}
              <div
                className="text-xs leading-relaxed"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {m.evidence}
                {r === `earned` && earnedOn && (
                  <>
                    {` · Earned `}
                    {formatLongDate(new Date(earnedOn))}
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}
function MilestonesList({ ctx, milestoneDates, setMilestoneDates }) {
  let [r, i] = useState(`All`),
    a = useMemo(() => qa(ctx), [ctx]),
    o = useMemo(() => Ja(a), [a]);
  useEffect(() => {
    let e = a.filter((e) => e.unlocked && !milestoneDates[e.key]);
    if (e.length) {
      setMilestoneDates((t) => ({
        ...t,
        ...Object.fromEntries(e.map((e) => [e.key, $])),
      }));
    }
  }, [
    a
      .filter((e) => e.unlocked)
      .map((e) => e.key)
      .join(`|`),
  ]);
  let s = [`All`, ...Sa],
    c = (r === `All` ? a : a.filter((e) => e.category === r)).sort(
      (e, t) =>
        !!t.unlocked - +!!e.unlocked ||
        !!e.yearLocked - +!!t.yearLocked ||
        t.progressPct - e.progressPct,
    );
  return (
    <div className="space-y-5">
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-baseline gap-2 mb-1">
          <span
            className="ss-mono text-4xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {o.earned}
          </span>
          <span
            className="text-sm"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {`of `}
            {o.total}
            {` earned`}
          </span>
        </div>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: `var(--ink)`,
          }}
        >
          Every one of these is worked out from what you've recorded. None of them can be earned in
          a day.
        </p>
      </Card>
      <Card>
        <div
          className="text-xs font-semibold uppercase tracking-wide mb-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Across your degree
        </div>
        <div className="space-y-2.5">
          {o.byCategory.map((e) => (
            <div key={e.category} className="flex items-center gap-3">
              <span
                className="text-sm flex-shrink-0"
                style={{
                  color: `var(--ink)`,
                  width: 80,
                }}
              >
                {e.category}
              </span>
              <div
                className="flex-1 h-2 rounded-full overflow-hidden"
                style={{
                  background: `var(--ring-track)`,
                }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.round((e.earned / e.total) * 100)}%`,
                    background: e.earned ? `var(--mint)` : `transparent`,
                    transition: `width .5s ease`,
                  }}
                />
              </div>
              <span
                className="ss-mono text-xs flex-shrink-0"
                style={{
                  color: `var(--ink-soft)`,
                  width: 34,
                  textAlign: `right`,
                }}
              >
                {e.earned}/{e.total}
              </span>
            </div>
          ))}
        </div>
      </Card>
      {o.next && (
        <Card>
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-2"
            style={{
              color: `var(--cobalt)`,
            }}
          >
            Closest to earning
          </div>
          <div
            className="ss-display text-sm font-semibold mb-1"
            style={{
              color: `var(--ink)`,
            }}
          >
            {o.next.title}
          </div>
          <div className="flex items-center gap-2.5">
            <div
              className="flex-1 h-1.5 rounded-full overflow-hidden"
              style={{
                background: `var(--ring-track)`,
              }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${o.next.progressPct}%`,
                  background: `var(--cobalt)`,
                }}
              />
            </div>
            <span
              className="ss-mono text-xs"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {Zl(o.next)}
            </span>
          </div>
        </Card>
      )}
      <div className="flex gap-2 overflow-x-auto ss-scroll pb-1">
        {s.map((e) => (
          <button
            key={e}
            onClick={() => i(e)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 ss-focus"
            style={{
              background: r === e ? `var(--cobalt)` : `var(--surface-alt)`,
              color: r === e ? `var(--on-accent)` : `var(--ink-soft)`,
              border: `1px solid var(--border)`,
            }}
          >
            {e}
            {e !== `All` && (
              <span
                style={{
                  opacity: 0.6,
                }}
              >
                {` `}
                {a.filter((t) => t.category === e && t.unlocked).length}/
                {a.filter((t) => t.category === e).length}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {c.map((e, n) => (
          <MilestoneCard key={e.key} m={e} earnedOn={milestoneDates[e.key]} index={n} />
        ))}
      </div>
    </div>
  );
}
export function MilestonesScreen(props) {
  let { onViewed } = props;
  useEffect(() => {
    if (onViewed) {
      onViewed();
    }
  }, []);
  let [n, r] = useState(`Insights`),
    [i, a] = useState(`Daily`),
    [o, s] = useState(`All`),
    c = useMemo(() => buildInsights(props, i), [props, i]),
    l = useMemo(() => xa(c), [c]),
    u = aa[i],
    d = {
      positive: c.filter((e) => e.status === `positive`).length,
      warning: c.filter((e) => e.status === `warning`).length,
      negative: c.filter((e) => e.status === `negative`).length,
    },
    f = [`All`, ...oa.filter((e) => c.some((t) => t.category === e))],
    p = o === `All` ? c : c.filter((e) => e.category === o);
  return n === `Milestones` ? (
    <div className="ss-fade-in space-y-6">
      <SectionHeader eyebrow="Earned, never awarded" title="Milestones" />
      <PillTabs options={[`Insights`, `Milestones`]} active={n} onChange={r} />
      <MilestonesList
        ctx={props}
        milestoneDates={props.milestoneDates}
        setMilestoneDates={props.setMilestoneDates}
      />
    </div>
  ) : (
    <div className="ss-fade-in space-y-6">
      <SectionHeader eyebrow={`Built from ${u.window} of your own data`} title="Insights" />
      <PillTabs options={[`Insights`, `Milestones`]} active={n} onChange={r} />
      <PillTabs
        options={[`Daily`, `Weekly`, `Monthly`]}
        active={i}
        onChange={(e) => {
          a(e);
          s(`All`);
        }}
      />
      <Card>
        <div className="flex items-baseline justify-between mb-3">
          <span
            className="text-sm font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {c.length}
            {` insights`}
          </span>
          <span
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {u.now}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            [`negative`, `need action`],
            [`warning`, `to watch`],
            [`positive`, `going well`],
          ].map(([e, t]) => (
            <button
              key={e}
              onClick={() => s(`All`)}
              className="rounded-xl p-3 text-left ss-focus"
              style={{
                background: `var(--surface-alt)`,
              }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span
                  className="rounded-full"
                  style={{
                    width: 7,
                    height: 7,
                    background: jl[e].color,
                  }}
                />
                <span
                  className="ss-mono text-xl font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {d[e]}
                </span>
              </div>
              <div
                className="text-xs"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {t}
              </div>
            </button>
          ))}
        </div>
      </Card>
      {i === `Monthly` && (
        <>
          <Card>
            <SectionHeader eyebrow="What went well" title="Biggest wins" />
            <div className="space-y-2">
              {l.wins.map((e, t) => (
                <div key={t} className="flex items-start gap-2.5">
                  <span
                    className="rounded-full flex-shrink-0"
                    style={{
                      width: 7,
                      height: 7,
                      background: `var(--mint)`,
                      marginTop: 6,
                    }}
                  />
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    <strong>{e.title}.</strong>
                    {` `}
                    <span
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {e.explanation}
                    </span>
                  </p>
                </div>
              ))}
              {l.wins.length === 0 && (
                <p
                  className="text-sm"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  Nothing to report yet this month — log a few days and this fills in.
                </p>
              )}
            </div>
          </Card>
          <Card>
            <SectionHeader eyebrow="Where it got harder" title="Biggest challenges" />
            <div className="space-y-2">
              {l.challenges.map((e, t) => (
                <div key={t} className="flex items-start gap-2.5">
                  <span
                    className="rounded-full flex-shrink-0"
                    style={{
                      width: 7,
                      height: 7,
                      background: jl[e.status].color,
                      marginTop: 6,
                    }}
                  />
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    <strong>{e.title}.</strong>
                    {` `}
                    <span
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {e.explanation}
                    </span>
                  </p>
                </div>
              ))}
              {l.challenges.length === 0 && (
                <p
                  className="text-sm"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  Nothing flagged this month.
                </p>
              )}
            </div>
          </Card>
          <Card>
            <SectionHeader eyebrow="Where to put your effort" title="Next month" />
            <div className="space-y-2">
              {l.recommendations.map((e, t) => (
                <div key={t} className="flex items-start gap-2.5">
                  <span
                    className="text-xs font-semibold uppercase tracking-wide flex-shrink-0"
                    style={{
                      color: `var(--cobalt)`,
                      width: 68,
                      marginTop: 2,
                    }}
                  >
                    {e.category}
                  </span>
                  <p
                    className="text-sm leading-relaxed flex-1"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.text}
                  </p>
                </div>
              ))}
              {l.recommendations.length === 0 && (
                <p
                  className="text-sm"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  Nothing pressing — keep doing what you're doing.
                </p>
              )}
            </div>
          </Card>
        </>
      )}
      <div>
        <div className="flex gap-2 overflow-x-auto ss-scroll pb-1 mb-4">
          {f.map((e) => (
            <button
              key={e}
              onClick={() => s(e)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 ss-focus"
              style={{
                background: o === e ? `var(--cobalt)` : `var(--surface-alt)`,
                color: o === e ? `var(--on-accent)` : `var(--ink-soft)`,
                border: `1px solid var(--border)`,
              }}
            >
              {e}
              {e !== `All` && (
                <span
                  style={{
                    opacity: 0.6,
                  }}
                >
                  {` `}
                  {c.filter((t) => t.category === e).length}
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {p.map((e, t) => (
            <InsightCard key={e.id} insight={e} index={t} />
          ))}
          {p.length === 0 && (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {`Nothing in this category for `}
              {u.now}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
