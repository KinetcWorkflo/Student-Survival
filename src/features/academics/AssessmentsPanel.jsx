import { useMemo, useState } from "react";
import { PlusIcon } from "lucide-react";
import {
  Badge,
  Card,
  DateTimeField,
  Field,
  Modal,
  PillTabs,
  SectionHeader,
  qc,
} from "../../components/ui.jsx";
import { cn } from "../../data/academicSeed.js";
import { useToast } from "../../lib/contexts.js";
import { daysUntil } from "../../lib/dates.js";
function zu(e) {
  let t = [];
  e.forEach((e) => {
    e.assessments.forEach((n) => {
      let r = n.dueDate ? daysUntil(n.dueDate) : null,
        i = n.score === null ? (r !== null && r < 0 ? `Overdue` : `Upcoming`) : `Graded`;
      t.push({
        ...n,
        module: e.name,
        moduleTargetGrade: e.targetGrade,
        days: r,
        status: i,
      });
    });
  });
  return t.sort((e, t) => (e.days ?? 9999) - (t.days ?? 9999));
}
const Bu = {
  Upcoming: {
    color: `#C77C00`,
    bg: `#FBEDD3`,
  },
  Overdue: {
    color: `#E14C4C`,
    bg: `#FBE6E6`,
  },
  Graded: {
    color: `#00A878`,
    bg: `#DEF7EE`,
  },
};
export function AssessmentsPanel({ moduleDetails, setModuleDetails, goToTab }) {
  let r = useToast(),
    [i, a] = useState(`All`),
    [o, s] = useState(false),
    [c, l] = useState(false),
    u = {
      moduleId: moduleDetails[0]?.id ?? null,
      id: null,
      name: ``,
      type: `Coursework`,
      weight: 10,
      dueDate: ``,
      dueTime: ``,
      score: ``,
      newModuleName: ``,
    },
    [d, f] = useState(u),
    p = useMemo(() => zu(moduleDetails), [moduleDetails]),
    m = i === `All` ? p : p.filter((e) => e.type === i),
    h = () => {
      l(moduleDetails.length === 0);
      f(u);
      s(true);
    },
    g = (e, t) => {
      l(false);
      f({
        moduleId: e,
        id: t.id,
        name: t.name,
        type: t.type || `Coursework`,
        weight: t.weight,
        dueDate: t.dueDate || ``,
        score: t.score === null ? `` : t.score,
        newModuleName: ``,
      });
      s(true);
    },
    v = (e, n) => {
      setModuleDetails((t) =>
        t.map((t) =>
          t.id === e
            ? {
                ...t,
                assessments: t.assessments.filter((e) => e.id !== n),
              }
            : t,
        ),
      );
      s(false);
    },
    y = () => {
      if (!d.name.trim()) {
        r(`Give the assessment a name first.`, {
          tone: `danger`,
        });
        return;
      }
      if (c && !d.newModuleName.trim()) {
        r(`Type a module name first.`, {
          tone: `danger`,
        });
        return;
      }
      if (!c && !d.moduleId) {
        r(`Pick a module first.`, {
          tone: `danger`,
        });
        return;
      }
      let e = d.score === `` ? null : Math.max(0, Math.min(100, parseFloat(d.score))),
        n = d.dueDate || null,
        i = Math.max(0, Math.min(d.weight, 100));
      if (c) {
        let a = {
          id: Date.now(),
          name: d.newModuleName.trim(),
          code: ``,
          year: ``,
          credits: 20,
          targetGrade: null,
          assessments: [
            {
              id: Date.now() + 1,
              name: d.name,
              type: d.type,
              weight: i,
              dueDate: n,
              score: e,
            },
          ],
          notes: [],
          resources: [],
        };
        setModuleDetails((e) => [...e, a]);
        r(`Assessment added`, {
          tone: `success`,
        });
        s(false);
        return;
      }
      setModuleDetails((t) =>
        t.map((t) => {
          if (t.id !== d.moduleId) {
            return t;
          }
          let r = t.assessments.filter((e) => e.id !== d.id).reduce((e, t) => e + t.weight, 0),
            i = Math.max(0, Math.min(d.weight, 100 - r));
          return d.id
            ? {
                ...t,
                assessments: t.assessments.map((t) =>
                  t.id === d.id
                    ? {
                        ...t,
                        name: d.name,
                        type: d.type,
                        weight: i,
                        dueDate: n,
                        score: e,
                      }
                    : t,
                ),
              }
            : {
                ...t,
                assessments: [
                  ...t.assessments,
                  {
                    id: Date.now(),
                    name: d.name,
                    type: d.type,
                    weight: i,
                    dueDate: n,
                    score: e,
                  },
                ],
              };
        }),
      );
      r(d.id ? `Assessment updated` : `Assessment added`, {
        tone: `success`,
      });
      s(false);
    };
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Every assessment, one place"
        title="Assessments"
        action={
          <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={h}>
            <PlusIcon size={16} />
            {` Add assessment`}
          </button>
        }
      />
      <PillTabs options={[`All`, ...cn]} active={i} onChange={a} />
      <Card>
        {moduleDetails.length === 0 ? (
          <p
            className="text-sm py-4"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Add a module in Grade Calculator first, then attach assessments to it.
          </p>
        ) : m.length === 0 ? (
          <p
            className="text-sm py-4"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            No assessments yet — add your first one above.
          </p>
        ) : (
          <div className="space-y-3">
            {m.map((t) => {
              let n = Bu[t.status],
                r = moduleDetails.find((e) => e.name === t.module)?.id;
              return (
                <button
                  key={`${t.module}-${t.id}`}
                  onClick={() => g(r, t)}
                  className="w-full text-left rounded-xl p-3 ss-focus"
                  style={{
                    background: `var(--surface-alt)`,
                  }}
                  title="Tap to edit this assessment"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="min-w-0">
                      <div
                        className="text-sm font-semibold truncate"
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        {t.name}
                      </div>
                      <div
                        className="text-xs"
                        style={{
                          color: `var(--ink-faint)`,
                        }}
                      >
                        {t.module}
                        {` · `}
                        {t.type}
                      </div>
                    </div>
                    <Badge color={n.color} bg={n.bg}>
                      {t.status}
                    </Badge>
                  </div>
                  <div
                    className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
                    style={{
                      color: `var(--ink-soft)`,
                    }}
                  >
                    <span>
                      {`Weighting `}
                      <b
                        className="ss-mono"
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        {t.weight}%
                      </b>
                    </span>
                    <span>
                      {`Deadline `}
                      <b
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        {t.dueDate ? qc(t.dueDate, t.dueTime) : `—`}
                      </b>
                    </span>
                    <span>
                      {`Grade `}
                      <b
                        className="ss-mono"
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        {t.score === null ? `Pending` : `${t.score}%`}
                      </b>
                    </span>
                    <span>
                      {`Target `}
                      <b
                        className="ss-mono"
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        {t.moduleTargetGrade == null ? `—` : `${t.moduleTargetGrade}%`}
                      </b>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </Card>
      <Modal open={o} onClose={() => s(false)} title={d.id ? `Edit assessment` : `Add assessment`}>
        <Field label="Module">
          {moduleDetails.length > 0 && !c ? (
            <>
              <select
                className="ss-input"
                value={d.moduleId ?? ``}
                onChange={(e) =>
                  f((t) => ({
                    ...t,
                    moduleId: parseInt(e.target.value),
                  }))
                }
              >
                {moduleDetails.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => l(true)}
                className="text-xs font-semibold ss-focus mt-1.5"
                style={{
                  color: `var(--cobalt)`,
                }}
              >
                Module not listed? Type it in
              </button>
            </>
          ) : (
            <>
              <input
                autoFocus={moduleDetails.length > 0}
                className="ss-input"
                value={d.newModuleName}
                onChange={(e) =>
                  f((t) => ({
                    ...t,
                    newModuleName: e.target.value,
                  }))
                }
                placeholder="Type the module name"
              />
              {moduleDetails.length > 0 ? (
                <button
                  type="button"
                  onClick={() => l(false)}
                  className="text-xs font-semibold ss-focus mt-1.5"
                  style={{
                    color: `var(--cobalt)`,
                  }}
                >
                  Choose from your modules instead
                </button>
              ) : (
                <p
                  className="text-xs mt-1.5"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  This creates a new module in Grade Calculator too.
                </p>
              )}
            </>
          )}
        </Field>
        <Field label="Name">
          <input
            className="ss-input"
            value={d.name}
            onChange={(e) =>
              f((t) => ({
                ...t,
                name: e.target.value,
              }))
            }
            placeholder="e.g. Essay 1, Final Exam"
          />
        </Field>
        <Field label="Type">
          <select
            className="ss-input"
            value={d.type}
            onChange={(e) =>
              f((t) => ({
                ...t,
                type: e.target.value,
              }))
            }
          >
            {cn.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Weight (%)">
            <input
              className="ss-input"
              type="number"
              min="0"
              max="100"
              value={d.weight}
              onChange={(e) =>
                f((t) => ({
                  ...t,
                  weight: parseFloat(e.target.value) || 0,
                }))
              }
            />
          </Field>
          <Field label="Score (%, optional)">
            <input
              className="ss-input"
              type="number"
              min="0"
              max="100"
              value={d.score}
              onChange={(e) =>
                f((t) => ({
                  ...t,
                  score: e.target.value,
                }))
              }
              placeholder="Not graded yet"
            />
          </Field>
        </div>
        <DateTimeField
          label="Due date"
          date={d.dueDate}
          time={d.dueTime}
          onDate={(e) =>
            f((t) => ({
              ...t,
              dueDate: e,
            }))
          }
          onTime={(e) =>
            f((t) => ({
              ...t,
              dueTime: e,
            }))
          }
        />
        <button className="ss-btn-primary w-full mt-2 ss-focus" onClick={y}>
          Save assessment
        </button>
        {d.id && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => v(d.moduleId, d.id)}
          >
            Delete assessment
          </button>
        )}
      </Modal>
      {goToTab && (
        <button
          className="ss-btn-ghost text-sm ss-focus"
          onClick={() => goToTab(`Grade Calculator`)}
        >
          Manage modules in Grade Calculator
        </button>
      )}
    </div>
  );
}
