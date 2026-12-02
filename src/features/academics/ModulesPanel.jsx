import { useEffect, useState } from "react";
import { PenLineIcon, PlusIcon, Trash2Icon, TriangleAlertIcon } from "lucide-react";
import { Card, DateTimeField, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { $t, cn } from "../../data/academicSeed.js";
import { useToast } from "../../lib/contexts.js";
import { dn } from "../../lib/grades.js";
function ModuleDialog({ open, onClose, onSave, onDelete, initial }) {
  let [a, o] = useState(initial);
  useEffect(() => {
    if (open) {
      o(initial);
    }
  }, [open, initial]);
  let s = a.name.trim().length > 0;
  return (
    <Modal open={open} onClose={onClose} title={initial.id ? `Edit module` : `Add module`}>
      <Field label="Module name">
        <input
          className="ss-input"
          value={a.name}
          onChange={(e) =>
            o((t) => ({
              ...t,
              name: e.target.value,
            }))
          }
          placeholder="e.g. Macroeconomics"
        />
      </Field>
      <Field label="Module code (optional)">
        <input
          className="ss-input"
          value={a.code}
          onChange={(e) =>
            o((t) => ({
              ...t,
              code: e.target.value,
            }))
          }
          placeholder="e.g. EC1010"
        />
      </Field>
      <Field label="Academic year / semester (optional)">
        <input
          className="ss-input"
          value={a.year}
          onChange={(e) =>
            o((t) => ({
              ...t,
              year: e.target.value,
            }))
          }
          placeholder="e.g. Year 2, Semester 1"
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Credits">
          <input
            className="ss-input"
            type="number"
            min="0"
            step="5"
            value={a.credits}
            onChange={(e) =>
              o((t) => ({
                ...t,
                credits: parseInt(e.target.value) || 0,
              }))
            }
          />
        </Field>
        <Field label="Target grade (%)">
          <input
            className="ss-input"
            type="number"
            min="0"
            max="100"
            value={a.targetGrade ?? ``}
            onChange={(e) =>
              o((t) => ({
                ...t,
                targetGrade:
                  e.target.value === ``
                    ? null
                    : Math.max(0, Math.min(100, parseInt(e.target.value))),
              }))
            }
            placeholder="Optional"
          />
        </Field>
      </div>
      {!s && (
        <p
          className="text-xs mb-2"
          style={{
            color: `var(--coral)`,
          }}
        >
          Module name is required.
        </p>
      )}
      <button
        className="ss-btn-primary w-full mt-1 ss-focus"
        disabled={!s}
        onClick={() => onSave(a)}
      >
        Save module
      </button>
      {initial.id && onDelete && (
        <button
          className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
          style={{
            color: `var(--coral)`,
          }}
          onClick={onDelete}
        >
          Delete module
        </button>
      )}
    </Modal>
  );
}
function ModulesList({ moduleDetails, setModuleDetails }) {
  let n = useToast(),
    [r, i] = useState(moduleDetails[0]?.id ?? null),
    a = moduleDetails.find((e) => e.id === r) || null,
    [o, s] = useState(false),
    [c, l] = useState(null),
    [u, d] = useState(false),
    [f, p] = useState({
      id: null,
      name: ``,
      type: `Coursework`,
      weight: 10,
      dueDate: ``,
      dueTime: ``,
      score: ``,
    }),
    m = () => {
      l({
        id: null,
        name: ``,
        code: ``,
        year: ``,
        credits: 20,
        targetGrade: null,
      });
      s(true);
    },
    h = (e) => {
      l({
        id: e.id,
        name: e.name,
        code: e.code,
        year: e.year || ``,
        credits: e.credits,
        targetGrade: e.targetGrade,
      });
      s(true);
    },
    g = (e) => {
      if (e.id) {
        setModuleDetails((t) =>
          t.map((t) =>
            t.id === e.id
              ? {
                  ...t,
                  ...e,
                }
              : t,
          ),
        );
        n(`"${e.name}" updated`, {
          tone: `success`,
        });
      } else {
        let r = {
          id: Date.now(),
          name: e.name,
          code: e.code,
          year: e.year,
          credits: e.credits,
          targetGrade: e.targetGrade,
          assessments: [],
          notes: [],
          resources: [],
        };
        setModuleDetails((e) => [...e, r]);
        i(r.id);
        n(`"${e.name}" added`, {
          tone: `success`,
        });
      }
      s(false);
    },
    v = (e) => {
      setModuleDetails((t) => t.filter((t) => t.id !== e.id));
      if (r === e.id) {
        i(null);
      }
      n(`Deleted "${e.name}"`, {
        tone: `danger`,
        action: {
          label: `Undo`,
          onClick: () => setModuleDetails((t) => [...t, e]),
        },
      });
    },
    y = () => {
      p({
        id: null,
        name: ``,
        type: `Coursework`,
        weight: Math.max(0, 100 - a.assessments.reduce((e, t) => e + t.weight, 0)),
        dueDate: ``,
        dueTime: ``,
        score: ``,
      });
      d(true);
    },
    b = (e) => {
      p({
        id: e.id,
        name: e.name,
        type: e.type || `Coursework`,
        weight: e.weight,
        dueDate: e.dueDate || ``,
        dueTime: e.dueTime || ``,
        score: e.score === null ? `` : e.score,
      });
      d(true);
    },
    x = () => {
      if (!f.name.trim()) {
        n(`Give the assessment a name first.`, {
          tone: `danger`,
        });
        return;
      }
      let e = f.score === `` ? null : Math.max(0, Math.min(100, parseFloat(f.score))),
        r = f.dueDate || null,
        i = f.dueTime || ``;
      setModuleDetails((t) =>
        t.map((t) => {
          if (t.id !== a.id) {
            return t;
          }
          let n = t.assessments.filter((e) => e.id !== f.id).reduce((e, t) => e + t.weight, 0),
            o = Math.max(0, Math.min(f.weight, 100 - n));
          return f.id
            ? {
                ...t,
                assessments: t.assessments.map((t) =>
                  t.id === f.id
                    ? {
                        ...t,
                        name: f.name,
                        type: f.type,
                        weight: o,
                        dueDate: r,
                        dueTime: i,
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
                    name: f.name,
                    type: f.type,
                    weight: o,
                    dueDate: r,
                    dueTime: i,
                    score: e,
                  },
                ],
              };
        }),
      );
      d(false);
    },
    S = (e) => {
      setModuleDetails((t) =>
        t.map((t) =>
          t.id === a.id
            ? {
                ...t,
                assessments: t.assessments.filter((t) => t.id !== e.id),
              }
            : t,
        ),
      );
      d(false);
    };
  if (moduleDetails.length === 0) {
    return (
      <Card>
        <SectionHeader
          title="Your modules"
          action={
            <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={m}>
              <PlusIcon size={16} />
              {` Add module`}
            </button>
          }
        />
        <p
          className="text-sm"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          No modules yet — add your first one to start tracking grades.
        </p>
        <ModuleDialog
          open={o}
          onClose={() => s(false)}
          onSave={g}
          initial={
            c || {
              id: null,
              name: ``,
              code: ``,
              year: ``,
              credits: 20,
              targetGrade: null,
            }
          }
        />
      </Card>
    );
  }
  let C = a ? a.assessments.filter((e) => e.score !== null).reduce((e, t) => e + t.weight, 0) : 0,
    w = a
      ? a.assessments.filter((e) => e.score !== null).reduce((e, t) => e + t.score * t.weight, 0)
      : 0,
    T = a && C > 0 ? w / C : null,
    ee = a ? a.assessments.reduce((e, t) => e + t.weight, 0) : 0,
    E = a && a.targetGrade != null && T !== null ? T - a.targetGrade : null;
  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader
          title="Your modules"
          action={
            <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={m}>
              <PlusIcon size={16} />
              {` Add module`}
            </button>
          }
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {moduleDetails.map((e) => {
            let t = dn([e])[0].currentAvg;
            return (
              <div
                key={e.id}
                role="button"
                tabIndex={0}
                onClick={() => i(e.id)}
                onKeyDown={(t) => {
                  if (t.key === `Enter` || t.key === ` `) {
                    t.preventDefault();
                    i(e.id);
                  }
                }}
                className="ss-card ss-card-hover p-3 text-left cursor-pointer relative group ss-focus"
                style={{
                  borderColor: a?.id === e.id ? $t[e.name] || `var(--cobalt)` : `var(--border)`,
                  borderWidth: a?.id === e.id ? 2 : 1,
                }}
              >
                <div className="flex items-start justify-between gap-1">
                  <div className="min-w-0">
                    <div
                      className="text-sm font-semibold truncate"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {e.name}
                    </div>
                    <div
                      className="text-xs truncate"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {[e.code, e.year].filter(Boolean).join(` · `) || `${e.credits} credits`}
                    </div>
                  </div>
                  <span
                    className="ss-mono text-xs font-semibold flex-shrink-0"
                    style={{
                      color: t === null ? `var(--ink-faint)` : `var(--ink)`,
                    }}
                  >
                    {t === null ? `—` : `${t.toFixed(0)}%`}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(t) => {
                      t.stopPropagation();
                      h(e);
                    }}
                    className="ss-icon-btn ss-focus rounded-full p-1"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                    title="Edit module"
                  >
                    <PenLineIcon size={12} />
                  </button>
                  <button
                    onClick={(t) => {
                      t.stopPropagation();
                      v(e);
                    }}
                    className="ss-icon-btn ss-focus rounded-full p-1"
                    style={{
                      color: `var(--coral)`,
                    }}
                    title="Delete module"
                  >
                    <Trash2Icon size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
      {a && (
        <Card>
          <div className="flex items-end justify-between mb-4 flex-wrap gap-3">
            <button
              onClick={() => h(a)}
              className="text-left ss-focus"
              title="Tap to edit this module"
            >
              {[a.code, a.year].filter(Boolean).join(` · `) && (
                <div
                  className="text-xs font-semibold tracking-wide uppercase mb-1"
                  style={{
                    color: `var(--cobalt)`,
                  }}
                >
                  {[a.code, a.year].filter(Boolean).join(` · `)}
                </div>
              )}
              <h2
                className="ss-display text-xl font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {a.name}
              </h2>
            </button>
            <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={y}>
              <PlusIcon size={16} />
              {` Add assessment`}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <div>
              <div
                className="ss-mono text-3xl font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {T === null ? `—` : `${T.toFixed(1)}%`}
              </div>
              <div
                className="text-xs"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                current weighted average
              </div>
            </div>
            {a.targetGrade != null && (
              <div>
                <div
                  className="ss-mono text-lg font-semibold"
                  style={{
                    color:
                      E === null ? `var(--ink-faint)` : E >= 0 ? `var(--mint)` : `var(--coral)`,
                  }}
                >
                  {E === null ? `—` : `${E >= 0 ? `+` : ``}${E.toFixed(1)}%`}
                </div>
                <div
                  className="text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {`vs `}
                  {a.targetGrade}% target
                </div>
              </div>
            )}
          </div>
          {ee < 100 && (
            <div
              className="flex items-start gap-2 rounded-xl p-3 mb-3"
              style={{
                background: `var(--amber-soft)`,
              }}
            >
              <TriangleAlertIcon
                size={14}
                className="flex-shrink-0 mt-0.5"
                style={{
                  color: `var(--amber)`,
                }}
              />
              <p
                className="text-xs leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {`Weightings currently total `}
                {ee}
                {`% — add `}
                {100 - ee}% more assessment weighting for this average to reflect the full module.
              </p>
            </div>
          )}
          <div className="space-y-2 mb-2">
            {a.assessments.length === 0 && (
              <p
                className="text-sm"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                No assessments yet — add one to start calculating this module's grade.
              </p>
            )}
            {a.assessments.map((e) => {
              let t = e.score === null ? null : (e.score * e.weight) / 100;
              return (
                <button
                  key={e.id}
                  onClick={() => b(e)}
                  className="w-full flex items-center gap-3 text-sm py-2 border-b ss-focus text-left"
                  style={{
                    borderColor: `var(--border)`,
                  }}
                  title="Tap to edit this assessment"
                >
                  <div className="flex-1 min-w-0">
                    <span
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {e.name}
                    </span>
                    <span
                      className="ss-mono text-xs ml-1.5"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      ({e.weight}%)
                    </span>
                  </div>
                  <span
                    className="ss-mono"
                    style={{
                      color: e.score === null ? `var(--amber)` : `var(--ink-soft)`,
                    }}
                  >
                    {e.score === null ? `Pending` : `${e.score}% × ${e.weight}% = ${t.toFixed(1)}%`}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>
      )}
      <ModuleDialog
        open={o}
        onClose={() => s(false)}
        onSave={g}
        onDelete={() => {
          let t = moduleDetails.find((e) => e.id === c?.id);
          if (t) {
            v(t);
          }
          s(false);
        }}
        initial={
          c || {
            id: null,
            name: ``,
            code: ``,
            year: ``,
            credits: 20,
            targetGrade: null,
          }
        }
      />
      <Modal open={u} onClose={() => d(false)} title={f.id ? `Edit assessment` : `Add assessment`}>
        <Field label="Assessment name">
          <input
            className="ss-input"
            value={f.name}
            onChange={(e) =>
              p((t) => ({
                ...t,
                name: e.target.value,
              }))
            }
            placeholder="e.g. Essay, Exam, Presentation"
          />
        </Field>
        <Field label="Type">
          <select
            className="ss-input"
            value={f.type}
            onChange={(e) =>
              p((t) => ({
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
        <Field label={`Weighting — ${f.weight}%`}>
          <input
            type="range"
            min="0"
            max="100"
            className="ss-range"
            value={f.weight}
            onChange={(e) =>
              p((t) => ({
                ...t,
                weight: parseInt(e.target.value),
              }))
            }
          />
        </Field>
        <DateTimeField
          label="Deadline (optional)"
          date={f.dueDate}
          time={f.dueTime}
          onDate={(e) =>
            p((t) => ({
              ...t,
              dueDate: e,
            }))
          }
          onTime={(e) =>
            p((t) => ({
              ...t,
              dueTime: e,
            }))
          }
        />
        <Field label="Mark achieved (%) — leave blank if not yet marked">
          <input
            className="ss-input"
            type="number"
            min="0"
            max="100"
            value={f.score}
            onChange={(e) =>
              p((t) => ({
                ...t,
                score: e.target.value,
              }))
            }
            placeholder="Pending"
          />
        </Field>
        <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={x}>
          Save assessment
        </button>
        {f.id && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => S(f)}
          >
            Delete assessment
          </button>
        )}
      </Modal>
    </div>
  );
}
export function ModulesPanel({ moduleDetails: e, setModuleDetails: t }) {
  return <ModulesList moduleDetails={e} setModuleDetails={t} />;
}
