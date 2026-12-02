import { useEffect, useMemo, useState } from "react";
import {
  AwardIcon,
  BookmarkCheckIcon,
  BookmarkIcon,
  BookOpenIcon,
  BriefcaseIcon,
  Building2Icon,
  CalendarClockIcon,
  ChevronLeftIcon,
  ClockIcon,
  DropletsIcon,
  FlameIcon,
  HeartIcon,
  MoonIcon,
  PiggyBankIcon,
  SearchIcon,
  ShieldIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  TagIcon,
  TargetIcon,
  TrendingUpIcon,
  UsersIcon,
  UtensilsCrossedIcon,
  WalletIcon,
} from "lucide-react";
import { Card, Field, SectionHeader } from "../../components/ui.jsx";
import { is, rs } from "./calculators.js";
import { Q } from "../finance/financeLogic.js";
import { qo } from "../resources/resources.js";
import { useToast } from "../../lib/contexts.js";
const Nl = {
  wallet: WalletIcon,
  piggy: PiggyBankIcon,
  shield: ShieldIcon,
  trend: TrendingUpIcon,
  users: UsersIcon,
  home: Building2Icon,
  food: UtensilsCrossedIcon,
  tag: TagIcon,
  book: BookOpenIcon,
  target: TargetIcon,
  award: AwardIcon,
  clock: ClockIcon,
  briefcase: BriefcaseIcon,
  flame: FlameIcon,
  heart: HeartIcon,
  droplet: DropletsIcon,
  moon: MoonIcon,
  calendar: CalendarClockIcon,
  sliders: SlidersHorizontalIcon,
};
const Pl = {
  Finance: `var(--cobalt)`,
  Academics: `var(--mint)`,
  Career: `var(--amber)`,
  Health: `var(--coral)`,
  Lifestyle: `var(--skyblue)`,
  Utilities: `var(--ink-soft)`,
};
function CalculatorInput({ spec, value, onChange, units }) {
  let i = (
    <div className="flex items-baseline justify-between gap-2 mb-1.5">
      <span
        className="text-xs font-semibold"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        {spec.label}
      </span>
      {spec.type === `slider` && (
        <span
          className="ss-mono text-xs font-semibold"
          style={{
            color: `var(--ink)`,
          }}
        >
          {value}
          {spec.unit || ``}
        </span>
      )}
    </div>
  );
  if (spec.type === `slider`) {
    return (
      <div className="mb-4">
        {i}
        <input
          type="range"
          className="ss-range"
          min={spec.min}
          max={spec.max}
          step={spec.step || 1}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
        />
      </div>
    );
  }
  if (spec.type === `select` || spec.type === `unit`) {
    let i = spec.type === `unit` ? units : spec.options;
    return (
      <Field label={spec.label}>
        <select className="ss-input" value={value} onChange={(e) => onChange(e.target.value)}>
          {(i || []).map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>
      </Field>
    );
  }
  return spec.type === `date` ? (
    <Field label={spec.label}>
      <input
        className="ss-input"
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  ) : spec.type === `time` ? (
    <Field label={spec.label}>
      <input
        className="ss-input"
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  ) : (
    <Field label={spec.unit ? `${spec.label} (${spec.unit})` : spec.label}>
      <input
        className="ss-input ss-mono"
        inputMode="decimal"
        value={value}
        onChange={(e) => {
          let t = e.target.value.replace(/[^\d.-]/g, ``);
          onChange(t === `` ? `` : parseFloat(t));
        }}
      />
    </Field>
  );
}
function ResultRing({ pct, label, color }) {
  let r = 2 * Math.PI * 53,
    i = Math.max(0, Math.min(100, pct || 0));
  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg width={116} height={116}>
        <circle
          cx={116 / 2}
          cy={116 / 2}
          r={53}
          fill="none"
          stroke="var(--ring-track)"
          strokeWidth={10}
        />
        <circle
          cx={116 / 2}
          cy={116 / 2}
          r={53}
          fill="none"
          stroke={color}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={r}
          strokeDashoffset={r - (i / 100) * r}
          transform={`rotate(-90 ${116 / 2} ${116 / 2})`}
          style={{
            transition: `stroke-dashoffset .5s ease`,
          }}
        />
        <text
          x="50%"
          y="52%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="ss-mono"
          style={{
            fill: `var(--ink)`,
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          {Math.round(i)}%
        </text>
      </svg>
      {label && (
        <span
          className="text-xs text-center"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
function CalculatorDetail({ calc, ctx, onOpen, onBack, favourite, onToggleFavourite }) {
  let o = useToast(),
    s = Pl[calc.category],
    CComponent = Nl[calc.icon] || SlidersHorizontalIcon,
    [l, u] = useState(() =>
      Object.fromEntries(
        calc.inputs.map((e) => [
          e.key,
          e.prefill ? e.prefill(ctx) : e.type === `number` || e.type === `slider` ? 0 : ``,
        ]),
      ),
    ),
    d = calc.unitsFor ? calc.unitsFor(l) : null;
  useEffect(() => {
    if (d) {
      u((t) => {
        let n = {
          ...t,
        };
        calc.inputs
          .filter((e) => e.type === `unit`)
          .forEach((e, t) => {
            if (!d.includes(n[e.key])) {
              n[e.key] = d[Math.min(t, d.length - 1)];
            }
          });
        return n;
      });
    }
  }, [d && d.join(`|`)]);
  let f = useMemo(() => {
    try {
      let n = Object.fromEntries(Object.entries(l).map(([e, t]) => [e, t === `` ? 0 : t]));
      return calc.compute(n, ctx);
    } catch {
      return null;
    }
  }, [l, calc, ctx]);
  return (
    <div className="ss-fade-in space-y-5">
      <div className="flex items-center justify-between gap-2">
        <button
          className="flex items-center gap-1 text-sm font-semibold ss-focus"
          style={{
            color: `var(--ink-soft)`,
          }}
          onClick={onBack}
        >
          <ChevronLeftIcon size={16} />
          {` All tools`}
        </button>
        <button
          onClick={onToggleFavourite}
          title={favourite ? `Remove from favourites` : `Add to favourites`}
          className="ss-icon-btn ss-focus rounded-full p-2"
          style={{
            color: favourite ? `var(--amber)` : `var(--ink-faint)`,
          }}
        >
          {favourite ? <BookmarkCheckIcon size={16} /> : <BookmarkIcon size={16} />}
        </button>
      </div>
      <div className="flex items-start gap-3">
        <div
          className="rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{
            width: 42,
            height: 42,
            background: `var(--surface-alt)`,
          }}
        >
          <CComponent
            size={20}
            style={{
              color: s,
            }}
          />
        </div>
        <div>
          <h2
            className="ss-display text-xl font-semibold leading-tight"
            style={{
              color: `var(--ink)`,
            }}
          >
            {calc.name}
          </h2>
          <p
            className="text-sm mt-0.5 leading-relaxed"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {calc.description}
          </p>
        </div>
      </div>
      {f && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-center gap-5">
            <div className="flex-1 min-w-0">
              <div
                className="ss-mono font-semibold leading-none"
                style={{
                  color: `var(--ink)`,
                  fontSize: 38,
                  letterSpacing: `-0.02em`,
                }}
              >
                {f.headline.value}
              </div>
              <div
                className="text-sm font-semibold mt-1.5"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {f.headline.label}
              </div>
              {f.headline.sub && (
                <div
                  className="text-xs mt-0.5"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {f.headline.sub}
                </div>
              )}
            </div>
            {f.ring && (
              <div className="flex-shrink-0">
                <ResultRing pct={f.ring.pct} label={null} color={s} />
              </div>
            )}
          </div>
          {f.ring?.label && (
            <div
              className="text-xs mt-2"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {f.ring.label}
            </div>
          )}
        </Card>
      )}
      <Card>
        <div
          className="text-xs font-semibold uppercase tracking-wide mb-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Your numbers
        </div>
        {calc.inputs.map((e) => (
          <CalculatorInput
            key={e.key}
            spec={e}
            units={d}
            value={l[e.key]}
            onChange={(t) =>
              u((n) => ({
                ...n,
                [e.key]: t,
              }))
            }
          />
        ))}
      </Card>
      {f?.bars?.length > 0 && (
        <Card>
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-3"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Breakdown
          </div>
          <div className="space-y-2.5">
            {f.bars.map((e) => (
              <div key={e.label}>
                <div className="flex items-baseline justify-between mb-1">
                  <span
                    className="text-xs"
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
                    {e.value}
                  </span>
                </div>
                <div
                  className="h-2 rounded-full overflow-hidden"
                  style={{
                    background: `var(--ring-track)`,
                  }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(0, Math.min(100, e.pct))}%`,
                      background: e.color,
                      transition: `width .45s ease`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
      {f?.rows?.length > 0 && (
        <Card>
          <div className="space-y-0">
            {f.rows.map((e, t) => (
              <div
                key={t}
                className="flex items-center justify-between gap-3 py-2.5 border-b last:border-b-0"
                style={{
                  borderColor: `var(--border)`,
                }}
              >
                <span
                  className="text-sm"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {e.label}
                </span>
                <span
                  className="ss-mono text-sm font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.value}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
      {f?.explanation && (
        <Card>
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-1.5"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            What this means
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{
              color: `var(--ink)`,
            }}
          >
            {f.explanation}
          </p>
        </Card>
      )}
      {f?.recommendation && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="rounded-full p-2 flex-shrink-0"
              style={{
                background: `var(--surface)`,
              }}
            >
              <SparklesIcon
                size={15}
                style={{
                  color: `var(--cobalt)`,
                }}
              />
            </div>
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-1"
                style={{
                  color: `var(--cobalt)`,
                }}
              >
                What to do about it
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {f.recommendation}
              </p>
            </div>
          </div>
        </Card>
      )}
      {f?.improve?.length > 0 && (
        <Card>
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-2"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Worth knowing
          </div>
          <div className="space-y-1.5">
            {f.improve.map((e, t) => (
              <div key={t} className="flex items-start gap-2.5">
                <span
                  className="rounded-full flex-shrink-0"
                  style={{
                    width: 5,
                    height: 5,
                    background: `var(--ink-faint)`,
                    marginTop: 7,
                  }}
                />
                <span
                  className="text-xs leading-relaxed"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {e}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
      {f?.action && (
        <button
          className="ss-btn-primary w-full ss-focus"
          onClick={() => {
            f.action.apply(ctx);
            o(`Saved to your app`, {
              tone: `success`,
            });
          }}
        >
          {f.action.label}
        </button>
      )}
      {calc.related?.length > 0 && (
        <div>
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-2"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Related tools
          </div>
          <div className="flex gap-2 flex-wrap">
            {calc.related
              .map((e) => is(e))
              .filter(Boolean)
              .map((e) => (
                <button
                  key={e.id}
                  onClick={() => onOpen(e.id)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold ss-focus"
                  style={{
                    background: `var(--surface-alt)`,
                    color: `var(--ink-soft)`,
                    border: `1px solid var(--border)`,
                  }}
                >
                  {e.name}
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
function CalculatorCard({ calc: e, favourite: t, onOpen: n }) {
  let RComponent = Nl[e.icon] || SlidersHorizontalIcon,
    i = Pl[e.category];
  return (
    <Card hover={true} className="cursor-pointer flex items-start gap-3" onClick={n}>
      <div
        className="rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          width: 34,
          height: 34,
          background: `var(--surface-alt)`,
        }}
      >
        <RComponent
          size={16}
          style={{
            color: i,
          }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <span
            className="ss-display text-sm font-semibold leading-snug"
            style={{
              color: `var(--ink)`,
            }}
          >
            {e.name}
          </span>
          {t && (
            <BookmarkCheckIcon
              size={13}
              className="flex-shrink-0 mt-0.5"
              style={{
                color: `var(--amber)`,
              }}
            />
          )}
        </div>
        <p
          className="text-xs leading-relaxed mt-0.5"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {e.description}
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <span
            className="text-[11px]"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {e.category}
          </span>
          <span
            className="text-[11px]"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            ·
          </span>
          <span
            className="text-[11px]"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {e.time}
          </span>
        </div>
      </div>
    </Card>
  );
}
export function CalculatorsScreen(props) {
  let { toolkit, setToolkit } = props,
    [r, i] = useState(null),
    [a, o] = useState(``),
    [s, c] = useState(`All`),
    l = toolkit.favourites || [],
    u = toolkit.recent || [],
    d = (e) => {
      i(e);
      setToolkit((t) => ({
        ...t,
        recent: [e, ...(t.recent || []).filter((t) => t !== e)].slice(0, 6),
      }));
    },
    f = (e) =>
      setToolkit((t) => ({
        ...t,
        favourites: (t.favourites || []).includes(e)
          ? t.favourites.filter((t) => t !== e)
          : [...(t.favourites || []), e],
      })),
    p = useMemo(() => {
      let e = a.trim().toLowerCase(),
        t = rs;
      if (qo.includes(s)) {
        t = t.filter((e) => e.category === s);
      } else {
        if (s === `Favourites`) {
          t = t.filter((e) => l.includes(e.id));
        }
      }
      if (e) {
        t = t.filter((t) => `${t.name} ${t.description} ${t.category}`.toLowerCase().includes(e));
      }
      return t;
    }, [s, a, l]),
    m = r ? is(r) : null;
  if (m) {
    return (
      <CalculatorDetail
        key={m.id}
        calc={m}
        ctx={props}
        onOpen={d}
        onBack={() => i(null)}
        favourite={l.includes(m.id)}
        onToggleFavourite={() => f(m.id)}
      />
    );
  }
  let h = [
      props.remaining <= 0 ? `safe-daily` : null,
      (props.daysToNextDeadline ?? 99) <= 14 ? `workload` : null,
      (props.sleepAvg7 ?? 8) < (props.sleepGoal || 8) - 1 ? `sleep-debt` : null,
      (props.weeklySessions ?? 0) < 3 ? `calories` : null,
      `required-grade`,
    ]
      .filter(Boolean)
      .filter((e, t, n) => n.indexOf(e) === t)
      .slice(0, 3),
    g = a.trim() || s !== `All`;
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow="Every tool in one place" title="Advanced Calculator" />
      <p
        className="text-sm -mt-3"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        {rs.length}
        {` tools that answer a question rather than just returning a number. Everything you'd otherwise open a browser tab for.`}
      </p>
      <div className="relative">
        <SearchIcon
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            color: `var(--ink-faint)`,
          }}
        />
        <input
          className="ss-input"
          style={{
            paddingLeft: 34,
          }}
          placeholder="Search tools..."
          value={a}
          onChange={(e) => o(e.target.value)}
        />
      </div>
      <div className="flex gap-2 overflow-x-auto ss-scroll pb-1">
        {[`All`, ...qo, `Favourites`].map((e) => (
          <button
            key={e}
            onClick={() => c(e)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 ss-focus"
            style={{
              background: s === e ? `var(--cobalt)` : `var(--surface-alt)`,
              color: s === e ? `var(--on-accent)` : `var(--ink-soft)`,
              border: `1px solid var(--border)`,
            }}
          >
            {e}
          </button>
        ))}
      </div>
      {g ? (
        <div className="space-y-3">
          {p.map((e) => (
            <CalculatorCard
              key={e.id}
              calc={e}
              favourite={l.includes(e.id)}
              onOpen={() => d(e.id)}
            />
          ))}
          {p.length === 0 && (
            <Card className="text-center py-8">
              <SearchIcon
                size={24}
                className="mx-auto mb-2"
                style={{
                  color: `var(--ink-faint)`,
                }}
              />
              <p
                className="text-sm"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {a.trim() ? `Nothing matches "${a.trim()}".` : `Nothing saved to favourites yet.`}
              </p>
            </Card>
          )}
        </div>
      ) : (
        <>
          {u.length > 0 && (
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-2"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Recently used
              </div>
              <div className="space-y-3">
                {u
                  .map((e) => is(e))
                  .filter(Boolean)
                  .map((e) => (
                    <CalculatorCard
                      key={e.id}
                      calc={e}
                      favourite={l.includes(e.id)}
                      onOpen={() => d(e.id)}
                    />
                  ))}
              </div>
            </div>
          )}
          {l.length > 0 && (
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-2"
                style={{
                  color: `var(--amber)`,
                }}
              >
                Favourites
              </div>
              <div className="space-y-3">
                {l
                  .map((e) => is(e))
                  .filter(Boolean)
                  .map((e) => (
                    <CalculatorCard key={e.id} calc={e} favourite={true} onOpen={() => d(e.id)} />
                  ))}
              </div>
            </div>
          )}
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--cobalt)`,
              }}
            >
              Recommended for you
            </div>
            <p
              className="text-xs mb-2"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Picked from where your own numbers are right now.
            </p>
            <div className="space-y-3">
              {h
                .map((e) => is(e))
                .filter(Boolean)
                .map((e) => (
                  <CalculatorCard
                    key={e.id}
                    calc={e}
                    favourite={l.includes(e.id)}
                    onOpen={() => d(e.id)}
                  />
                ))}
            </div>
          </div>
          {qo.map((e) => (
            <div key={e}>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-2"
                style={{
                  color: Pl[e],
                }}
              >
                {e}
              </div>
              <div className="space-y-3">
                {rs
                  .filter((t) => t.category === e)
                  .map((e) => (
                    <CalculatorCard
                      key={e.id}
                      calc={e}
                      favourite={l.includes(e.id)}
                      onOpen={() => d(e.id)}
                    />
                  ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
