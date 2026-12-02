import { useMemo, useState } from "react";
import { CheckIcon, FlameIcon, PlusIcon, SmartphoneIcon } from "lucide-react";
import { Badge, Card, Field, Modal, PillTabs, SectionHeader } from "../../components/ui.jsx";
import { Ms, js } from "../../data/seed.js";
import { Q, au } from "../finance/financeLogic.js";
import { $ } from "./ExercisePlan.jsx";
import { Cd, Dd, Ed, Id, Ld, Nd, Od, Pd, Sd, bd, kd, xd } from "./habitLogic.js";
import { useToast } from "../../lib/contexts.js";
export function HabitsPanel({ habits, setHabits }) {
  let n = useToast(),
    [r, i] = useState(`Good`),
    [a, o] = useState(null),
    [s, c] = useState(null),
    l = habits.filter((e) => !e.paused),
    u = habits.filter((e) => (e.type || `good`) === `good`),
    d = habits.filter((e) => e.type === `bad`),
    f = r === `Good` ? u : d,
    p = (e) => {
      let r = xd(e);
      if (
        (setHabits((t) =>
          t.map((t) =>
            t.id === e.id
              ? {
                  ...t,
                  history: r ? bd(t).filter((e) => e !== $) : [...bd(t), $],
                  misses: Sd(t).filter((e) => e !== $),
                }
              : t,
          ),
        ),
        r)
      ) {
        return;
      }
      let i = Ed({
          ...e,
          history: [...bd(e), $],
        }),
        a = e.type === `bad` ? `avoided` : `done`;
      n(
        i === 7
          ? `${e.name} ${a} — a full week. Fantastic work.`
          : i === 30
            ? `${e.name} — 30 days. You're building something long-term now.`
            : i === 100
              ? `${e.name} — 100 days. Genuinely impressive.`
              : `${e.name} ${a} — ${i} day streak`,
        {
          tone: `default`,
        },
      );
    },
    m = (e) => {
      let r = Cd(e);
      if (
        (setHabits((t) =>
          t.map((t) =>
            t.id === e.id
              ? {
                  ...t,
                  misses: r ? Sd(t).filter((e) => e !== $) : [...Sd(t), $],
                  history: r ? bd(t) : bd(t).filter((e) => e !== $),
                }
              : t,
          ),
        ),
        r)
      ) {
        return;
      }
      let i = Dd(e);
      n(
        e.type === `bad`
          ? `Logged. The ${i} clean days before this haven't disappeared — start a new streak tomorrow.`
          : `Logged. You've hit ${i} in a row before, so you know it's possible — back to it tomorrow.`,
        {
          tone: `default`,
          duration: 5e3,
        },
      );
    },
    h = (e) =>
      o({
        name: ``,
        type: e,
      }),
    g = () => {
      let e = a.name.trim();
      if (!e) {
        n(`Give the habit a name first.`, {
          tone: `danger`,
        });
        return;
      }
      if (a.id) {
        setHabits((t) =>
          t.map((t) =>
            t.id === a.id
              ? {
                  ...t,
                  name: e,
                  type: a.type,
                }
              : t,
          ),
        );
      } else {
        setHabits((t) => [
          ...t,
          {
            id: Date.now(),
            name: e,
            type: a.type,
            paused: false,
            history: [],
            misses: [],
          },
        ]);
      }
      o(null);
    },
    v = () => {
      setHabits((e) =>
        e.map((e) =>
          e.id === a.id
            ? {
                ...e,
                paused: !e.paused,
              }
            : e,
        ),
      );
      n(a.paused ? `Habit restarted` : `Habit paused — your streak is kept`, {
        tone: `default`,
      });
      o(null);
    },
    y = useMemo(() => {
      let e = l.map((e) => ({
          h: e,
          s: Nd(e),
        })),
        t = e.filter(({ h: e, s: t }) => (e.type || `good`) === `good` && t.doneToday).length,
        n = e.filter(({ h: e, s: t }) => e.type === `bad` && t.doneToday).length,
        r = l.length ? Math.round((l.reduce((e, t) => e + kd(t, 7), 0) / (l.length * 7)) * 100) : 0,
        i = l.length
          ? Math.round((l.reduce((e, t) => e + kd(t, 30), 0) / (l.length * 30)) * 100)
          : 0;
      return {
        activeCount: l.length,
        doneToday: t,
        avoidedToday: n,
        longestCurrent: Math.max(0, ...e.map(({ s: e }) => e.streak)),
        bestStreakEver: Math.max(0, ...e.map(({ s: e }) => e.best)),
        overallConsistency: i,
        weekly: r,
        monthly: i,
      };
    }, [l]),
    b = useMemo(() => {
      let e = (e) =>
          e
            .filter((e) => !e.paused)
            .map((e) => ({
              h: e,
              pct: Od(e, 7),
            }))
            .sort((e, t) => t.pct - e.pct),
        t = e(u),
        n = e(d),
        r = u.filter((e) => !e.paused),
        i = d.filter((e) => !e.paused);
      return {
        goodDone: r.reduce((e, t) => e + kd(t, 7), 0),
        badAvoided: i.reduce((e, t) => e + kd(t, 7), 0),
        goodPct: r.length ? Math.round(t.reduce((e, t) => e + t.pct, 0) / t.length) : 0,
        badPct: i.length ? Math.round(n.reduce((e, t) => e + t.pct, 0) / n.length) : 0,
        bestGood: t[0],
        worstGood: t[t.length - 1],
        bestBad: n[0],
        worstBad: n[n.length - 1],
      };
    }, [u, d]),
    x = useMemo(() => Pd(l), [l]),
    S = Id(x),
    C = ({ label, value }) => (
      <div>
        <div
          className="ss-mono text-2xl font-semibold"
          style={{
            color: `var(--ink)`,
          }}
        >
          {value}
        </div>
        <div
          className="text-xs"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {label}
        </div>
      </div>
    );
  return (
    <div className="space-y-6">
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <SectionHeader eyebrow="Across every active habit" title="Habit score" />
        <div className="flex items-end gap-2 mb-1">
          <div
            className="ss-mono text-4xl font-semibold"
            style={{
              color: S.color,
              transition: `color .4s ease`,
            }}
          >
            {x}
          </div>
          <div
            className="text-sm mb-1.5"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            / 100
          </div>
          <div
            className="ss-badge mb-1.5 ml-1"
            style={{
              color: S.color,
              background: `var(--surface)`,
            }}
          >
            {S.label}
          </div>
        </div>
        <div
          className="h-2 rounded-full overflow-hidden mb-1"
          style={{
            background: `var(--ring-track)`,
          }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${x}%`,
              background: S.color,
              transition: `width .5s ease`,
            }}
          />
        </div>
        <p
          className="text-xs mb-4"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Weighted towards consistency over a month, so one missed day barely moves it.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <C label="active habits" value={y.activeCount} />
          <C label="done today" value={`${y.doneToday}/${u.filter((e) => !e.paused).length}`} />
          <C
            label="avoided today"
            value={`${y.avoidedToday}/${d.filter((e) => !e.paused).length}`}
          />
          <C label="longest streak now" value={`${y.longestCurrent}d`} />
          <C label="best streak ever" value={`${y.bestStreakEver}d`} />
          <C label="this week" value={`${y.weekly}%`} />
          <C label="this month" value={`${y.monthly}%`} />
          <C label="overall consistency" value={`${y.overallConsistency}%`} />
        </div>
      </Card>
      <div>
        <PillTabs options={[`Good`, `Bad`]} active={r} onChange={i} />
        <div className="space-y-3 mt-4">
          {f.map((e) => {
            let t = Nd(e),
              n = Ld(e, t),
              r = e.type === `bad`,
              i = r ? `#7A4CE1` : `var(--mint)`,
              AComponent = e.icon || (r ? SmartphoneIcon : FlameIcon);
            return (
              <Card key={e.id} className={e.paused ? `opacity-60` : ``}>
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => !e.paused && p(e)}
                    disabled={e.paused}
                    className={`ss-check w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ss-focus ${t.doneToday ? `ss-pop` : ``}`}
                    style={{
                      background: t.doneToday ? i : `var(--surface-alt)`,
                      border: `1px solid ${t.doneToday ? i : `var(--border)`}`,
                      cursor: e.paused ? `default` : `pointer`,
                    }}
                    title={
                      e.paused
                        ? `Paused`
                        : t.doneToday
                          ? `Tap to undo today`
                          : r
                            ? `Tap if you avoided it today`
                            : `Tap when done`
                    }
                  >
                    {t.doneToday ? (
                      <CheckIcon size={20} color="white" />
                    ) : (
                      <AComponent
                        size={20}
                        style={{
                          color: `var(--ink-faint)`,
                        }}
                      />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        onClick={() =>
                          o({
                            id: e.id,
                            name: e.name,
                            type: e.type || `good`,
                            paused: e.paused,
                          })
                        }
                        className="text-left ss-focus"
                        title="Tap the name to edit, pause or delete"
                      >
                        <span
                          className="text-sm font-semibold"
                          style={{
                            color: `var(--ink)`,
                          }}
                        >
                          {r ? `No ${e.name.toLowerCase()}` : e.name}
                        </span>
                      </button>
                      {e.paused && (
                        <Badge color="var(--ink-faint)" bg="var(--surface-alt)">
                          Paused
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1.5 mt-1 flex-wrap">
                      <span
                        className="ss-mono text-2xl font-semibold"
                        style={{
                          color: i,
                        }}
                      >
                        {t.streak}
                      </span>
                      <span
                        className="text-xs"
                        style={{
                          color: `var(--ink-soft)`,
                        }}
                      >
                        day streak
                      </span>
                      {t.missedToday ? (
                        <span
                          className="text-xs font-semibold"
                          style={{
                            color: `var(--coral)`,
                          }}
                        >
                          {`· `}
                          {r ? `slipped today` : `missed today`}
                        </span>
                      ) : (
                        !t.doneToday &&
                        !e.paused && (
                          <span
                            className="text-xs font-semibold"
                            style={{
                              color: `var(--amber)`,
                            }}
                          >
                            · today not logged
                          </span>
                        )
                      )}
                    </div>
                    <div
                      className="h-1.5 rounded-full overflow-hidden mt-2 mb-2"
                      style={{
                        background: `var(--ring-track)`,
                      }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${t.consistency}%`,
                          background: i,
                          transition: `width .4s ease`,
                        }}
                      />
                    </div>
                    <div
                      className="ss-mono text-xs"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {`Best `}
                      {t.best}
                      {`d · `}
                      {r ? `${t.total} days avoided` : `${t.total} times`}
                    </div>
                    <div
                      className="ss-mono text-xs mt-0.5"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {t.weekly}
                      {`% this week · `}
                      {t.consistency}% this month
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {r ? `Last slip: ${t.lastOccurrence}` : `Last done: ${t.lastLabel}`}
                    </div>
                    {!e.paused && !t.doneToday && (
                      <button
                        onClick={() => m(e)}
                        className="text-xs font-semibold mt-1.5 ss-focus"
                        style={{
                          color: t.missedToday ? `var(--cobalt)` : `var(--ink-faint)`,
                        }}
                      >
                        {t.missedToday
                          ? `Undo — I didn't after all`
                          : r
                            ? `I slipped today`
                            : `I missed today`}
                      </button>
                    )}
                    {n && (
                      <div
                        className="text-xs mt-2 rounded-lg px-2.5 py-2 leading-relaxed"
                        style={{
                          background: n.tone === `info` ? Q : `var(--${au[n.tone].color}-soft)`,
                          color: `var(--ink)`,
                        }}
                      >
                        {n.text}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
          {f.length === 0 && (
            <p
              className="text-sm py-2"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {r === `Good`
                ? `No habits yet — add the first one you want to build.`
                : `No bad habits tracked. Add one you want to cut down on.`}
            </p>
          )}
        </div>
        <button
          className="ss-btn-primary w-full mt-4 flex items-center justify-center gap-1.5 ss-focus"
          onClick={() => h(r === `Good` ? `good` : `bad`)}
        >
          <PlusIcon size={16} />
          {` Add `}
          {r === `Good` ? `a good habit` : `a habit to break`}
        </button>
      </div>
      <Card>
        <SectionHeader eyebrow="Last 7 days" title="This week" />
        <div className="grid grid-cols-2 gap-4 mb-3">
          <C label="good habits completed" value={b.goodDone} />
          <C label="bad habits avoided" value={b.badAvoided} />
          <C label="consistency" value={`${y.weekly}%`} />
          <C label="best streak now" value={`${y.longestCurrent}d`} />
        </div>
        <div className="space-y-3">
          {b.bestGood ? (
            <div
              className="rounded-xl p-3"
              style={{
                background: `var(--surface-alt)`,
              }}
            >
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-1"
                style={{
                  color: `var(--mint)`,
                }}
              >
                {`Good habits · `}
                {b.goodPct}%
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                <strong
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {b.bestGood.h.name}
                </strong>
                {` is your strongest at `}
                {b.bestGood.pct}% this week.
                {b.worstGood && b.worstGood.h.id !== b.bestGood.h.id ? (
                  <>
                    {` `}
                    <strong
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {b.worstGood.h.name}
                    </strong>
                    {` is the one slipping at `}
                    {b.worstGood.pct}
                    {`% — `}
                    {b.worstGood.pct < 50
                      ? `make it smaller until it's easy to hit, then build back up.`
                      : `one more day a week would put it back on track.`}
                  </>
                ) : (
                  ` Add a second habit and you'll get a comparison here.`
                )}
              </p>
            </div>
          ) : (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              Track a good habit for a week and a review appears here.
            </p>
          )}
          {b.bestBad ? (
            <div
              className="rounded-xl p-3"
              style={{
                background: `var(--surface-alt)`,
              }}
            >
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-1"
                style={{
                  color: `#7A4CE1`,
                }}
              >
                {`Bad habits · `}
                {b.badPct}% avoided
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {`You stayed off `}
                <strong
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {b.bestBad.h.name}
                </strong>
                {` `}
                {b.bestBad.pct}% of the week.
                {b.worstBad && b.worstBad.h.id !== b.bestBad.h.id ? (
                  <>
                    {` `}
                    <strong
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {b.worstBad.h.name}
                    </strong>
                    {` is the harder one at `}
                    {b.worstBad.pct}% — removing the trigger works better than relying on willpower.
                  </>
                ) : b.bestBad.pct >= 85 ? (
                  ` That's genuinely hard to do — keep going.`
                ) : (
                  ` Every clean day counts, even the partial weeks.`
                )}
              </p>
            </div>
          ) : (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              Add a habit you want to cut down on and it gets its own review here.
            </p>
          )}
          <p
            className="text-sm leading-relaxed"
            style={{
              color: `var(--ink)`,
            }}
          >
            <strong>Next week:</strong>
            {` `}
            {y.weekly >= 90
              ? `Everything is running well — hold the routine exactly as it is rather than adding more.`
              : b.worstGood && b.worstGood.pct < 60
                ? `Focus on ${b.worstGood.h.name} alone. Fixing one habit properly beats half-fixing three.`
                : b.worstBad && b.worstBad.pct < 60
                  ? `${b.worstBad.h.name} is the one to work on — plan what you'll do instead when the urge hits.`
                  : `You're close to consistent across the board. One more logged day each week gets you there.`}
          </p>
        </div>
      </Card>
      <Modal open={!!s} onClose={() => c(null)} title="Delete this habit?">
        <p
          className="text-sm mb-4 leading-relaxed"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {`"`}
          {s?.name}
          {`" and its `}
          {bd(s).length}
          {` logged `}
          {bd(s).length === 1 ? `day` : `days`}
          {` will be removed. If you only want a break, pause it instead — that keeps the history.`}
        </p>
        <button
          className="ss-btn-ghost w-full ss-focus"
          style={{
            color: `var(--coral)`,
          }}
          onClick={() => {
            setHabits((e) => e.filter((e) => e.id !== s.id));
            c(null);
            n(`Habit deleted`, {
              tone: `default`,
            });
          }}
        >
          Delete permanently
        </button>
        <button className="ss-btn-primary w-full mt-2 ss-focus" onClick={() => c(null)}>
          Keep it
        </button>
      </Modal>
      <Modal
        open={!!a}
        onClose={() => o(null)}
        title={a?.id ? `Edit habit` : a?.type === `bad` ? `Habit to break` : `New habit`}
      >
        <Field
          label={
            a?.type === `bad` ? `What do you want to cut down on?` : `What do you want to build?`
          }
        >
          <input
            className="ss-input"
            autoFocus={true}
            placeholder={a?.type === `bad` ? `e.g. Doomscrolling` : `e.g. Gym`}
            value={a?.name || ``}
            onChange={(e) =>
              o((t) => ({
                ...t,
                name: e.target.value,
              }))
            }
            onKeyDown={(e) => e.key === `Enter` && g()}
          />
        </Field>
        {!a?.id && (
          <div className="flex flex-wrap gap-1.5 -mt-1 mb-3">
            {(a?.type === `bad` ? Ms : js).map((e) => (
              <button
                key={e}
                onClick={() =>
                  o((t) => ({
                    ...t,
                    name: e,
                  }))
                }
                className="px-3 py-1 rounded-full text-xs font-semibold ss-focus"
                style={{
                  background: `var(--cobalt-soft)`,
                  color: `var(--cobalt)`,
                }}
              >
                {e}
              </button>
            ))}
          </div>
        )}
        <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={g}>
          {a?.id ? `Save changes` : `Start tracking`}
        </button>
        {a?.id && (
          <>
            <button className="ss-btn-ghost w-full mt-2 text-sm ss-focus" onClick={v}>
              {a.paused ? `Restart habit` : `Pause habit`}
            </button>
            <button
              className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
              style={{
                color: `var(--coral)`,
              }}
              onClick={() => {
                let t = habits.find((e) => e.id === a.id);
                o(null);
                c(t);
              }}
            >
              Delete habit
            </button>
          </>
        )}
      </Modal>
    </div>
  );
}
