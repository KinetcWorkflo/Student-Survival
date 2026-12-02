import { useMemo, useState } from "react";
import { ChevronRightIcon, PlusIcon, Trash2Icon } from "lucide-react";
import {
  Badge,
  Card,
  DateTimeField,
  Field,
  Modal,
  SectionHeader,
  qc,
} from "../../components/ui.jsx";
import { Ar, jr, kr } from "../year/academicPhase.js";
import { useToast } from "../../lib/contexts.js";
import { daysUntil, formatLongDate } from "../../lib/dates.js";
import { formatMoney } from "../../lib/format.js";
export function StudentFinancePayments({ payments, setPayments }) {
  let n = useToast(),
    [r, i] = useState(false),
    [a, o] = useState(null),
    [s, c] = useState({
      date: `2026-09-22`,
      amount: 1850,
      status: `Not paid`,
    }),
    l = () => {
      o(null);
      c({
        date: `2026-09-22`,
        amount: 1850,
        status: `Not paid`,
      });
      i(true);
    },
    u = (e) => {
      o(e.id);
      c({
        date: e.date,
        amount: e.amount,
        status: e.status,
      });
      i(true);
    },
    d = (e) => {
      setPayments((t) => t.filter((t) => t.id !== e));
      i(false);
    },
    f = () => {
      if (!s.date) {
        n(`Set an expected date first.`, {
          tone: `danger`,
        });
        return;
      }
      let e = {
        ...s,
        amount: Math.max(0, s.amount),
      };
      setPayments(
        a
          ? (t) =>
              t.map((t) =>
                t.id === a
                  ? {
                      ...t,
                      ...e,
                    }
                  : t,
              )
          : (t) => [
              ...t,
              {
                id: Date.now(),
                ...e,
              },
            ],
      );
      i(false);
      n(a ? `Payment updated` : `Payment added`, {
        tone: `success`,
      });
    },
    p = useMemo(
      () => [...payments].sort((e, t) => new Date(e.date) - new Date(t.date)),
      [payments],
    ),
    m = useMemo(() => payments.reduce((e, t) => e + t.amount, 0), [payments]);
  return (
    <div className="space-y-6">
      <Card
        style={{
          background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
          borderColor: `transparent`,
        }}
      >
        <span
          className="text-xs font-semibold uppercase tracking-wide"
          style={{
            color: `var(--cobalt)`,
          }}
        >
          Total this year
        </span>
        <div
          className="ss-mono text-3xl font-semibold mt-1"
          style={{
            color: `var(--ink)`,
          }}
        >
          {formatMoney(m)}
        </div>
        <p
          className="text-xs mt-1"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {`Across `}
          {payments.length}
          {` `}
          {payments.length === 1 ? `payment` : `payments`}
          {` · the soonest upcoming one is your countdown on Overview`}
        </p>
      </Card>
      <Card>
        <SectionHeader
          eyebrow="Loan instalments, grants, bursaries — whatever's expected"
          title="Your student finance"
          action={
            <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={l}>
              <PlusIcon size={16} />
              {` Add`}
            </button>
          }
        />
        <div className="space-y-3">
          {p.map((e) => {
            let t = daysUntil(e.date),
              n = e.status === `Paid`;
            return (
              <button
                key={e.id}
                onClick={() => u(e)}
                className="w-full text-left rounded-xl p-4 ss-focus flex items-center justify-between gap-3"
                style={{
                  background: `var(--surface-alt)`,
                }}
                title="Tap to edit this payment"
              >
                <div className="min-w-0">
                  <div
                    className="text-sm font-semibold"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {formatLongDate(new Date(e.date))}
                  </div>
                  <div
                    className="text-xs mt-0.5"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {t >= 0 ? `${t}d away` : `${Math.abs(t)}d ago`}
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span
                    className="ss-mono text-sm font-semibold"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {formatMoney(e.amount)}
                  </span>
                  <Badge
                    color={n ? `var(--mint)` : `var(--amber)`}
                    bg={n ? `var(--mint-soft)` : `var(--amber-soft)`}
                  >
                    {e.status}
                  </Badge>
                </div>
              </button>
            );
          })}
          {p.length === 0 && (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              No student finance payments added yet — add your first expected payment above.
            </p>
          )}
        </div>
      </Card>
      <Modal open={r} onClose={() => i(false)} title={a ? `Edit payment` : `Add expected payment`}>
        <DateTimeField
          label="Expected date"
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
        <Field label="Amount">
          <input
            className="ss-input"
            type="number"
            min="0"
            step="1"
            value={s.amount}
            onChange={(e) =>
              c((t) => ({
                ...t,
                amount: parseFloat(e.target.value) || 0,
              }))
            }
            placeholder="£"
          />
        </Field>
        <Field label="Status">
          <select
            className="ss-input"
            value={s.status}
            onChange={(e) =>
              c((t) => ({
                ...t,
                status: e.target.value,
              }))
            }
          >
            <option value="Not paid">Not paid</option>
            <option value="Paid">Paid</option>
          </select>
        </Field>
        <button className="ss-btn-primary w-full mt-2 ss-focus" onClick={f}>
          Save payment
        </button>
        {a && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => d(a)}
          >
            Delete payment
          </button>
        )}
      </Modal>
    </div>
  );
}
export function NextIncome({ incomeSources, setIncomeSources, sortedIncome, totalExpectedIncome }) {
  let i = useToast(),
    [a, o] = useState(false),
    [s, c] = useState(null),
    [l, u] = useState(false),
    [d, f] = useState({
      type: `Student Loan`,
      label: `Student Loan`,
      amount: 200,
      recurrence: `Monthly`,
      nextDate: `2026-08-15`,
    }),
    p = () => {
      c(null);
      f({
        type: `Student Loan`,
        label: `Student Loan`,
        amount: 200,
        recurrence: `Monthly`,
        nextDate: `2026-08-15`,
      });
      o(true);
    },
    m = (e) => {
      c(e.id);
      f({
        type: e.type,
        label: e.label,
        amount: e.amount,
        recurrence: e.recurrence,
        nextDate: e.nextDate,
      });
      o(true);
    },
    h = (e) => setIncomeSources((t) => t.filter((t) => t.id !== e)),
    g = () => {
      if (!d.label.trim() || !d.nextDate) {
        i(`Give this income source a name and next payment date.`, {
          tone: `danger`,
        });
        return;
      }
      setIncomeSources(
        s
          ? (e) =>
              e.map((e) =>
                e.id === s
                  ? {
                      ...e,
                      ...d,
                    }
                  : e,
              )
          : (e) => [
              ...e,
              {
                id: Date.now(),
                ...d,
              },
            ],
      );
      i(s ? `Income source updated` : `Income source added`, {
        tone: `success`,
      });
      o(false);
    },
    v = sortedIncome[0],
    y = v ? Ar[v.type] || Ar.Other : null,
    b = v ? Math.max(daysUntil(v.nextDate), 0) : null;
  return (
    <Card>
      <SectionHeader
        eyebrow={sortedIncome.length > 1 ? `£${totalExpectedIncome} total expected` : `Tap to edit`}
        title="Next income"
      />
      {v ? (
        <button
          className="w-full flex items-center gap-4 rounded-2xl p-4 ss-focus text-left"
          style={{
            background: `var(--mint-soft)`,
          }}
          onClick={() => m(v)}
        >
          <span
            className="rounded-full p-3 flex-shrink-0"
            style={{
              background: `var(--surface)`,
            }}
          >
            <y.icon
              size={22}
              style={{
                color: y.color,
              }}
            />
          </span>
          <div className="flex-1 min-w-0">
            <div
              className="text-base font-semibold truncate"
              style={{
                color: `var(--ink)`,
              }}
            >
              {v.label}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {v.recurrence}
              {` · `}
              {qc(v.nextDate, v.nextTime)}
              {` · `}
              {b}d
            </div>
          </div>
          <span
            className="ss-mono font-bold flex-shrink-0"
            style={{
              color: `var(--mint)`,
              fontSize: 26,
            }}
          >
            {formatMoney(v.amount)}
          </span>
        </button>
      ) : (
        <p
          className="text-sm py-4 text-center"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          No income sources yet — add your first one below.
        </p>
      )}
      <div className="flex items-center gap-4 mt-3">
        <button
          className="text-xs font-semibold ss-focus"
          style={{
            color: `var(--cobalt)`,
          }}
          onClick={p}
        >
          + Add income source
        </button>
        {sortedIncome.length > 1 && (
          <button
            className="text-xs font-semibold ss-focus"
            style={{
              color: `var(--ink-faint)`,
            }}
            onClick={() => u((e) => !e)}
          >
            {l ? `Hide` : `Manage all ${sortedIncome.length} sources`}
          </button>
        )}
      </div>
      {l && (
        <div
          className="space-y-1 mt-3 pt-3 border-t"
          style={{
            borderColor: `var(--border)`,
          }}
        >
          {sortedIncome.map((e) => {
            let t = Ar[e.type] || Ar.Other,
              n = Math.max(daysUntil(e.nextDate), 0);
            return (
              <button
                key={e.id}
                onClick={() => m(e)}
                className="flex items-center gap-3 py-2.5 border-b w-full text-left ss-focus rounded-lg"
                style={{
                  borderColor: `var(--border)`,
                }}
              >
                <span
                  className="rounded-full p-2 flex-shrink-0"
                  style={{
                    background: `${t.color}1A`,
                  }}
                >
                  <t.icon
                    size={15}
                    style={{
                      color: t.color,
                    }}
                  />
                </span>
                <div className="flex-1 min-w-0">
                  <div
                    className="text-sm font-medium truncate"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.label}
                  </div>
                  <div
                    className="text-xs"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {e.recurrence}
                    {` · `}
                    {qc(e.nextDate, e.nextTime)}
                  </div>
                </div>
                <span
                  className="ss-mono text-sm font-semibold flex-shrink-0"
                  style={{
                    color: `var(--mint)`,
                  }}
                >
                  {formatMoney(e.amount)}
                </span>
                <span
                  className="text-xs w-12 text-right flex-shrink-0"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {n}d
                </span>
                <ChevronRightIcon
                  size={15}
                  className="flex-shrink-0"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                />
              </button>
            );
          })}
        </div>
      )}
      <Modal
        open={a}
        onClose={() => o(false)}
        title={s ? `Edit income source` : `Add income source`}
      >
        <Field label="Type">
          <select
            className="ss-input"
            value={d.type}
            onChange={(e) =>
              f((t) => ({
                ...t,
                type: e.target.value,
                label: kr.includes(t.label) || t.label === `` ? e.target.value : t.label,
              }))
            }
          >
            {kr.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Label">
          <input
            className="ss-input"
            value={d.label}
            onChange={(e) =>
              f((t) => ({
                ...t,
                label: e.target.value,
              }))
            }
            placeholder="e.g. Student Loan, Tesco shift"
          />
        </Field>
        <Field label="Amount (£)">
          <input
            className="ss-input"
            type="number"
            step="1"
            value={d.amount}
            onChange={(e) =>
              f((t) => ({
                ...t,
                amount: parseFloat(e.target.value) || 0,
              }))
            }
          />
        </Field>
        <Field label="Recurrence">
          <select
            className="ss-input"
            value={d.recurrence}
            onChange={(e) =>
              f((t) => ({
                ...t,
                recurrence: e.target.value,
              }))
            }
          >
            {jr.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </Field>
        <DateTimeField
          label="Next payment date"
          date={d.nextDate}
          time={d.nextTime}
          onDate={(e) =>
            f((t) => ({
              ...t,
              nextDate: e,
            }))
          }
          onTime={(e) =>
            f((t) => ({
              ...t,
              nextTime: e,
            }))
          }
        />
        <div className="flex gap-2 mt-2">
          <button className="ss-btn-primary flex-1 ss-focus" onClick={g}>
            Save income source
          </button>
          {s && (
            <button
              className="ss-btn-ghost ss-focus"
              style={{
                color: `var(--coral)`,
              }}
              onClick={() => {
                h(s);
                o(false);
              }}
            >
              <Trash2Icon size={15} />
            </button>
          )}
        </div>
      </Modal>
    </Card>
  );
}
