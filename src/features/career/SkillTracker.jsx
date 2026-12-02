import { useState } from "react";
import { PlusIcon, TargetIcon, Trash2Icon } from "lucide-react";
import { Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { ds, us } from "../../data/seed.js";
import { Q } from "../finance/financeLogic.js";
import { useToast } from "../../lib/contexts.js";
export function SkillTracker({ skillTracker, setSkillTracker }) {
  let n = useToast(),
    [r, i] = useState({
      technical: ``,
      soft: ``,
    }),
    a = (a) => {
      let o = r[a].trim();
      if (o) {
        if (skillTracker[a].some((e) => e.skill.toLowerCase() === o.toLowerCase())) {
          n(`That skill is already on your list.`, {
            tone: `danger`,
          });
          return;
        }
        setSkillTracker((e) => ({
          ...e,
          [a]: [
            ...e[a],
            {
              skill: o,
              status: `Learning`,
            },
          ],
        }));
        i((e) => ({
          ...e,
          [a]: ``,
        }));
      }
    },
    o = (e, n) =>
      setSkillTracker((t) => ({
        ...t,
        [e]: t[e].filter((e, t) => t !== n),
      })),
    [s, c] = useState(null),
    l = (t, n) =>
      c({
        group: t,
        idx: n,
        name: skillTracker[t][n].skill,
        status: skillTracker[t][n].status,
      }),
    u = () => {
      let e = s.name.trim();
      if (!e) {
        n(`Give the skill a name first.`, {
          tone: `danger`,
        });
        return;
      }
      setSkillTracker((t) => ({
        ...t,
        [s.group]: t[s.group].map((t, n) =>
          n === s.idx
            ? {
                skill: e,
                status: s.status,
              }
            : t,
        ),
      }));
      c(null);
      n(`${e} updated`, {
        tone: `success`,
      });
    },
    d = () => {
      let r = skillTracker[s.group][s.idx];
      o(s.group, s.idx);
      c(null);
      n(`${r.skill} removed`, {
        tone: `danger`,
        action: {
          label: `Undo`,
          onClick: () =>
            setSkillTracker((e) => ({
              ...e,
              [s.group]: [...e[s.group], r],
            })),
        },
      });
    },
    f = (e, r) => {
      setSkillTracker((t) => {
        let i = t[e],
          a = i[r].status,
          o = us[(us.indexOf(a) + 1) % us.length];
        if (o === `Completed`) {
          n(`${i[r].skill} marked as completed`, {
            tone: `celebrate`,
          });
        }
        return {
          ...t,
          [e]: i.map((e, t) =>
            t === r
              ? {
                  ...e,
                  status: o,
                }
              : e,
          ),
        };
      });
    },
    p = (t, n, o) => {
      let s = skillTracker[n];
      return (
        <Card>
          <SectionHeader
            title={t}
            action={
              <span
                className="text-xs ss-mono"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {s.length > 0
                  ? Math.round((s.filter((e) => e.status === `Completed`).length / s.length) * 100)
                  : 0}
                % completed
              </span>
            }
          />
          <div className="flex gap-2 mb-3">
            <input
              className="ss-input"
              placeholder={o}
              value={r[n]}
              onChange={(e) =>
                i((t) => ({
                  ...t,
                  [n]: e.target.value,
                }))
              }
              onKeyDown={(e) => e.key === `Enter` && a(n)}
            />
            <button className="ss-btn-ghost flex-shrink-0 ss-focus" onClick={() => a(n)}>
              <PlusIcon size={16} />
            </button>
          </div>
          <div className="space-y-1">
            {s.map((e, t) => {
              let r = ds[e.status];
              return (
                <div
                  key={e.skill}
                  className="flex items-center justify-between py-2 border-b"
                  style={{
                    borderColor: `var(--border)`,
                  }}
                >
                  <button
                    onClick={() => l(n, t)}
                    className="text-sm flex-1 text-left ss-focus rounded-lg py-0.5"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.skill}
                  </button>
                  <button
                    onClick={() => f(n, t)}
                    className="ss-badge ss-focus flex-shrink-0"
                    style={{
                      color: r.color,
                      background: r.bg,
                      cursor: `pointer`,
                      border: `none`,
                    }}
                  >
                    {e.status}
                  </button>
                </div>
              );
            })}
            {s.length === 0 && (
              <p
                className="text-sm py-2"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {`No `}
                {t.toLowerCase()}
                {` added yet.`}
              </p>
            )}
          </div>
          <p
            className="text-xs mt-2"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Tap a skill to rename or remove it. Tap its status to cycle Learning → Developing →
            Completed.
          </p>
        </Card>
      );
    },
    m = [...skillTracker.technical, ...skillTracker.soft],
    h = m.filter((e) => e.status === `Learning`),
    g = m.filter((e) => e.status === `Developing`),
    v = m.filter((e) => e.status === `Completed`),
    y = m.length
      ? v.length === m.length
        ? {
            title: `Everything's finished — raise the bar`,
            body: `All ${m.length} of your skills are marked Completed. That usually means the list is too easy rather than that you're done. Add two harder ones, and make sure each finished skill is evidenced by a real piece of experience.`,
          }
        : h.length >= m.length * 0.6
          ? {
              title: `Too many at once`,
              body: `${h.length} of your ${m.length} skills are still at Learning. Spreading effort across all of them is why none move. Pick the one most relevant to the roles you want and push just that to Developing this month.`,
            }
          : g.length >= 3 && v.length === 0
            ? {
                title: `Nothing has crossed the line`,
                body: `${g.length} skills are Developing and none are Completed. A skill only counts in an interview when you can point at something you built with it — finish one properly rather than nudging three along.`,
              }
            : v.length >= 5
              ? {
                  title: `Evidence what you've finished`,
                  body: `${v.length} completed skills is a strong base. The gap now is proof: each one should map to a project, a role or a piece of work in your Experience section.`,
                }
              : {
                  title: `Keep the pipeline moving`,
                  body: `${v.length} completed, ${g.length} developing, ${h.length} still learning. That's a healthy spread — move the oldest Developing skill over the line next.`,
                }
      : {
          title: `Start with three`,
          body: `Add three skills you already use — a spreadsheet tool, something from your course, and one you'd claim in an interview. You can't plan progress against an empty list.`,
        };
  return (
    <div className="space-y-6">
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="rounded-full p-2.5 flex-shrink-0"
            style={{
              background: `var(--surface)`,
            }}
          >
            <TargetIcon
              size={18}
              style={{
                color: `var(--cobalt)`,
              }}
            />
          </div>
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--cobalt)`,
              }}
            >
              {y.title}
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink)`,
              }}
            >
              {y.body}
            </p>
          </div>
        </div>
      </Card>
      {p(`Technical skills`, `technical`, `e.g. Excel, SQL, Python`)}
      {p(`Soft skills`, `soft`, `e.g. Leadership, Communication`)}
      <Modal open={!!s} onClose={() => c(null)} title="Edit skill">
        <Field label="Skill">
          <input
            className="ss-input"
            value={s?.name || ``}
            onChange={(e) =>
              c((t) => ({
                ...t,
                name: e.target.value,
              }))
            }
            onKeyDown={(e) => e.key === `Enter` && u()}
          />
        </Field>
        <Field label="Confidence">
          <div className="flex gap-1.5">
            {us.map((e) => (
              <button
                key={e}
                onClick={() =>
                  c((t) => ({
                    ...t,
                    status: e,
                  }))
                }
                className="flex-1 px-2 py-2 rounded-lg text-xs font-semibold ss-focus"
                style={{
                  background: s?.status === e ? ds[e].color : `var(--surface-alt)`,
                  color: s?.status === e ? `#fff` : `var(--ink-soft)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e}
              </button>
            ))}
          </div>
        </Field>
        <button className="ss-btn-primary w-full mt-2 ss-focus" onClick={u}>
          Save changes
        </button>
        <button
          className="ss-btn-ghost w-full mt-2 text-sm flex items-center justify-center gap-1.5 ss-focus"
          style={{
            color: `var(--coral)`,
          }}
          onClick={d}
        >
          <Trash2Icon size={14} />
          {` Remove skill`}
        </button>
      </Modal>
    </div>
  );
}
