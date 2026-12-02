import { useState } from "react";
import { ChevronRightIcon } from "lucide-react";
import { CircularProgress } from "../../components/CircularProgress.jsx";
import { highlightNumbers } from "../../components/highlightNumbers.jsx";
import { Badge, Card, PillTabs, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { Kn } from "../priorities/priorityEngine.js";
export function StudyPlannerScreen({ ranked, onOpen }) {
  let [n, r] = useState(`Priorities`),
    i = Math.min(100, Math.round((ranked.weekHours / ranked.capacity) * 100));
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow="Ranked, not listed" title="Study planner" />
      <Card
        style={{
          background: ranked.overloaded ? `var(--amber-soft)` : Q,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-center gap-3 mb-2">
          <CircularProgress
            pct={i}
            size={54}
            stroke={6}
            color={ranked.overloaded ? `var(--amber)` : `var(--mint)`}
          />
          <div className="flex-1 min-w-0">
            <div
              className="ss-display text-lg font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {ranked.weekHours}h due this week
            </div>
            <p
              className="text-xs"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {`against roughly `}
              {ranked.capacity}h of realistic study time
            </p>
          </div>
        </div>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: `var(--ink)`,
          }}
        >
          {ranked.overloaded
            ? `That's more than fits. Something has to give, and choosing what beats finding out — the ranking below is in the order it would cost you least.`
            : ranked.behind
              ? `${ranked.behind} piece${ranked.behind === 1 ? `` : `s`} of work need starting today, but the week fits.`
              : `The week fits. Working down this order keeps it that way.`}
        </p>
      </Card>
      <PillTabs options={[`Priorities`, `This week`]} active={n} onChange={r} />
      {n === `Priorities` ? (
        <div className="space-y-2">
          {ranked.tasks.length ? (
            ranked.tasks.map((e, n) => {
              let r = Kn[e.priority];
              return (
                <Card
                  key={e.id}
                  className="ss-fade-in"
                  style={{
                    animationDelay: `${Math.min(n, 8) * 40}ms`,
                    borderLeft: `3px solid var(--${r.color})`,
                  }}
                >
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <div className="min-w-0">
                      <div
                        className="ss-display text-base font-semibold leading-snug"
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        {e.title}
                      </div>
                      <div
                        className="text-xs mt-0.5"
                        style={{
                          color: `var(--ink-faint)`,
                        }}
                      >
                        {e.module}
                        {e.weighting ? ` · ${e.weighting}% of the module` : ``}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <Badge
                        color={`var(--${r.color})`}
                        bg={
                          r.color === `ink-faint` ? `var(--surface-alt)` : `var(--${r.color}-soft)`
                        }
                      >
                        {e.priority}
                      </Badge>
                      <div
                        className="ss-mono text-sm font-semibold mt-1"
                        style={{
                          color: `var(--${r.color})`,
                        }}
                      >
                        {e.days < 0
                          ? `${Math.abs(e.days)}d late`
                          : e.days === 0
                            ? `Today`
                            : `${e.days}d`}
                      </div>
                      <div
                        className="text-xs"
                        style={{
                          color: `var(--ink-faint)`,
                        }}
                      >
                        {r.note}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="flex-1 h-1.5 rounded-full overflow-hidden"
                      style={{
                        background: `var(--ring-track)`,
                      }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${e.pct}%`,
                          background: `var(--${r.color})`,
                          transition: `width .4s ease`,
                        }}
                      />
                    </div>
                    <span
                      className="ss-mono text-xs"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {e.pct}% · ~{e.hours}h left
                    </span>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: `var(--ink-soft)`,
                    }}
                  >
                    <b
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      Why here:
                    </b>
                    {` `}
                    {highlightNumbers(e.reasons.join(`, `) || `no pressure on it yet`)}.
                  </p>
                  {e.nextStage && (
                    <p
                      className="text-sm mt-1"
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      <b
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        Next:
                      </b>
                      {` the `}
                      {e.nextStage.toLowerCase()}
                      {` stage.`}
                    </p>
                  )}
                  <button
                    className="ss-btn-ghost text-sm mt-2.5 ss-focus flex items-center gap-1.5"
                    onClick={() =>
                      onOpen({
                        tab: `academics`,
                        section: `Assignments`,
                        focusId: e.id,
                      })
                    }
                  >
                    {`Open `}
                    <ChevronRightIcon size={14} />
                  </button>
                </Card>
              );
            })
          ) : (
            <Card>
              <p
                className="text-sm"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Nothing outstanding. Genuinely nothing.
              </p>
            </Card>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {ranked.plan.days.map((e) => (
            <Card key={e.date}>
              <div className="flex items-center justify-between mb-2">
                <span
                  className="ss-display text-sm font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {new Date(e.date).toLocaleDateString(`en-GB`, {
                    weekday: `long`,
                    day: `numeric`,
                    month: `short`,
                  })}
                </span>
                <span
                  className="ss-mono text-xs"
                  style={{
                    color: e.hours >= 3 ? `var(--amber)` : `var(--ink-faint)`,
                  }}
                >
                  {e.hours}h
                </span>
              </div>
              {e.slots.length ? (
                <div className="space-y-1.5">
                  {e.slots.map((e, t) => (
                    <div
                      key={t}
                      className="flex items-center gap-2.5 rounded-lg p-2.5"
                      style={{
                        background: `var(--surface-alt)`,
                      }}
                    >
                      <span
                        className="rounded-full flex-shrink-0"
                        style={{
                          width: 6,
                          height: 6,
                          background: `var(--${Kn[e.priority].color})`,
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <div
                          className="text-sm truncate"
                          style={{
                            color: `var(--ink)`,
                          }}
                        >
                          {e.title}
                        </div>
                        {e.stage && (
                          <div
                            className="text-xs"
                            style={{
                              color: `var(--ink-faint)`,
                            }}
                          >
                            {e.stage}
                            {` stage`}
                          </div>
                        )}
                      </div>
                      <span
                        className="ss-mono text-xs flex-shrink-0"
                        style={{
                          color: `var(--ink-soft)`,
                        }}
                      >
                        {e.hours}h
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p
                  className="text-sm"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  Clear.
                </p>
              )}
            </Card>
          ))}
          {ranked.plan.unplaced.length > 0 && (
            <Card
              style={{
                background: `var(--coral-soft)`,
                borderColor: `transparent`,
              }}
            >
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                <b>
                  {ranked.plan.unplaced.length}
                  {` `}
                  {ranked.plan.unplaced.length === 1 ? `piece` : `pieces`}
                  {` won't fit`}
                </b>
                {` in seven days at three hours a day: `}
                {ranked.plan.unplaced.map((e) => e.title).join(`, `)}. Either the hours go up or
                something gets a shorter answer — but decide which now rather than at 2am.
              </p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
