import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { EditableList } from "../../components/EditableList.jsx";
import { Badge, Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { _s, gs } from "../../data/seed.js";
import { useToast } from "../../lib/contexts.js";
const od = {
  Project: `Turn a coursework project into something you can point to — even a strong essay or dataset analysis counts.`,
  Society: `Join a society related to your course or a career path you're curious about — attending regularly is enough to start.`,
  "Part-time job": `Any part-time or vacation job builds real, employer-relevant skills — it doesn't need to be related to your course.`,
  Volunteering: `University volunteering schemes are usually flexible around term time and look genuinely good on a CV.`,
  Competition: `Case competitions and hackathons are a fast way to build teamwork and problem-solving evidence in a single weekend.`,
};
const sd = {
  title: ``,
  type: `Project`,
  skills: [],
  reflection: ``,
};
export function ExperienceSnapshot({ experienceItems, setExperienceItems }) {
  let n = useToast(),
    [r, i] = useState(false),
    [a, o] = useState(null),
    [s, c] = useState(sd),
    l = () => {
      o(null);
      c({
        ...sd,
        skills: _s.Project || [],
      });
      i(true);
    },
    u = (e) => {
      o(e.id);
      c({
        title: e.title,
        type: e.type,
        skills: e.skills || [],
        reflection: e.reflection || ``,
      });
      i(true);
    },
    d = (e) => {
      let r = _s[e] || [];
      setExperienceItems((t) => [
        {
          id: Date.now(),
          title: `New ${e.toLowerCase()}`,
          type: e,
          skills: r,
          reflection: ``,
        },
        ...t,
      ]);
      n(`Added — tap it to customise`, {
        tone: `success`,
      });
    },
    f = (e) => {
      setExperienceItems((t) => t.filter((t) => t.id !== e));
      i(false);
    },
    p = () => {
      if (!s.title.trim()) {
        n(`Give it a title first.`, {
          tone: `danger`,
        });
        return;
      }
      if (a) {
        setExperienceItems((e) =>
          e.map((e) =>
            e.id === a
              ? {
                  ...e,
                  ...s,
                }
              : e,
          ),
        );
        n(`Updated "${s.title}"`, {
          tone: `success`,
        });
      } else {
        setExperienceItems((e) => [
          {
            id: Date.now(),
            ...s,
          },
          ...e,
        ]);
        n(`Added "${s.title}"`, {
          tone: `success`,
        });
      }
      i(false);
    },
    m = (e) =>
      c((t) => ({
        ...t,
        type: e,
        skills: a ? t.skills : _s[e] || [],
      })),
    h = (e) =>
      c((t) =>
        t.skills.includes(e)
          ? t
          : {
              ...t,
              skills: [...t.skills, e],
            },
      ),
    g = (e) =>
      c((t) => ({
        ...t,
        skills: t.skills.filter((t) => t !== e),
      })),
    v = new Set(experienceItems.flatMap((e) => e.skills));
  return (
    <div className="space-y-6">
      <Card
        style={{
          background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
          borderColor: `transparent`,
        }}
      >
        <SectionHeader eyebrow="Your evidence so far" title="Experience snapshot" />
        <div className="flex items-center gap-6">
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {experienceItems.length}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              activities logged
            </div>
          </div>
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {v.size}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              employer-facing skills demonstrated
            </div>
          </div>
        </div>
      </Card>
      <Card>
        <SectionHeader
          eyebrow="Tap one to add it instantly — always here whenever you want ideas"
          title="Ideas to build experience this month"
        />
        <div className="space-y-3">
          {gs.map((e) => (
            <div
              key={e}
              className="flex items-start justify-between gap-3 rounded-xl p-3"
              style={{
                background: `var(--surface-alt)`,
              }}
            >
              <div className="min-w-0">
                <div
                  className="text-sm font-semibold mb-0.5"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e}
                </div>
                <p
                  className="text-xs leading-relaxed"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {od[e]}
                </p>
              </div>
              <button onClick={() => d(e)} className="ss-btn-ghost text-xs flex-shrink-0 ss-focus">
                + Add
              </button>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionHeader
          eyebrow="Tap an activity to customise it"
          title="Your experience"
          action={
            <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={l}>
              <PlusIcon size={16} />
              {` Add activity`}
            </button>
          }
        />
        <div className="space-y-3">
          {experienceItems.map((e) => (
            <button
              key={e.id}
              onClick={() => u(e)}
              className="w-full text-left rounded-xl p-4 ss-focus"
              style={{
                background: `var(--surface-alt)`,
              }}
              title="Tap to customise this activity"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className="text-sm font-semibold flex-1 min-w-0 truncate"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.title}
                </span>
                <Badge color="var(--cobalt)" bg="var(--cobalt-soft)">
                  {e.type}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {e.skills.map((e) => (
                  <Badge
                    key={e}
                    color="var(--mint)"
                    bg="var(--mint-soft)"
                    className="text-[10px] px-2 py-0.5"
                  >
                    {e}
                  </Badge>
                ))}
                {e.skills.length === 0 && (
                  <span
                    className="text-xs"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    No skills added yet
                  </span>
                )}
              </div>
              {e.reflection && (
                <p
                  className="text-xs mt-2 truncate"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {e.reflection}
                </p>
              )}
            </button>
          ))}
          {experienceItems.length === 0 && (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Nothing added yet — add your first activity above.
            </p>
          )}
        </div>
      </Card>
      <Modal open={r} onClose={() => i(false)} title={a ? `Edit activity` : `Add activity`}>
        <Field label="Title">
          <input
            className="ss-input"
            value={s.title}
            onChange={(e) =>
              c((t) => ({
                ...t,
                title: e.target.value,
              }))
            }
            placeholder="e.g. Debating society treasurer"
          />
        </Field>
        <Field label="Type">
          <select className="ss-input" value={s.type} onChange={(e) => m(e.target.value)}>
            {gs.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Skills gained">
          <EditableList
            items={s.skills}
            onAdd={h}
            onRemove={g}
            placeholder="Type a skill and press enter"
          />
        </Field>
        <Field label="Reflection (optional)">
          <textarea
            className="ss-input"
            rows={2}
            value={s.reflection}
            onChange={(e) =>
              c((t) => ({
                ...t,
                reflection: e.target.value,
              }))
            }
            placeholder="What did you actually do? A sentence or two — this becomes your CV bullet or interview story."
          />
        </Field>
        <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={p}>
          {a ? `Save changes` : `Save activity`}
        </button>
        {a && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => f(a)}
          >
            Delete activity
          </button>
        )}
      </Modal>
    </div>
  );
}
