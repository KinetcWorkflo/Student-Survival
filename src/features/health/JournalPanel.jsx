import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { $ } from "./ExercisePlan.jsx";
import { useToast } from "../../lib/contexts.js";
export function JournalPanel({ entries, setEntries }) {
  let n = useToast(),
    [r, i] = useState(``),
    [a, o] = useState(null),
    [s, c] = useState({}),
    l = (e) =>
      e.length > 220 ||
      e.split(`
`).length > 4;
  return (
    <Card>
      <SectionHeader eyebrow="Private to you — nothing here is shared" title="Journal" />
      <textarea
        className="ss-input mb-2"
        rows={7}
        style={{
          resize: `vertical`,
          lineHeight: 1.6,
          minHeight: 150,
        }}
        placeholder="What's on your mind today? Nobody else sees this — write as much or as little as you want."
        value={r}
        onChange={(e) => i(e.target.value)}
      />
      <button
        className="ss-btn-primary w-full text-sm ss-focus"
        onClick={() => {
          if (r.trim()) {
            setEntries((e) => [
              {
                id: Date.now(),
                date: $,
                text: r.trim(),
              },
              ...e,
            ]);
            i(``);
            n(`Entry saved — private to you, it isn't shared anywhere.`, {
              tone: `default`,
            });
          }
        }}
        disabled={!r.trim()}
      >
        Save entry
      </button>
      <div className="space-y-2 mt-4">
        {entries.map((e) => {
          let t = l(e.text),
            n = !!s[e.id];
          return (
            <div
              key={e.id}
              className="rounded-xl p-3"
              style={{
                background: `var(--surface-alt)`,
              }}
            >
              <div
                className="text-xs mb-1"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {e.date}
              </div>
              <button
                onClick={() =>
                  o({
                    id: e.id,
                    text: e.text,
                  })
                }
                className="w-full text-left ss-focus block"
                title="Tap to edit or delete this entry"
              >
                <p
                  className="text-sm leading-relaxed whitespace-pre-line break-words"
                  style={{
                    color: `var(--ink)`,
                    ...(t && !n
                      ? {
                          display: `-webkit-box`,
                          WebkitLineClamp: 4,
                          WebkitBoxOrient: `vertical`,
                          overflow: `hidden`,
                        }
                      : {}),
                  }}
                >
                  {e.text}
                </p>
              </button>
              {t && (
                <div className="flex justify-end mt-1">
                  <button
                    onClick={() =>
                      c((t) => ({
                        ...t,
                        [e.id]: !n,
                      }))
                    }
                    className="flex items-center gap-1 text-xs ss-focus rounded-lg px-1.5 py-1"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {n ? `Hide` : `Show more`}
                    <ChevronDownIcon
                      size={13}
                      style={{
                        transform: n ? `rotate(180deg)` : `none`,
                        transition: `transform .2s ease`,
                      }}
                    />
                  </button>
                </div>
              )}
            </div>
          );
        })}
        {entries.length === 0 && (
          <p
            className="text-sm"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            No entries yet — the box above is a good place to start.
          </p>
        )}
      </div>
      <Modal open={!!a} onClose={() => o(null)} title="Edit entry">
        <Field label="Your entry">
          <textarea
            className="ss-input"
            rows={9}
            style={{
              resize: `vertical`,
              lineHeight: 1.6,
              minHeight: 190,
            }}
            value={a?.text || ``}
            onChange={(e) =>
              o((t) => ({
                ...t,
                text: e.target.value,
              }))
            }
          />
        </Field>
        <button
          className="ss-btn-primary w-full mt-1 ss-focus"
          onClick={() => {
            if (!a.text.trim()) {
              n(`Write something first, or delete the entry.`, {
                tone: `danger`,
              });
              return;
            }
            setEntries((e) =>
              e.map((e) =>
                e.id === a.id
                  ? {
                      ...e,
                      text: a.text.trim(),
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
            setEntries((e) => e.filter((e) => e.id !== a.id));
            o(null);
            n(`Entry deleted`, {
              tone: `default`,
            });
          }}
        >
          Delete entry
        </button>
      </Modal>
    </Card>
  );
}
