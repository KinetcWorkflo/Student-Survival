import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { Card, DateTimeField, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { $ } from "../health/ExercisePlan.jsx";
import { useToast } from "../../lib/contexts.js";
import { daysUntil } from "../../lib/dates.js";
import { formatMoney } from "../../lib/format.js";
export function BillsAndSubscriptions({ bills, setBills }) {
  let n = useToast(),
    [r, i] = useState(null),
    a = [...bills].sort((e, t) => new Date(e.dueDate) - new Date(t.dueDate));
  return (
    <Card>
      <SectionHeader
        eyebrow="Reminders only — never counted in your budget"
        title={`Bills & subscriptions`}
      />
      <div className="space-y-1">
        {a.map((e) => {
          let t = daysUntil(e.dueDate);
          return (
            <button
              key={e.id}
              onClick={() =>
                i({
                  id: e.id,
                  name: e.name,
                  amount: e.amount,
                  dueDate: e.dueDate,
                  dueTime: e.dueTime || ``,
                })
              }
              className="w-full flex items-center gap-3 py-2 text-left ss-focus"
              title="Tap to edit or remove"
            >
              <div className="flex-1 min-w-0">
                <div
                  className="text-sm truncate"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.name}
                </div>
                <div
                  className="text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {t < 0 ? `Passed` : t === 0 ? `Due today` : `In ${t} day${t === 1 ? `` : `s`}`}
                  {e.dueTime ? ` · ${e.dueTime}` : ``}
                </div>
              </div>
              <span
                className="ss-mono text-sm font-semibold flex-shrink-0"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {formatMoney(e.amount)}
              </span>
            </button>
          );
        })}
        {bills.length === 0 && (
          <p
            className="text-sm py-2"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            No bills yet — add rent, utilities or any subscription you pay for.
          </p>
        )}
      </div>
      <button
        className="ss-btn-primary w-full mt-3 flex items-center justify-center gap-1.5 ss-focus"
        onClick={() =>
          i({
            name: ``,
            amount: 0,
            dueDate: $,
            dueTime: ``,
          })
        }
      >
        <PlusIcon size={16} />
        {` Add a bill`}
      </button>
      <Modal open={!!r} onClose={() => i(null)} title={r?.id ? `Edit bill` : `Add a bill`}>
        <Field label="What is it?">
          <input
            className="ss-input"
            autoFocus={true}
            placeholder="e.g. Rent, Spotify, Electricity"
            value={r?.name || ``}
            onChange={(e) =>
              i((t) => ({
                ...t,
                name: e.target.value,
              }))
            }
          />
        </Field>
        <Field label="Amount (£)">
          <input
            className="ss-input"
            type="number"
            min="0"
            step="0.01"
            value={r?.amount ?? 0}
            onChange={(e) =>
              i((t) => ({
                ...t,
                amount: parseFloat(e.target.value) || 0,
              }))
            }
          />
        </Field>
        <DateTimeField
          label="Next due"
          date={r?.dueDate}
          time={r?.dueTime}
          onDate={(e) =>
            i((t) => ({
              ...t,
              dueDate: e,
            }))
          }
          onTime={(e) =>
            i((t) => ({
              ...t,
              dueTime: e,
            }))
          }
        />
        <button
          className="ss-btn-primary w-full mt-1 ss-focus"
          onClick={() => {
            if (!r.name.trim()) {
              n(`Give the bill a name first.`, {
                tone: `danger`,
              });
              return;
            }
            if (!r.dueDate) {
              n(`Set a due date first.`, {
                tone: `danger`,
              });
              return;
            }
            setBills((e) =>
              r.id
                ? e.map((e) =>
                    e.id === r.id
                      ? {
                          ...e,
                          name: r.name.trim(),
                          amount: r.amount,
                          dueDate: r.dueDate,
                          dueTime: r.dueTime || ``,
                        }
                      : e,
                  )
                : [
                    ...e,
                    {
                      id: Date.now(),
                      name: r.name.trim(),
                      amount: r.amount,
                      dueDate: r.dueDate,
                      dueTime: r.dueTime || ``,
                    },
                  ],
            );
            n(r.id ? `Bill updated` : `${r.name.trim()} added`, {
              tone: `default`,
            });
            i(null);
          }}
        >
          {r?.id ? `Save changes` : `Add bill`}
        </button>
        {r?.id && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => {
              setBills((e) => e.filter((e) => e.id !== r.id));
              i(null);
              n(`Bill removed`, {
                tone: `default`,
              });
            }}
          >
            Remove bill
          </button>
        )}
      </Modal>
    </Card>
  );
}
