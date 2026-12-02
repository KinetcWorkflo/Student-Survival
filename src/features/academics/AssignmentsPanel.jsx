import { useState } from "react";
import { CheckIcon, PlusIcon, TriangleAlertIcon } from "lucide-react";
import { Badge, Card, DateTimeField, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { an, on, rn } from "../../data/academicSeed.js";
import { Au, ku } from "./academicsLogic.js";
import { Q } from "../finance/financeLogic.js";
import { useToast } from "../../lib/contexts.js";
import { assignmentProgress, daysUntil } from "../../lib/dates.js";
export function AssignmentsPanel({
  assignments,
  setAssignments,
  moduleDetails,
  goToTab,
  focusAssignmentId,
}) {
  let a = useToast(),
    [o, s] = useState(false),
    [c, l] = useState(null),
    [u, d] = useState(false),
    f = moduleDetails.map((e) => e.name),
    [p, m] = useState({
      title: ``,
      module: f[0] || ``,
      priority: `Medium`,
      dueDate: `2026-08-01`,
      dueTime: ``,
      weighting: ``,
    }),
    h = [...assignments].sort((e, t) => new Date(e.dueDate) - new Date(t.dueDate)),
    g = Au(assignments),
    v = () => {
      l(null);
      d(f.length === 0);
      m({
        title: ``,
        module: f[0] || ``,
        priority: `Medium`,
        dueDate: `2026-08-01`,
        dueTime: ``,
        weighting: ``,
      });
      s(true);
    },
    y = (e) => {
      l(e.id);
      d(!f.includes(e.module));
      m({
        title: e.title,
        module: e.module,
        priority: e.priority,
        dueDate: e.dueDate,
        dueTime: e.dueTime || ``,
        weighting: e.weighting == null ? `` : String(e.weighting),
      });
      s(true);
    },
    b = (e) => {
      setAssignments((t) => t.filter((t) => t.id !== e.id));
      a(`Deleted "${e.title}"`, {
        tone: `danger`,
        action: {
          label: `Undo`,
          onClick: () => setAssignments((t) => [...t, e]),
        },
      });
    },
    x = () => {
      if (!p.title) {
        a(`Give the assignment a title first.`, {
          tone: `danger`,
        });
        return;
      }
      if (!p.module.trim()) {
        a(`Add a module name first.`, {
          tone: `danger`,
        });
        return;
      }
      let e = p.weighting === `` ? null : parseInt(p.weighting);
      if (c) {
        setAssignments((t) =>
          t.map((t) =>
            t.id === c
              ? {
                  ...t,
                  title: p.title,
                  module: p.module,
                  priority: p.priority,
                  dueDate: p.dueDate,
                  dueTime: p.dueTime || ``,
                  weighting: e,
                }
              : t,
          ),
        );
        a(`Updated "${p.title}"`, {
          tone: `success`,
        });
      } else {
        let n = Object.fromEntries(rn.map((e) => [e, false]));
        setAssignments((t) => [
          ...t,
          {
            id: Date.now(),
            title: p.title,
            module: p.module,
            priority: p.priority,
            dueDate: p.dueDate,
            dueTime: p.dueTime || ``,
            weighting: e,
            stages: n,
          },
        ]);
        a(`Added "${p.title}"`, {
          tone: `success`,
        });
      }
      m({
        title: ``,
        module: f[0] || ``,
        priority: `Medium`,
        dueDate: `2026-08-01`,
        dueTime: ``,
        weighting: ``,
      });
      l(null);
      s(false);
    },
    S = (e, n) => {
      setAssignments((t) =>
        t.map((t) => {
          if (t.id !== e) {
            return t;
          }
          let r = {
              ...t,
              stages: {
                ...t.stages,
                [n]: !t.stages[n],
              },
            },
            i = assignmentProgress(t);
          if (assignmentProgress(r).status === `Submitted` && i.status !== `Submitted`) {
            a(`"${t.title}" complete — nice work!`, {
              tone: `celebrate`,
            });
          }
          return r;
        }),
      );
    };
  return (
    <div className="space-y-6">
      {g.length >= 2 && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-start gap-2.5">
            <TriangleAlertIcon
              size={15}
              className="flex-shrink-0 mt-0.5"
              style={{
                color: `var(--amber)`,
              }}
            />
            <p
              className="text-sm"
              style={{
                color: `var(--ink)`,
              }}
            >
              {`You have `}
              {g.length}
              {` deadlines within the next 7 days — try spreading the work across several days instead of leaving it all to one.`}
            </p>
          </div>
        </Card>
      )}
      <Card>
        <SectionHeader
          eyebrow="Tick off stages as you go"
          title="Assignments"
          action={
            <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={v}>
              <PlusIcon size={16} />
              {` Add`}
            </button>
          }
        />
        <div className="space-y-4">
          {h.map((e) => {
            let t = daysUntil(e.dueDate),
              { pct, status } = assignmentProgress(e),
              a = status !== `Submitted` && pct < 25 && t >= 0 && t <= 7;
            return (
              <div
                key={e.id}
                role="button"
                tabIndex={0}
                onClick={() => y(e)}
                onKeyDown={(t) => {
                  if (t.key === `Enter` || t.key === ` `) {
                    t.preventDefault();
                    y(e);
                  }
                }}
                title="Tap to edit this assignment"
                className="rounded-xl p-4 ss-fade-in ss-focus cursor-pointer"
                style={{
                  background: `var(--surface-alt)`,
                  border:
                    focusAssignmentId === e.id
                      ? `2px solid var(--cobalt)`
                      : `2px solid transparent`,
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-sm font-semibold"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {e.title}
                    </div>
                    <div
                      className="text-xs"
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {e.module}
                      {e.weighting ? ` · ${e.weighting}% of module` : ``}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span
                      className="ss-mono text-xs font-semibold"
                      style={{
                        color:
                          t < 0 ? `var(--ink-faint)` : t <= 3 ? `var(--coral)` : `var(--ink-soft)`,
                      }}
                    >
                      {t < 0
                        ? `Overdue`
                        : t === 0
                          ? `Due today`
                          : t === 1
                            ? `Due tomorrow`
                            : `${t}d left`}
                      {e.dueTime ? ` · ${e.dueTime}` : ``}
                    </span>
                    {e.priority && (
                      <Badge color={on[e.priority].color} bg={on[e.priority].bg}>
                        {e.priority}
                        {` priority`}
                      </Badge>
                    )}
                    <Badge
                      color={status === `Submitted` ? `var(--mint)` : `var(--ink-soft)`}
                      bg={status === `Submitted` ? `var(--mint-soft)` : `var(--surface)`}
                    >
                      {pct}
                      {`% · `}
                      {status}
                    </Badge>
                  </div>
                </div>
                {a && (
                  <p
                    className="text-xs mb-3 rounded-lg px-3 py-2"
                    style={{
                      background: `var(--coral-soft)`,
                      color: `var(--ink)`,
                    }}
                  >
                    {`Your assignment is due soon. Consider completing the `}
                    {ku(e)?.toLowerCase() || `research`}
                    {` stage today.`}
                  </p>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {rn.map((t) => (
                    <button
                      key={t}
                      onClick={(n) => {
                        n.stopPropagation();
                        S(e.id, t);
                      }}
                      className="flex items-center gap-2 text-left ss-focus"
                    >
                      <span
                        className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${e.stages[t] ? `ss-pop` : ``}`}
                        style={{
                          background: e.stages[t] ? `var(--mint)` : `var(--surface)`,
                          border: `1px solid var(--border)`,
                        }}
                      >
                        {e.stages[t] && <CheckIcon size={13} color="white" />}
                      </span>
                      <span
                        className="text-xs ss-strike"
                        style={{
                          color: e.stages[t] ? `var(--ink-faint)` : `var(--ink)`,
                          textDecoration: e.stages[t] ? `line-through` : `none`,
                        }}
                      >
                        {t}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
          {h.length === 0 && (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              No assignments yet — add your first one above.
            </p>
          )}
        </div>
      </Card>
      <Modal open={o} onClose={() => s(false)} title={c ? `Edit assignment` : `Add assignment`}>
        <Field label="Title">
          <input
            className="ss-input"
            value={p.title}
            onChange={(e) =>
              m((t) => ({
                ...t,
                title: e.target.value,
              }))
            }
            placeholder="e.g. Macroeconomics Essay"
          />
        </Field>
        <Field label="Module">
          {f.length > 0 && !u ? (
            <>
              <select
                className="ss-input"
                value={p.module}
                onChange={(e) =>
                  m((t) => ({
                    ...t,
                    module: e.target.value,
                  }))
                }
              >
                {f.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  d(true);
                  m((e) => ({
                    ...e,
                    module: ``,
                  }));
                }}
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
                autoFocus={f.length > 0}
                className="ss-input"
                value={p.module}
                onChange={(e) =>
                  m((t) => ({
                    ...t,
                    module: e.target.value,
                  }))
                }
                placeholder="Type the module name"
              />
              {f.length > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    d(false);
                    m((e) => ({
                      ...e,
                      module: f[0],
                    }));
                  }}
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
                  You can also add this module in Grade Calculator later to track its grade.
                </p>
              )}
            </>
          )}
        </Field>
        <Field label="Priority">
          <div className="flex gap-2">
            {an.map((e) => (
              <button
                key={e}
                onClick={() =>
                  m((t) => ({
                    ...t,
                    priority: e,
                  }))
                }
                className="flex-1 py-2 rounded-xl text-sm font-semibold ss-focus"
                style={{
                  background: p.priority === e ? on[e].color : `var(--surface-alt)`,
                  color: p.priority === e ? `white` : `var(--ink-soft)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e}
              </button>
            ))}
          </div>
        </Field>
        <DateTimeField
          label="Due date"
          date={p.dueDate}
          time={p.dueTime}
          onDate={(e) =>
            m((t) => ({
              ...t,
              dueDate: e,
            }))
          }
          onTime={(e) =>
            m((t) => ({
              ...t,
              dueTime: e,
            }))
          }
        />
        <Field label="Weighting % (optional)">
          <input
            className="ss-input"
            type="number"
            min="0"
            max="100"
            value={p.weighting}
            onChange={(e) =>
              m((t) => ({
                ...t,
                weighting: e.target.value,
              }))
            }
            placeholder="e.g. 30"
          />
        </Field>
        <p
          className="text-xs mb-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          We'll automatically add Research, Planning, First Draft, Editing, Final Checks and
          Submission — just tick them off as you go.
        </p>
        <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={x}>
          {c ? `Save changes` : `Save assignment`}
        </button>
        {c && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => {
              let t = assignments.find((e) => e.id === c);
              if (t) {
                b(t);
              }
              s(false);
            }}
          >
            Delete assignment
          </button>
        )}
      </Modal>
    </div>
  );
}
