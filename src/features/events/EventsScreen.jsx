import { useState } from "react";
import { ChevronRightIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { Badge, Card, DateTimeField, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { Fr, Pr } from "../year/academicPhase.js";
import { useToast } from "../../lib/contexts.js";
import { daysUntil } from "../../lib/dates.js";
const fl = {
  title: ``,
  date: `2026-08-01`,
  time: ``,
  category: `Society event`,
};
export function EventsScreen({ events, setEvents }) {
  let n = useToast(),
    [r, i] = useState(false),
    [a, o] = useState(null),
    [s, c] = useState(fl),
    l = [...events].sort((e, t) => new Date(e.date) - new Date(t.date)),
    u = () => {
      o(null);
      c(fl);
      i(true);
    },
    d = (e) => {
      o(e.id);
      c({
        title: e.title,
        date: e.date,
        time: e.time || ``,
        category: e.category,
      });
      i(true);
    };
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Organise your own university life"
        title="Events"
        action={
          <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={u}>
            <PlusIcon size={16} />
            {` Add event`}
          </button>
        }
      />
      <Card>
        <p
          className="text-xs mb-2"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Tap an event to edit or remove it.
        </p>
        <div className="space-y-2">
          {l.map((e) => {
            let t = Fr[e.category] || Fr.Other,
              n = daysUntil(e.date);
            return (
              <div
                key={e.id}
                role="button"
                tabIndex={0}
                onClick={() => d(e)}
                onKeyDown={(t) => t.key === `Enter` && d(e)}
                className="flex items-center gap-3 py-2.5 border-b cursor-pointer ss-focus rounded-lg"
                style={{
                  borderColor: `var(--border)`,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{
                    background: t.color,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div
                    className="text-sm font-medium truncate"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.title}
                  </div>
                  <div
                    className="text-xs"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {e.date}
                    {e.time ? ` · ${e.time}` : ``}
                  </div>
                </div>
                <Badge color={t.color} bg={t.bg}>
                  {e.category}
                </Badge>
                <span
                  className="ss-mono text-xs w-14 text-right flex-shrink-0"
                  style={{
                    color: n < 0 ? `var(--ink-faint)` : n <= 3 ? `var(--coral)` : `var(--ink-soft)`,
                  }}
                >
                  {n < 0 ? `Passed` : n === 0 ? `Today` : `${n}d`}
                </span>
                <ChevronRightIcon
                  size={15}
                  className="flex-shrink-0"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                />
              </div>
            );
          })}
          {l.length === 0 && (
            <p
              className="text-sm py-4"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              No events yet — add one above.
            </p>
          )}
        </div>
      </Card>
      <Modal open={r} onClose={() => i(false)} title={a === null ? `Add event` : `Edit event`}>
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
            placeholder="e.g. Careers Fair"
          />
        </Field>
        <Field label="Category">
          <select
            className="ss-input"
            value={s.category}
            onChange={(e) =>
              c((t) => ({
                ...t,
                category: e.target.value,
              }))
            }
          >
            {Pr.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </Field>
        <DateTimeField
          label="Date"
          date={s.date}
          time={s.time}
          onDate={(e) =>
            c((t) => ({
              ...t,
              date: e,
            }))
          }
          onTime={(e) =>
            c((t) => ({
              ...t,
              time: e,
            }))
          }
        />
        <button
          className="ss-btn-primary w-full mt-2 ss-focus"
          onClick={() => {
            if (!s.title.trim()) {
              n(`Give the event a title first.`, {
                tone: `danger`,
              });
              return;
            }
            if (a === null) {
              setEvents((e) => [
                ...e,
                {
                  id: Date.now(),
                  ...s,
                },
              ]);
              n(`Added "${s.title}"`, {
                tone: `success`,
              });
            } else {
              setEvents((e) =>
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
            }
            i(false);
          }}
        >
          {a === null ? `Save event` : `Save changes`}
        </button>
        {a !== null && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm flex items-center justify-center gap-1.5 ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => {
              let r = events.find((e) => e.id === a);
              setEvents((e) => e.filter((e) => e.id !== a));
              i(false);
              n(`Removed "${r?.title || `event`}"`, {
                tone: `danger`,
                action: r && {
                  label: `Undo`,
                  onClick: () => setEvents((e) => [...e, r]),
                },
              });
            }}
          >
            <Trash2Icon size={14} />
            {` Remove event`}
          </button>
        )}
      </Modal>
    </div>
  );
}
