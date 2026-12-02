import { useState } from "react";
import { PartyPopperIcon, PiggyBankIcon, PlusIcon } from "lucide-react";
import { Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { Q } from "./financeLogic.js";
import { useToast } from "../../lib/contexts.js";
import { formatLongDate } from "../../lib/dates.js";
import { formatMoney } from "../../lib/format.js";
import { today } from "../../lib/dataMode.js";
function fu(e, t) {
  if (e.target <= 0 || e.current >= e.target) {
    return null;
  }
  let n = e.target - e.current;
  if (t <= 0) {
    return `Set a savings allocation in Finance › Budget to start tracking a completion date.`;
  }
  let r = n / t;
  return r <= 4
    ? `You're close — at your current savings rate you'll hit this goal within a month.`
    : r > 26
      ? `At your current savings rate this will take over 6 months — consider increasing your Savings allocation in the Planner if it's a priority.`
      : null;
}
export function SavingsGoals({ tips, goals, setGoals, weeklyRate }) {
  let i = useToast(),
    [a, o] = useState(false),
    [s, c] = useState(null),
    [l, u] = useState({
      name: ``,
      target: 200,
      current: 0,
    }),
    d = () => {
      c(null);
      u({
        name: ``,
        target: 200,
        current: 0,
      });
      o(true);
    },
    f = (e) => {
      c(e.id);
      u({
        name: e.name,
        target: e.target,
        current: e.current,
      });
      o(true);
    },
    p = (e) => {
      setGoals((t) => t.filter((t) => t.id !== e));
      o(false);
    };
  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader
          eyebrow="Emergency Fund, Holiday, Laptop, Driving Lessons, Deposit…"
          title="Your savings goals"
          action={
            <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={d}>
              <PlusIcon size={16} />
              {` Add goal`}
            </button>
          }
        />
        <div className="space-y-4">
          {goals.map((e) => {
            let t = e.target > 0 ? Math.min(100, Math.round((e.current / e.target) * 100)) : 0,
              n = Math.max(0, e.target - e.current),
              i = weeklyRate > 0 ? Math.ceil(n / weeklyRate) : null,
              a =
                i !== null && n > 0
                  ? formatLongDate(new Date(today().getTime() + i * 7 * 864e5))
                  : null,
              o = e.current >= e.target && e.target > 0,
              s = !o && t >= 90,
              c = fu(e, weeklyRate);
            return (
              <button
                key={e.id}
                onClick={() => f(e)}
                className="w-full text-left rounded-xl p-4 ss-focus"
                style={{
                  background: o ? `var(--mint-soft)` : `var(--surface-alt)`,
                }}
                title="Tap to edit this goal"
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-sm font-semibold flex items-center gap-1.5"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {o && (
                      <PartyPopperIcon
                        size={14}
                        style={{
                          color: `var(--mint)`,
                        }}
                      />
                    )}
                    {e.name}
                  </span>
                  <span
                    className="ss-mono text-sm font-semibold"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {formatMoney(e.current)}
                    {` / `}
                    {formatMoney(e.target)}
                  </span>
                </div>
                <div
                  className="h-2.5 rounded-full overflow-hidden"
                  style={{
                    background: `var(--ring-track)`,
                  }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${t}%`,
                      background: `var(--mint)`,
                      transition: `width .5s ease`,
                    }}
                  />
                </div>
                <div
                  className="flex items-center justify-between mt-2 text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  <span>
                    {t}
                    {`% there · `}
                    {formatMoney(n)}
                    {` to go`}
                  </span>
                  <span>
                    {a
                      ? `Estimated: ${a}`
                      : o
                        ? ``
                        : `Add a savings allocation in Budget to estimate a date`}
                  </span>
                </div>
                {o && (
                  <p
                    className="text-xs mt-2 font-semibold"
                    style={{
                      color: `var(--mint)`,
                    }}
                  >
                    Goal reached! Consider setting your next one.
                  </p>
                )}
                {s && (
                  <p
                    className="text-xs mt-2 font-semibold"
                    style={{
                      color: `var(--amber)`,
                    }}
                  >
                    {`Almost there — just `}
                    {formatMoney(n)}
                    {` to go!`}
                  </p>
                )}
                {!o && !s && c && (
                  <p
                    className="text-xs mt-2"
                    style={{
                      color: `var(--ink-soft)`,
                    }}
                  >
                    {c}
                  </p>
                )}
              </button>
            );
          })}
          {goals.length === 0 && (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              No savings goals yet — add your first one above.
            </p>
          )}
        </div>
      </Card>
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <SectionHeader title="Tips for building your savings" />
        <div className="space-y-2">
          {tips.map((e, t) => (
            <div key={t} className="flex items-start gap-2.5 text-sm">
              <PiggyBankIcon
                size={14}
                className="flex-shrink-0 mt-0.5"
                style={{
                  color: `var(--cobalt)`,
                }}
              />
              <span
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e}
              </span>
            </div>
          ))}
        </div>
      </Card>
      <Modal open={a} onClose={() => o(false)} title={s ? `Edit savings goal` : `Add savings goal`}>
        <Field label="Goal name">
          <input
            className="ss-input"
            value={l.name}
            onChange={(e) =>
              u((t) => ({
                ...t,
                name: e.target.value,
              }))
            }
            placeholder="e.g. Emergency Fund, Laptop, Deposit"
          />
        </Field>
        <Field label="Target amount">
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="50"
              max="3000"
              step="10"
              className="ss-range flex-1"
              value={Math.min(l.target, 3e3)}
              onChange={(e) =>
                u((t) => ({
                  ...t,
                  target: parseFloat(e.target.value),
                }))
              }
            />
            <input
              type="number"
              min="0"
              step="1"
              className="ss-input"
              style={{
                width: 92,
                padding: `8px 10px`,
                flexShrink: 0,
              }}
              value={l.target}
              onChange={(e) =>
                u((t) => ({
                  ...t,
                  target: parseFloat(e.target.value) || 0,
                }))
              }
              placeholder="£"
            />
          </div>
          <p
            className="text-xs mt-1"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Type an amount directly if it's above the slider's range.
          </p>
        </Field>
        <Field label="Already saved">
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="0"
              max={Math.max(l.target, 1)}
              step="5"
              className="ss-range flex-1"
              value={Math.min(l.current, l.target)}
              onChange={(e) =>
                u((t) => ({
                  ...t,
                  current: parseFloat(e.target.value),
                }))
              }
            />
            <input
              type="number"
              min="0"
              step="1"
              className="ss-input"
              style={{
                width: 92,
                padding: `8px 10px`,
                flexShrink: 0,
              }}
              value={l.current}
              onChange={(e) =>
                u((t) => ({
                  ...t,
                  current: parseFloat(e.target.value) || 0,
                }))
              }
              placeholder="£"
            />
          </div>
        </Field>
        <button
          className="ss-btn-primary w-full mt-2 ss-focus"
          onClick={() => {
            if (!l.name.trim()) {
              i(`Give the goal a name first.`, {
                tone: `danger`,
              });
              return;
            }
            setGoals(
              s
                ? (e) =>
                    e.map((e) =>
                      e.id === s
                        ? {
                            ...e,
                            ...l,
                          }
                        : e,
                    )
                : (e) => [
                    ...e,
                    {
                      id: Date.now(),
                      ...l,
                    },
                  ],
            );
            o(false);
          }}
        >
          Save goal
        </button>
        {s && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => p(s)}
          >
            Delete goal
          </button>
        )}
      </Modal>
    </div>
  );
}
