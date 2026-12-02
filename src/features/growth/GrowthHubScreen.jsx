import { useState } from "react";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  MoonIcon,
  SunIcon,
  SunriseIcon,
  TrophyIcon,
} from "lucide-react";
import { CircularProgress } from "../../components/CircularProgress.jsx";
import { highlightNumbers } from "../../components/highlightNumbers.jsx";
import { Card, PillTabs, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { ai, ii, oi, ri, si, ui } from "./growthData.js";
import { di, hi, pi } from "./routines.js";
import { $ } from "../health/ExercisePlan.jsx";
import { useToast } from "../../lib/contexts.js";
import { formatLongDate } from "../../lib/dates.js";
export function GrowthHubScreen({
  phase,
  ctx,
  challengeState,
  setChallengeState,
  skillsDone,
  setSkillsDone,
  routineSlots,
  setRoutineSlots,
  routineTemplate,
  setRoutineTemplate,
  goTo,
}) {
  let d = useToast(),
    [f, p] = useState(`Challenges`);
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow={`Built for ${phase.label.toLowerCase()}`} title="Growth Hub" />
      <PillTabs options={[`Challenges`, `Life Skills`, `Routine`]} active={f} onChange={p} />
      {f === `Challenges` && (
        <ChallengesPanel
          phase={phase}
          ctx={ctx}
          state={challengeState}
          setState={setChallengeState}
          toast={d}
        />
      )}
      {f === `Life Skills` && (
        <SkillsPanel
          phase={phase}
          done={skillsDone}
          setDone={setSkillsDone}
          goTo={goTo}
          toast={d}
        />
      )}
      {f === `Routine` && (
        <DayTypePanel
          phase={phase}
          ctx={ctx}
          slots={routineSlots}
          setSlots={setRoutineSlots}
          template={routineTemplate}
          setTemplate={setRoutineTemplate}
          goTo={goTo}
        />
      )}
    </div>
  );
}
function ChallengesPanel({ phase: e, ctx: t, state, setState, toast }) {
  let a = (state.active || []).map((e) => si(t, e)).filter(Boolean),
    o = ai(e, state),
    s = oi(t, e),
    c = (state.active || []).some((e) => e.key === s?.key),
    l = (state.completed || []).some((e) => e.key === s?.key),
    u = (e) => {
      setState((n) => ({
        ...n,
        active: [
          ...(n.active || []),
          {
            key: e.key,
            startedAt: $,
            baseline: e.baseline ? e.baseline(t) : null,
          },
        ],
      }));
      toast(`Started: ${e.title}`, {
        tone: `success`,
      });
    },
    d = (e, t) => {
      setState((n) => ({
        active: (n.active || []).filter((t) => t.key !== e),
        completed: t
          ? [
              ...(n.completed || []),
              {
                key: e,
                at: $,
              },
            ]
          : n.completed || [],
      }));
      toast(t ? `Challenge banked` : `Challenge dropped`);
    };
  return (
    <div className="space-y-5">
      {s && !c && !l && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <TrophyIcon
              size={15}
              style={{
                color: `var(--cobalt)`,
              }}
            />
            <span
              className="text-xs font-semibold uppercase tracking-wide"
              style={{
                color: `var(--cobalt)`,
              }}
            >
              This month's challenge
            </span>
          </div>
          <div
            className="ss-display text-lg font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {s.title}
          </div>
          <p
            className="text-sm leading-relaxed mt-1"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {s.why}
          </p>
          <button className="ss-btn-primary w-full mt-3 ss-focus" onClick={() => u(s)}>
            Start it
          </button>
        </Card>
      )}
      {a.length > 0 && (
        <div className="space-y-2">
          <SectionHeader eyebrow="Running now" title={`${a.length} on the go`} />
          {a.map((e) => (
            <Card key={e.key}>
              <div className="flex items-start gap-3">
                <CircularProgress
                  pct={e.pct}
                  size={50}
                  stroke={5}
                  color={
                    e.failed
                      ? `var(--coral)`
                      : e.done
                        ? `var(--mint)`
                        : ri[e.area]?.color || `var(--cobalt)`
                  }
                >
                  <span className="ss-mono text-[11px] font-semibold">
                    {e.dayN}/{e.days}
                  </span>
                </CircularProgress>
                <div className="flex-1 min-w-0">
                  <div
                    className="ss-display text-base font-semibold leading-snug"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.title}
                  </div>
                  <p
                    className="text-sm mt-0.5"
                    style={{
                      color: `var(--ink-soft)`,
                    }}
                  >
                    {highlightNumbers(e.note)}
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{
                      color: e.failed ? `var(--coral)` : `var(--ink-faint)`,
                    }}
                  >
                    {e.failed
                      ? `Past the limit — worth restarting rather than pretending.`
                      : e.done
                        ? `Target hit.`
                        : `${e.daysLeft} day${e.daysLeft === 1 ? `` : `s`} left.`}
                  </p>
                  <div className="flex gap-2 mt-2.5">
                    {e.done && (
                      <button
                        className="ss-btn-primary text-sm ss-focus"
                        style={{
                          background: `var(--mint)`,
                        }}
                        onClick={() => d(e.key, true)}
                      >
                        Bank it
                      </button>
                    )}
                    <button
                      className="ss-btn-ghost text-sm ss-focus"
                      onClick={() => d(e.key, false)}
                    >
                      Drop
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <div className="space-y-2">
        <SectionHeader eyebrow="Suited to this phase" title="Worth starting" />
        {o.length === 0 ? (
          <Card>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {`You've started or finished every challenge built for `}
              {e.label.toLowerCase()}. More appear when the phase changes — which the app will do on
              its own.
            </p>
          </Card>
        ) : (
          o.map((e) => (
            <Card key={e.key}>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="rounded-full"
                  style={{
                    width: 6,
                    height: 6,
                    background: ri[e.area]?.color,
                  }}
                />
                <span
                  className="text-xs font-semibold uppercase tracking-wide"
                  style={{
                    color: ri[e.area]?.color,
                  }}
                >
                  {e.area}
                  {` · `}
                  {e.days}
                  {` days`}
                </span>
              </div>
              <div
                className="ss-display text-base font-semibold leading-snug"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e.title}
              </div>
              <p
                className="text-sm leading-relaxed mt-1"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {e.why}
              </p>
              <p
                className="text-sm leading-relaxed mt-1.5"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {highlightNumbers(e.payoff)}
              </p>
              <button
                className="ss-btn-ghost text-sm mt-2.5 ss-focus flex items-center gap-1.5"
                onClick={() => u(e)}
              >
                {`Start `}
                <ChevronRightIcon size={14} />
              </button>
            </Card>
          ))
        )}
      </div>
      {(state.completed || []).length > 0 && (
        <Card>
          <SectionHeader eyebrow="Banked" title={`${state.completed.length} finished`} />
          <div className="space-y-1">
            {state.completed.map((e) => {
              let t = ii.find((t) => t.key === e.key);
              return (
                <div key={e.key} className="flex items-center gap-2.5 py-1.5">
                  <CheckIcon
                    size={14}
                    style={{
                      color: `var(--mint)`,
                    }}
                  />
                  <span
                    className="text-sm flex-1 min-w-0"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {t?.title || e.key}
                  </span>
                  <span
                    className="text-xs ss-mono"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {formatLongDate(e.at)}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      )}
      <p
        className="text-[11px] leading-snug px-1"
        style={{
          color: `var(--ink-faint)`,
        }}
      >
        Every challenge here is checked against the transactions, savings goals and logs you already
        keep. Nothing asks you to tick a box you could tick dishonestly.
      </p>
    </div>
  );
}
function SkillsPanel({ phase: e, done, setDone, goTo: r, toast: i }) {
  let { inPhase, rest, doneSet } = ui(e, done),
    [c, l] = useState(false),
    u = (e, t) => {
      setDone((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e]));
      if (!doneSet.has(e)) {
        i(`Ticked off: ${t}`, {
          tone: `success`,
        });
      }
    },
    d = inPhase.filter((e) => doneSet.has(e.key)).length;
  return (
    <div className="space-y-5">
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-center gap-3">
          <CircularProgress
            pct={inPhase.length ? Math.round((d / inPhase.length) * 100) : 0}
            size={54}
            stroke={6}
            color="var(--mint)"
          />
          <div className="flex-1 min-w-0">
            <div
              className="ss-display text-lg font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {d}
              {` of `}
              {inPhase.length}
              {` for right now`}
            </div>
            <p
              className="text-xs leading-snug"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {`The practical things nobody teaches you, filtered to the ones `}
              {e.label.toLowerCase()}
              {` is actually the time for.`}
            </p>
          </div>
        </div>
      </Card>
      <div className="space-y-2">
        {inPhase.map((e) => (
          <SkillRow
            key={e.key}
            skill={e}
            done={doneSet.has(e.key)}
            onToggle={() => u(e.key, e.title)}
            goTo={r}
          />
        ))}
      </div>
      <button
        className="ss-btn-ghost w-full text-sm ss-focus flex items-center justify-center gap-1.5"
        onClick={() => l((e) => !e)}
      >
        {c ? `Hide` : `Show the other ${rest.length}`}
        {` `}
        <ChevronDownIcon
          size={14}
          style={{
            transform: c ? `rotate(180deg)` : `none`,
            transition: `transform .15s ease`,
          }}
        />
      </button>
      {c && (
        <div className="space-y-2">
          <p
            className="text-[11px] leading-snug px-1"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Still useful, just not what this phase is for. They move up on their own when the phase
            changes.
          </p>
          {rest.map((e) => (
            <SkillRow
              key={e.key}
              skill={e}
              done={doneSet.has(e.key)}
              onToggle={() => u(e.key, e.title)}
              goTo={r}
              muted={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
function SkillRow({ skill, done: t, onToggle, goTo: r, muted }) {
  let [a, o] = useState(false);
  return (
    <Card
      style={{
        opacity: t ? 0.6 : muted ? 0.85 : 1,
      }}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={onToggle}
          aria-pressed={t}
          aria-label={`${t ? `Undo` : `Done`}: ${skill.title}`}
          className={`ss-check w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ss-focus ${t ? `ss-pop` : ``}`}
          style={{
            background: t ? `var(--mint)` : `var(--surface-alt)`,
            border: `1px solid var(--border)`,
          }}
        >
          {t && <CheckIcon size={14} color="#fff" />}
        </button>
        <div className="flex-1 min-w-0">
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-0.5"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {skill.group}
          </div>
          <button className="text-left w-full ss-focus" onClick={() => o((e) => !e)}>
            <span
              className="ss-display text-base font-semibold leading-snug block"
              style={{
                color: `var(--ink)`,
                textDecoration: t ? `line-through` : `none`,
              }}
            >
              {skill.title}
            </span>
          </button>
          {a && (
            <>
              <p
                className="text-sm leading-relaxed mt-1.5"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {skill.why}
              </p>
              <div
                className="rounded-xl p-3 mt-2"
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
                  First step
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {skill.step}
                </p>
              </div>
              {skill.tab && (
                <button
                  className="ss-btn-ghost text-sm mt-2 ss-focus flex items-center gap-1.5"
                  onClick={() => r(skill.tab, skill.section)}
                >
                  {`Open `}
                  <ChevronRightIcon size={14} />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </Card>
  );
}
function DayTypePanel({ phase: e, ctx: t, slots, setSlots, template, setTemplate, goTo: o }) {
  let s = hi(t, e, slots, template),
    c = {
      Morning: SunriseIcon,
      Daytime: SunIcon,
      Evening: MoonIcon,
    };
  return (
    <div className="space-y-5">
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <div
          className="ss-display text-lg font-semibold"
          style={{
            color: `var(--ink)`,
          }}
        >
          The shape of your day
        </div>
        <p
          className="text-sm leading-relaxed mt-1"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {highlightNumbers(s.summary)}
        </p>
        <p
          className="text-[11px] leading-snug mt-2"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          These are the habits from your Wellbeing page — this only decides where in the day they
          sit. Ticking one off still happens there, so there's only ever one record of it.
        </p>
      </Card>
      <Card>
        <SectionHeader eyebrow="Reusable shapes" title="Day type" />
        <div className="flex gap-2 overflow-x-auto ss-scroll pb-1 -mx-1 px-1">
          {pi.map((e) => (
            <button
              key={e.key}
              onClick={() => setTemplate(e.key)}
              className="px-4 py-2 rounded-full text-sm font-semibold flex-shrink-0 ss-focus"
              style={{
                background: template === e.key ? `var(--cobalt)` : `var(--surface-alt)`,
                color: template === e.key ? `var(--on-accent)` : `var(--ink-soft)`,
                border: `1px solid var(--border)`,
              }}
            >
              {e.label}
            </button>
          ))}
        </div>
        <p
          className="text-sm leading-relaxed mt-3"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {(pi.find((e) => e.key === template) || pi[0]).note}
          {template === `auto` && ` Right now that's ${e.label.toLowerCase()}.`}
        </p>
        <p
          className="text-[11px] leading-snug mt-2"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Switching day type changes the anchors below, nothing else. Your habits, their history and
          their streaks are untouched.
        </p>
      </Card>
      {s.day.map((e) => {
        let TComponent = c[e.slot];
        return (
          <Card key={e.slot}>
            <div className="flex items-center gap-2 mb-3">
              <TComponent
                size={16}
                style={{
                  color: `var(--cobalt)`,
                }}
              />
              <h3
                className="ss-display text-base font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e.slot}
              </h3>
            </div>
            {e.anchor && (
              <div
                className="rounded-xl p-3 mb-3"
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
                  {`Anchor for `}
                  {s.anchorSource.toLowerCase()}
                </div>
                <div
                  className="text-sm font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.anchor.text}
                </div>
                <p
                  className="text-sm leading-relaxed mt-0.5"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {e.anchor.why}
                </p>
              </div>
            )}
            {e.habits.length === 0 ? (
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Nothing here yet. An empty slot is information — it's usually the part of the day
                that quietly disappears.
              </p>
            ) : (
              <div className="space-y-1">
                {e.habits.map((t) => (
                  <div key={t.id} className="flex items-center gap-2.5 py-1.5">
                    <span
                      className="rounded-full flex-shrink-0"
                      style={{
                        width: 7,
                        height: 7,
                        background: t.doneToday ? `var(--mint)` : `var(--border)`,
                      }}
                    />
                    <span
                      className="text-sm flex-1 min-w-0 truncate"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {t.name}
                    </span>
                    <select
                      className="ss-input text-xs"
                      style={{
                        width: 104,
                        padding: `4px 8px`,
                      }}
                      value={slots[t.id] || e.slot}
                      onChange={(e) =>
                        setSlots((n) => ({
                          ...n,
                          [t.id]: e.target.value,
                        }))
                      }
                      aria-label={`Move ${t.name} to another part of the day`}
                    >
                      {di.map((e) => (
                        <option key={e} value={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}
          </Card>
        );
      })}
      <button
        className="ss-btn-ghost w-full text-sm ss-focus flex items-center justify-center gap-1.5"
        onClick={() => o(`health`, `Habits`)}
      >
        {`Add or change habits `}
        <ChevronRightIcon size={14} />
      </button>
    </div>
  );
}
