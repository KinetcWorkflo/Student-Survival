import { useState } from "react";
import { CheckIcon, PlusIcon } from "lucide-react";
import { Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { useToast } from "../../lib/contexts.js";
export function CvChecklist({ cvChecklist, setCvChecklist }) {
  let n = useToast(),
    [r, i] = useState(``),
    [a, o] = useState(null),
    s = cvChecklist.filter((e) => e.done).length,
    c = (e) =>
      setCvChecklist((t) =>
        t.map((t) =>
          t.id === e
            ? {
                ...t,
                done: !t.done,
              }
            : t,
        ),
      ),
    l = () => {
      let e = r.trim();
      if (e) {
        setCvChecklist((t) => [
          ...t,
          {
            id: Date.now(),
            label: e,
            done: false,
          },
        ]);
        i(``);
      }
    },
    u = (e) =>
      o({
        id: e.id,
        label: e.label,
      });
  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader
          eyebrow="Tick, add, or tap to edit anything"
          title="CV checklist"
          action={
            <span
              className="text-xs ss-mono"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {s}/{cvChecklist.length}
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
              width: `${cvChecklist.length > 0 ? (s / cvChecklist.length) * 100 : 0}%`,
              background: `var(--mint)`,
              transition: `width .3s ease`,
            }}
          />
        </div>
        <div className="space-y-1">
          {cvChecklist.map((e) => (
            <div key={e.id} className="flex items-center gap-3 py-1.5">
              <button
                onClick={() => c(e.id)}
                className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${e.done ? `ss-pop` : ``}`}
                style={{
                  background: e.done ? `var(--mint)` : `var(--surface-alt)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e.done && <CheckIcon size={13} color="white" />}
              </button>
              <button
                onClick={() => u(e)}
                className="text-sm flex-1 text-left ss-strike ss-focus"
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
          {cvChecklist.length === 0 && (
            <p
              className="text-sm py-2"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Nothing on your checklist — add your first item below.
            </p>
          )}
        </div>
        <div
          className="flex items-center gap-2 mt-4 pt-4 border-t"
          style={{
            borderColor: `var(--border)`,
          }}
        >
          <input
            className="ss-input"
            placeholder="Add a checklist item…"
            value={r}
            onChange={(e) => i(e.target.value)}
            onKeyDown={(e) => e.key === `Enter` && l()}
          />
          <button
            className="ss-btn-primary ss-focus flex-shrink-0"
            onClick={l}
            disabled={!r.trim()}
          >
            <PlusIcon size={16} />
          </button>
        </div>
      </Card>
      <Modal open={!!a} onClose={() => o(null)} title="Edit checklist item">
        <Field label="Item">
          <input
            className="ss-input"
            value={a?.label || ``}
            onChange={(e) =>
              o((t) => ({
                ...t,
                label: e.target.value,
              }))
            }
          />
        </Field>
        <button
          className="ss-btn-primary w-full mt-1 ss-focus"
          onClick={() => {
            if (!a.label.trim()) {
              n(`Give it some text first.`, {
                tone: `danger`,
              });
              return;
            }
            setCvChecklist((e) =>
              e.map((e) =>
                e.id === a.id
                  ? {
                      ...e,
                      label: a.label.trim(),
                    }
                  : e,
              ),
            );
            o(null);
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
            setCvChecklist((e) => e.filter((e) => e.id !== a.id));
            o(null);
            n(`Removed`, {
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
