import { useState } from "react";
import { Building2Icon, MapPinIcon, PlusIcon } from "lucide-react";
import { Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { $t, tn } from "../../data/academicSeed.js";
import { useToast } from "../../lib/contexts.js";
const Tu = [`Lecture`, `Seminar`, `Tutorial`, `Lab`, `Workshop`, `Other`];
const Eu = {
  day: tn[0],
  start: `09:00`,
  end: `10:00`,
  module: ``,
  type: `Lecture`,
  room: ``,
  building: ``,
};
export function WeeklyTimetable({ timetable, setTimetable }) {
  let n = useToast(),
    [r, i] = useState(false),
    [a, o] = useState(null),
    [s, c] = useState(Eu),
    l = () => {
      o(null);
      c(Eu);
      i(true);
    },
    u = (e) => {
      o(e.id);
      c({
        day: e.day,
        start: e.start,
        end: e.end,
        module: e.module,
        type: e.type,
        room: e.room || ``,
        building: e.building || ``,
      });
      i(true);
    },
    d = (e) => {
      setTimetable((t) => t.filter((t) => t.id !== e));
      i(false);
      n(`Class removed`, {
        tone: `success`,
      });
    };
  return (
    <Card>
      <SectionHeader
        title="This week"
        action={
          <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={l}>
            <PlusIcon size={16} />
            {` Add class`}
          </button>
        }
      />
      <div className="flex gap-3 overflow-x-auto ss-scroll pb-2">
        {tn.map((t) => {
          let n = timetable
            .filter((e) => e.day === t)
            .sort((e, t) => e.start.localeCompare(t.start));
          return (
            <div key={t} className="flex-shrink-0 w-52">
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-2 text-center py-1 rounded-lg"
                style={{
                  color: `var(--ink-soft)`,
                  background: `var(--surface-alt)`,
                }}
              >
                {t}
              </div>
              <div className="space-y-2">
                {n.map((e) => (
                  <button
                    key={e.id}
                    onClick={() => u(e)}
                    className="ss-card ss-card-hover p-3 w-full text-left ss-focus"
                    style={{
                      borderLeft: `4px solid ${$t[e.module] || `var(--cobalt)`}`,
                    }}
                    title="Tap to edit this class"
                  >
                    <div
                      className="text-xs font-semibold ss-mono mb-1"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {e.start}–{e.end}
                    </div>
                    <div
                      className="text-sm font-semibold mb-1"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {e.module}
                    </div>
                    <div
                      className="text-xs mb-1"
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {e.type}
                    </div>
                    {(e.room || e.building) && (
                      <div
                        className="flex items-center gap-1 text-xs flex-wrap"
                        style={{
                          color: `var(--ink-faint)`,
                        }}
                      >
                        {e.room && (
                          <>
                            <MapPinIcon size={11} />
                            {e.room}
                          </>
                        )}
                        {e.room && e.building && ` · `}
                        {e.building && (
                          <>
                            <Building2Icon size={11} />
                            {e.building}
                          </>
                        )}
                      </div>
                    )}
                  </button>
                ))}
                {n.length === 0 && (
                  <div
                    className="text-xs text-center py-6 rounded-xl"
                    style={{
                      color: `var(--ink-faint)`,
                      border: `1px dashed var(--border)`,
                    }}
                  >
                    Free day
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <Modal open={r} onClose={() => i(false)} title={a ? `Edit class` : `Add class`}>
        <Field label="Module / course">
          <input
            className="ss-input"
            value={s.module}
            onChange={(e) =>
              c((t) => ({
                ...t,
                module: e.target.value,
              }))
            }
            placeholder="e.g. Macroeconomics"
          />
        </Field>
        <Field label="Day">
          <select
            className="ss-input"
            value={s.day}
            onChange={(e) =>
              c((t) => ({
                ...t,
                day: e.target.value,
              }))
            }
          >
            {tn.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Start time">
            <input
              className="ss-input"
              type="time"
              value={s.start}
              onChange={(e) =>
                c((t) => ({
                  ...t,
                  start: e.target.value,
                }))
              }
            />
          </Field>
          <Field label="End time">
            <input
              className="ss-input"
              type="time"
              value={s.end}
              onChange={(e) =>
                c((t) => ({
                  ...t,
                  end: e.target.value,
                }))
              }
            />
          </Field>
        </div>
        <Field label="Type">
          <select
            className="ss-input"
            value={s.type}
            onChange={(e) =>
              c((t) => ({
                ...t,
                type: e.target.value,
              }))
            }
          >
            {Tu.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Room (optional)">
            <input
              className="ss-input"
              value={s.room}
              onChange={(e) =>
                c((t) => ({
                  ...t,
                  room: e.target.value,
                }))
              }
              placeholder="e.g. MB005"
            />
          </Field>
          <Field label="Building (optional)">
            <input
              className="ss-input"
              value={s.building}
              onChange={(e) =>
                c((t) => ({
                  ...t,
                  building: e.target.value,
                }))
              }
              placeholder="e.g. Main Building"
            />
          </Field>
        </div>
        <button
          className="ss-btn-primary w-full mt-1 ss-focus"
          onClick={() => {
            if (!s.module.trim()) {
              n(`Give the class a module name first.`, {
                tone: `danger`,
              });
              return;
            }
            if (!s.start.trim() || !s.end.trim()) {
              n(`Set a start and end time first.`, {
                tone: `danger`,
              });
              return;
            }
            setTimetable(
              a
                ? (e) =>
                    e.map((e) =>
                      e.id === a
                        ? {
                            ...e,
                            ...s,
                          }
                        : e,
                    )
                : (e) => [
                    ...e,
                    {
                      id: Date.now(),
                      ...s,
                    },
                  ],
            );
            i(false);
            n(a ? `Class updated` : `Class added`, {
              tone: `success`,
            });
          }}
        >
          {a ? `Save changes` : `Add class`}
        </button>
        {a && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => d(a)}
          >
            Delete class
          </button>
        )}
      </Modal>
    </Card>
  );
}
