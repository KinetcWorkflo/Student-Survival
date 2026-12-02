import { useState } from "react";
import { CheckIcon, PlusIcon } from "lucide-react";
import { Badge, Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { ls } from "../../data/seed.js";
import { useToast } from "../../lib/contexts.js";
export function CareerRoadmap({
  profile,
  roadmapChecks,
  setRoadmapChecks,
  customRoadmapItems,
  setCustomRoadmapItems,
  roadmapItemEdits,
  setRoadmapItemEdits,
  roadmapRemovedItems,
  setRoadmapRemovedItems,
}) {
  let l = useToast(),
    u = Object.keys(ls),
    [d, f] = useState({}),
    [p, m] = useState(null),
    h = (e, t) =>
      setRoadmapChecks((n) => ({
        ...n,
        [e]: n[e].map((e, n) => (n === t ? !e : e)),
      })),
    g = (e, t) =>
      setCustomRoadmapItems((n) => ({
        ...n,
        [e]: (n[e] || []).map((e) =>
          e.id === t
            ? {
                ...e,
                done: !e.done,
              }
            : e,
        ),
      })),
    v = (e, t) =>
      setCustomRoadmapItems((n) => ({
        ...n,
        [e]: (n[e] || []).filter((e) => e.id !== t),
      })),
    y = (e) => {
      let t = (d[e] || ``).trim();
      if (t) {
        setCustomRoadmapItems((n) => ({
          ...n,
          [e]: [
            ...(n[e] || []),
            {
              id: Date.now(),
              label: t,
              done: false,
            },
          ],
        }));
        f((t) => ({
          ...t,
          [e]: ``,
        }));
      }
    },
    b = (e, t, n) =>
      m({
        kind: `builtin`,
        year: e,
        idx: t,
        label: n,
      }),
    x = (e, t) =>
      m({
        kind: `custom`,
        year: e,
        id: t.id,
        label: t.label,
      });
  return (
    <div className="space-y-6">
      <p
        className="text-sm"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        What you should be focusing on, based on where you are in your degree — these are just a
        starting point, so tick items off, edit or remove any that don't fit, or add your own for
        each year.
      </p>
      {u.map((n) => {
        let i = ls[n],
          o = roadmapChecks[n] || i.items.map(() => false),
          c = roadmapRemovedItems[n] || [],
          l = roadmapItemEdits[n] || {},
          u = customRoadmapItems[n] || [],
          p = o.filter((e, t) => !c.includes(t)),
          m = p.length + u.length,
          _ = p.filter(Boolean).length + u.filter((e) => e.done).length,
          v = m > 0 ? Math.round((_ / m) * 100) : 0,
          S = n === profile.year;
        return (
          <Card
            key={n}
            style={
              S
                ? {
                    borderColor: `var(--cobalt)`,
                    borderWidth: 2,
                  }
                : {}
            }
          >
            <SectionHeader
              eyebrow={i.focus}
              title={n}
              action={
                S && (
                  <Badge color="var(--cobalt)" bg="var(--cobalt-soft)">
                    You are here
                  </Badge>
                )
              }
            />
            <div
              className="h-2 rounded-full overflow-hidden mb-3"
              style={{
                background: `var(--ring-track)`,
              }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${v}%`,
                  background: `var(--cobalt)`,
                  transition: `width .4s ease`,
                }}
              />
            </div>
            <div className="space-y-1">
              {i.items.map((e, t) => {
                if (c.includes(t)) {
                  return null;
                }
                let r = l[t] ?? e;
                return (
                  <div key={t} className="flex items-center gap-3 py-1.5">
                    <button
                      onClick={() => h(n, t)}
                      className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${o[t] ? `ss-pop` : ``}`}
                      style={{
                        background: o[t] ? `var(--mint)` : `var(--surface-alt)`,
                        border: `1px solid var(--border)`,
                      }}
                    >
                      {o[t] && <CheckIcon size={13} color="white" />}
                    </button>
                    <button
                      onClick={() => b(n, t, r)}
                      className="text-sm ss-strike flex-1 text-left ss-focus"
                      style={{
                        color: o[t] ? `var(--ink-faint)` : `var(--ink)`,
                        textDecoration: o[t] ? `line-through` : `none`,
                      }}
                      title="Tap to edit or remove this item"
                    >
                      {r}
                    </button>
                  </div>
                );
              })}
              {u.map((e) => (
                <div key={e.id} className="flex items-center gap-3 py-1.5">
                  <button
                    onClick={() => g(n, e.id)}
                    className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${e.done ? `ss-pop` : ``}`}
                    style={{
                      background: e.done ? `var(--mint)` : `var(--surface-alt)`,
                      border: `1px solid var(--border)`,
                    }}
                  >
                    {e.done && <CheckIcon size={13} color="white" />}
                  </button>
                  <button
                    onClick={() => x(n, e)}
                    className="text-sm ss-strike flex-1 text-left ss-focus"
                    style={{
                      color: e.done ? `var(--ink-faint)` : `var(--ink)`,
                      textDecoration: e.done ? `line-through` : `none`,
                    }}
                    title="Tap to edit or remove this item"
                  >
                    {e.label}
                  </button>
                </div>
              ))}
            </div>
            <div
              className="flex items-center gap-2 mt-3 pt-3 border-t"
              style={{
                borderColor: `var(--border)`,
              }}
            >
              <input
                className="ss-input"
                style={{
                  padding: `6px 10px`,
                  fontSize: 13,
                }}
                placeholder="Add your own item…"
                value={d[n] || ``}
                onChange={(e) =>
                  f((t) => ({
                    ...t,
                    [n]: e.target.value,
                  }))
                }
                onKeyDown={(e) => e.key === `Enter` && y(n)}
              />
              <button
                className="ss-btn-ghost ss-focus flex-shrink-0"
                style={{
                  padding: `6px 10px`,
                }}
                onClick={() => y(n)}
                disabled={!(d[n] || ``).trim()}
              >
                <PlusIcon size={14} />
              </button>
            </div>
          </Card>
        );
      })}
      <Modal open={!!p} onClose={() => m(null)} title="Edit roadmap item">
        <Field label="Item">
          <input
            className="ss-input"
            value={p?.label || ``}
            onChange={(e) =>
              m((t) => ({
                ...t,
                label: e.target.value,
              }))
            }
            placeholder="e.g. Join 1–2 societies"
          />
        </Field>
        <button
          className="ss-btn-primary w-full mt-1 ss-focus"
          onClick={() => {
            if (!p.label.trim()) {
              l(`Give the item some text first.`, {
                tone: `danger`,
              });
              return;
            }
            let e = p.label.trim();
            if (p.kind === `builtin`) {
              let { year, idx } = p;
              setRoadmapItemEdits((r) => ({
                ...r,
                [year]: {
                  ...(r[year] || {}),
                  [idx]: e,
                },
              }));
            } else {
              let { year: t, id } = p;
              setCustomRoadmapItems((r) => ({
                ...r,
                [t]: (r[t] || []).map((t) =>
                  t.id === id
                    ? {
                        ...t,
                        label: e,
                      }
                    : t,
                ),
              }));
            }
            m(null);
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
            if (p.kind === `builtin`) {
              let { year: e, idx: t } = p;
              setRoadmapRemovedItems((n) => ({
                ...n,
                [e]: [...(n[e] || []), t],
              }));
            } else {
              v(p.year, p.id);
            }
            m(null);
            l(`Item removed`, {
              tone: `success`,
            });
          }}
        >
          Remove item
        </button>
      </Modal>
    </div>
  );
}
