import { useState } from "react";
import { CheckIcon, PlusIcon } from "lucide-react";
import { Card, DateTimeField, Field, Modal, SectionHeader, qc } from "../../components/ui.jsx";
import { useToast } from "../../lib/contexts.js";
import { daysUntil } from "../../lib/dates.js";
const Yu = {
  company: ``,
  role: ``,
  interviewDate: `2026-08-01`,
  interviewTime: ``,
  interviewNotes: ``,
  interviewCompleted: false,
};
export function InterviewsPanel({ placements, setPlacements, goToTab }) {
  let r = useToast(),
    [i, a] = useState(false),
    [o, s] = useState(null),
    [c, l] = useState(Yu),
    u = [...placements].sort(
      (e, t) =>
        new Date(e.interviewDate || `9999-12-31`) - new Date(t.interviewDate || `9999-12-31`),
    ),
    d = () => {
      s(null);
      l(Yu);
      a(true);
    },
    f = (e) => {
      s(e.id);
      l({
        company: e.company,
        role: e.role,
        interviewDate: e.interviewDate || ``,
        interviewTime: e.interviewTime || ``,
        interviewNotes: e.interviewNotes || ``,
        interviewCompleted: e.interviewCompleted,
      });
      a(true);
    },
    p = (e) => {
      setPlacements((t) => t.filter((t) => t.id !== e));
      a(false);
      r(`Interview removed`, {
        tone: `success`,
      });
    },
    m = () => {
      if (!c.company.trim() || !c.role.trim()) {
        r(`Add a company and role first.`, {
          tone: `danger`,
        });
        return;
      }
      if (o) {
        setPlacements((e) =>
          e.map((e) =>
            e.id === o
              ? {
                  ...e,
                  ...c,
                }
              : e,
          ),
        );
        r(`Updated ${c.company}`, {
          tone: `success`,
        });
      } else {
        setPlacements((e) => [
          {
            id: Date.now(),
            ...c,
          },
          ...e,
        ]);
        r(`Added: ${c.company}`, {
          tone: `success`,
        });
      }
      a(false);
    },
    h = (e) => {
      setPlacements((t) =>
        t.map((t) =>
          t.id === e.id
            ? {
                ...t,
                interviewCompleted: !t.interviewCompleted,
              }
            : t,
        ),
      );
      if (!e.interviewCompleted) {
        r(`Marked ${e.company} interview as completed`, {
          tone: `celebrate`,
        });
      }
    };
  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader
          eyebrow="Log every interview you land — no application tracking needed"
          title="Interviews"
          action={
            <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={d}>
              <PlusIcon size={16} />
              {` Add interview`}
            </button>
          }
        />
        {u.length === 0 ? (
          <p
            className="text-sm"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            No interviews logged yet — add your first one above.
          </p>
        ) : (
          <div className="space-y-3">
            {u.map((e) => {
              let t = e.interviewDate ? daysUntil(e.interviewDate) : null;
              return (
                <button
                  key={e.id}
                  onClick={() => f(e)}
                  className="w-full text-left rounded-xl p-3 ss-focus"
                  style={{
                    background: e.interviewCompleted ? `var(--mint-soft)` : `var(--surface-alt)`,
                  }}
                  title="Tap to edit this interview"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="min-w-0">
                      <div
                        className="text-sm font-semibold truncate"
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        {e.company}
                      </div>
                      <div
                        className="text-xs"
                        style={{
                          color: `var(--ink-faint)`,
                        }}
                      >
                        {e.role}
                      </div>
                    </div>
                    <span
                      onClick={(t) => {
                        t.stopPropagation();
                        h(e);
                      }}
                      role="button"
                      tabIndex={0}
                      className={`ss-check w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${e.interviewCompleted ? `ss-pop` : ``}`}
                      style={{
                        background: e.interviewCompleted ? `var(--mint)` : `var(--surface)`,
                        border: `1px solid var(--border)`,
                      }}
                      title="Mark interview completed"
                    >
                      {e.interviewCompleted && <CheckIcon size={14} color="white" />}
                    </span>
                  </div>
                  {e.interviewDate && (
                    <div
                      className="text-xs"
                      style={{
                        color: t !== null && t < 0 ? `var(--ink-faint)` : `var(--ink-soft)`,
                      }}
                    >
                      {qc(e.interviewDate, e.interviewTime)}
                      {t === null
                        ? ``
                        : ` · ${t < 0 ? `passed` : t === 0 ? `today` : `${t}d away`}`}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </Card>
      {goToTab && (
        <button className="ss-btn-ghost text-sm ss-focus" onClick={() => goToTab(`Interview Prep`)}>
          Go to interview prep
        </button>
      )}
      <Modal open={i} onClose={() => a(false)} title={o ? `Edit interview` : `Add interview`}>
        <Field label="Company">
          <input
            className="ss-input"
            value={c.company}
            onChange={(e) =>
              l((t) => ({
                ...t,
                company: e.target.value,
              }))
            }
          />
        </Field>
        <Field label="Role">
          <input
            className="ss-input"
            value={c.role}
            onChange={(e) =>
              l((t) => ({
                ...t,
                role: e.target.value,
              }))
            }
          />
        </Field>
        <DateTimeField
          label="Interview date"
          date={c.interviewDate}
          time={c.interviewTime}
          onDate={(e) =>
            l((t) => ({
              ...t,
              interviewDate: e,
            }))
          }
          onTime={(e) =>
            l((t) => ({
              ...t,
              interviewTime: e,
            }))
          }
        />
        <Field label="Notes (optional)">
          <textarea
            className="ss-input"
            rows={2}
            value={c.interviewNotes}
            onChange={(e) =>
              l((t) => ({
                ...t,
                interviewNotes: e.target.value,
              }))
            }
            placeholder="Format, what to prepare, who you're meeting…"
          />
        </Field>
        <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={m}>
          {o ? `Save changes` : `Add interview`}
        </button>
        {o && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => p(o)}
          >
            Delete interview
          </button>
        )}
      </Modal>
    </div>
  );
}
