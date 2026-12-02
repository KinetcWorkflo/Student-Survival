import { useState } from "react";
import { CheckIcon, PlusIcon } from "lucide-react";
import { Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { wd } from "./habitLogic.js";
import { useToast } from "../../lib/contexts.js";
import { todayISO } from "../../lib/dataMode.js";
const dd = [`Gym`, `Run`, `Walk`, `Cycling`, `Swim`, `Sports`, `Yoga`];
const fd = [15, 30, 45, 60];
// Today as YYYY-MM-DD (the demo date when showing example data).
export const $ = todayISO();
export function ExercisePlan({ habits, setHabits, workoutLog, setWorkoutLog, onCheckIn }) {
  let a = useToast(),
    [o, s] = useState(null),
    [c, l] = useState(null),
    u = workoutLog.filter((e) => e.date === $),
    d = u.filter((e) => e.done).length,
    f = (e, n) => {
      setHabits((t) =>
        t.map((t) => {
          if (
            !(e === `exercise` ? wd.test(t.name.toLowerCase()) : t.name.toLowerCase().includes(e))
          ) {
            return t;
          }
          let r = Array.isArray(t.history) ? t.history : [];
          return r.includes($) === n
            ? t
            : {
                ...t,
                history: n ? [...r, $] : r.filter((e) => e !== $),
              };
        }),
      );
    },
    p = (e) =>
      f(
        `exercise`,
        e.some((e) => e.date === $ && e.done),
      ),
    m = () =>
      s({
        type: ``,
        duration: 30,
        notes: ``,
      }),
    h = () => {
      let e = o.type.trim();
      if (!e) {
        a(`Say what the exercise is first — gym, walk, run…`, {
          tone: `danger`,
        });
        return;
      }
      setWorkoutLog((t) => [
        ...t,
        {
          id: Date.now(),
          date: $,
          type: e,
          duration: o.duration,
          notes: o.notes.trim(),
          done: false,
        },
      ]);
      if (onCheckIn) {
        onCheckIn();
      }
      s(null);
    },
    g = (e) =>
      setWorkoutLog((t) => {
        let n = t.map((t) =>
          t.id === e
            ? {
                ...t,
                done: !t.done,
              }
            : t,
        );
        p(n);
        return n;
      }),
    v = (e) =>
      l({
        id: e.id,
        type: e.type,
        duration: e.duration,
        notes: e.notes || ``,
      });
  return (
    <div className="space-y-6">
      <p
        className="text-sm"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        Plan what you're doing today, then tick it off.
      </p>
      <Card>
        <SectionHeader
          eyebrow="Write your plan, tick it off after"
          title="Exercise plan"
          action={
            <span
              className="text-xs ss-mono"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {d}/{u.length}
            </span>
          }
        />
        <div
          className="h-2 rounded-full overflow-hidden mb-4"
          style={{
            background: `var(--ring-track)`,
          }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${u.length > 0 ? (d / u.length) * 100 : 0}%`,
              background: `var(--mint)`,
              transition: `width .3s ease`,
            }}
          />
        </div>
        <div className="space-y-1">
          {u.map((e) => (
            <div key={e.id} className="flex items-start gap-3 py-1.5">
              <button
                onClick={() => g(e.id)}
                className={`ss-check w-5 h-5 mt-0.5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${e.done ? `ss-pop` : ``}`}
                style={{
                  background: e.done ? `var(--mint)` : `var(--surface-alt)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e.done && <CheckIcon size={13} color="white" />}
              </button>
              <div className="flex-1 min-w-0">
                <button
                  onClick={() => v(e)}
                  className="text-sm ss-strike text-left ss-focus"
                  style={{
                    color: e.done ? `var(--ink-faint)` : `var(--ink)`,
                    textDecoration: e.done ? `line-through` : `none`,
                  }}
                  title="Tap the name to edit or remove this item"
                >
                  {e.type}
                  {e.duration > 0 ? ` · ${e.duration} min` : ``}
                </button>
                {e.notes && (
                  <div
                    className="text-xs mt-1 whitespace-pre-line"
                    style={{
                      color: `var(--ink-faint)`,
                      lineHeight: 1.5,
                    }}
                  >
                    {e.notes}
                  </div>
                )}
              </div>
            </div>
          ))}
          {u.length === 0 && (
            <p
              className="text-sm py-2"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Nothing planned yet — add what you're doing today below.
            </p>
          )}
        </div>
        <div
          className="mt-4 pt-4 border-t"
          style={{
            borderColor: `var(--border)`,
          }}
        >
          <button
            className="ss-btn-primary w-full flex items-center justify-center gap-1.5 ss-focus"
            onClick={m}
          >
            <PlusIcon size={16} />
            {` Add exercise`}
          </button>
        </div>
      </Card>
      <Modal open={!!o} onClose={() => s(null)} title="Add exercise">
        <div className="flex items-start gap-2">
          <div className="flex-1 min-w-0">
            <Field label="Exercise">
              <input
                className="ss-input"
                placeholder="e.g. Gym — legs, Walk to campus"
                value={o?.type || ``}
                onChange={(e) =>
                  s((t) => ({
                    ...t,
                    type: e.target.value,
                  }))
                }
              />
            </Field>
          </div>
          <div
            style={{
              width: 96,
            }}
          >
            <Field label="Minutes">
              <input
                className="ss-input"
                type="number"
                min="0"
                step="5"
                value={o?.duration ?? 0}
                onChange={(e) =>
                  s((t) => ({
                    ...t,
                    duration: parseInt(e.target.value) || 0,
                  }))
                }
              />
            </Field>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 -mt-1 mb-3">
          {dd.map((e) => (
            <button
              key={e}
              onClick={() =>
                s((t) => ({
                  ...t,
                  type: e,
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
          {fd.map((e) => (
            <button
              key={e}
              onClick={() =>
                s((t) => ({
                  ...t,
                  duration: e,
                }))
              }
              className="px-3 py-1 rounded-full text-xs font-semibold ss-focus"
              style={{
                background: `var(--mint-soft)`,
                color: `var(--mint)`,
              }}
            >
              {e}
              {` min`}
            </button>
          ))}
        </div>
        <Field label="Details (optional)">
          <textarea
            className="ss-input"
            rows={6}
            style={{
              resize: `vertical`,
              lineHeight: 1.55,
            }}
            placeholder={`Your split, sets and reps, route, pace — whatever helps.

e.g.
Bench press — 4 × 8
Incline DB press — 3 × 10
Cable fly — 3 × 12`}
            value={o?.notes || ``}
            onChange={(e) =>
              s((t) => ({
                ...t,
                notes: e.target.value,
              }))
            }
          />
        </Field>
        <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={h}>
          Add to plan
        </button>
      </Modal>
      <Modal open={!!c} onClose={() => l(null)} title="Edit exercise">
        <div className="flex items-start gap-2">
          <div className="flex-1 min-w-0">
            <Field label="Exercise">
              <input
                className="ss-input"
                value={c?.type || ``}
                onChange={(e) =>
                  l((t) => ({
                    ...t,
                    type: e.target.value,
                  }))
                }
              />
            </Field>
          </div>
          <div
            style={{
              width: 96,
            }}
          >
            <Field label="Minutes">
              <input
                className="ss-input"
                type="number"
                min="0"
                step="5"
                value={c?.duration ?? 0}
                onChange={(e) =>
                  l((t) => ({
                    ...t,
                    duration: parseInt(e.target.value) || 0,
                  }))
                }
              />
            </Field>
          </div>
        </div>
        <Field label="Details (optional)">
          <textarea
            className="ss-input"
            rows={6}
            style={{
              resize: `vertical`,
              lineHeight: 1.55,
            }}
            placeholder={`Your split, sets and reps, route, pace — whatever helps.

e.g.
Bench press — 4 × 8
Incline DB press — 3 × 10
Cable fly — 3 × 12`}
            value={c?.notes || ``}
            onChange={(e) =>
              l((t) => ({
                ...t,
                notes: e.target.value,
              }))
            }
          />
        </Field>
        <button
          className="ss-btn-primary w-full mt-1 ss-focus"
          onClick={() => {
            if (!c.type.trim()) {
              a(`Say what the exercise is first — gym, walk, run…`, {
                tone: `danger`,
              });
              return;
            }
            setWorkoutLog((e) =>
              e.map((e) =>
                e.id === c.id
                  ? {
                      ...e,
                      type: c.type.trim(),
                      duration: c.duration,
                      notes: c.notes.trim(),
                    }
                  : e,
              ),
            );
            l(null);
          }}
        >
          Save changes
        </button>
        <button
          className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
          style={{
            color: `var(--coral)`,
          }}
          onClick={() => {
            setWorkoutLog((e) => {
              let t = e.filter((e) => e.id !== c.id);
              p(t);
              return t;
            });
            l(null);
            a(`Removed`, {
              tone: `default`,
            });
          }}
        >
          Remove item
        </button>
      </Modal>
    </div>
  );
}
