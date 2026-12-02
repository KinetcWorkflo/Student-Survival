import { useMemo, useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { Badge, Card, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { computeLifestyleProgress } from "./lifestyleProgress.js";
function TrendBars({ level, color }) {
  return (
    <div className="flex items-end gap-[3px]" title={`${level} of 4`}>
      {[0, 1, 2, 3].map((n) => (
        <span
          key={n}
          className="rounded-sm"
          style={{
            width: 4,
            height: 7 + n * 3,
            background: n < level ? color : `var(--ring-track)`,
            transition: `background .3s ease`,
          }}
        />
      ))}
    </div>
  );
}
const Ol = {
  improving: {
    label: `Improving`,
    color: `var(--mint)`,
  },
  holding: {
    label: `Holding`,
    color: `var(--ink-faint)`,
  },
  slipping: {
    label: `Slipping`,
    color: `var(--amber)`,
  },
};
function AreaProgressCard({ area, goTo, index }) {
  let [r, i] = useState(false),
    a = area.direction ? Ol[area.direction] : null;
  return (
    <Card
      className="ss-fade-in"
      style={{
        animationDelay: `${index * 40}ms`,
      }}
    >
      <button className="w-full text-left ss-focus rounded-lg" onClick={() => i((e) => !e)}>
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <span
            className="ss-display text-sm font-semibold flex items-center gap-2 min-w-0"
            style={{
              color: `var(--ink)`,
            }}
          >
            {area.label}
            {area.offSeason && (
              <Badge color="var(--ink-faint)" bg="var(--surface-alt)">
                Out of season
              </Badge>
            )}
          </span>
          <div className="flex items-center gap-2.5">
            <span
              className="text-sm font-semibold"
              style={{
                color: area.offSeason ? `var(--ink-faint)` : area.color,
              }}
            >
              {area.status}
            </span>
            <TrendBars level={area.strength} color={area.color} />
            <ChevronDownIcon
              size={15}
              style={{
                color: `var(--ink-faint)`,
                transform: r ? `rotate(180deg)` : `none`,
                transition: `transform .2s ease`,
              }}
            />
          </div>
        </div>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {area.why}
        </p>
        {a && (
          <div
            className="text-xs font-semibold mt-1.5"
            style={{
              color: a.color,
            }}
          >
            {a.label}
            {` on the last fortnight`}
          </div>
        )}
      </button>
      {r && (
        <div
          className="mt-3 pt-3 border-t space-y-3 ss-fade-in"
          style={{
            borderColor: `var(--border)`,
          }}
        >
          <div className="space-y-1.5">
            {area.signals.map((e) => (
              <div key={e.label} className="flex items-center justify-between gap-3">
                <span
                  className="text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {e.label}
                </span>
                <span
                  className="ss-mono text-xs font-semibold flex items-center gap-1.5"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  <span
                    className="rounded-full"
                    style={{
                      width: 6,
                      height: 6,
                      background: e.ok ? `var(--mint)` : `var(--amber)`,
                    }}
                  />
                  {e.value}
                </span>
              </div>
            ))}
          </div>
          <div
            className="rounded-xl p-3"
            style={{
              background: `var(--surface-alt)`,
            }}
          >
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--cobalt)`,
              }}
            >
              Next improvement
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink)`,
              }}
            >
              {area.next}
            </p>
          </div>
          <button className="ss-btn-ghost w-full text-sm ss-focus" onClick={() => goTo(area.tab)}>
            {`Open `}
            {area.label}
          </button>
        </div>
      )}
    </Card>
  );
}
export function LifestyleProgressScreen(props) {
  let { goTo: t } = props,
    { areas, headline } = useMemo(() => computeLifestyleProgress(props), [props]);
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow="How am I doing?" title="Lifestyle Progress" />
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <p
          className="text-sm leading-relaxed"
          style={{
            color: `var(--ink)`,
          }}
        >
          {headline}
        </p>
      </Card>
      <div className="space-y-3">
        {areas.map((e, n) => (
          <AreaProgressCard key={e.key} area={e} goTo={t} index={n} />
        ))}
      </div>
      <p
        className="text-xs text-center leading-relaxed"
        style={{
          color: `var(--ink-faint)`,
        }}
      >
        No points and no levels — a status, why it has that status, and one thing that would move
        it.
      </p>
    </div>
  );
}
