import { useMemo, useState } from "react";
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";
import { CircularProgress } from "../../components/CircularProgress.jsx";
import { highlightNumbers } from "../../components/highlightNumbers.jsx";
import {
  Badge,
  Card,
  DateTimeField,
  Field,
  Modal,
  PillTabs,
  SectionHeader,
} from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { $ } from "../health/ExercisePlan.jsx";
import { ar, cr, dr, fr, lr, nr, or, rr, sr, ur } from "./houseMoney.js";
import { useToast } from "../../lib/contexts.js";
import { formatMoney } from "../../lib/format.js";
import { PAID_PLANS } from "../../lib/billing.js";
export function HouseHubScreen({ state, setState, onOpen }) {
  let r = useToast(),
    [i, a] = useState(`Money`),
    [o, s] = useState(null),
    [c, l] = useState(null),
    [u, d] = useState(null),
    f = state.members || [],
    p = state.me || f[0],
    m = useMemo(() => ar(state.expenses, f), [state.expenses, f]),
    h = useMemo(() => or(state.expenses, f), [state.expenses, f]),
    g = useMemo(() => fr(state, $), [state]),
    v = sr(state.expenses, $),
    y = lr($),
    b = cr(f, state.rotaTasks || [], y),
    x = m.find((e) => e.person === p) || {
      amount: 0,
    },
    S = (e) =>
      setState((t) => ({
        ...t,
        ...e,
      })),
    C = (e) =>
      setState((t) => ({
        ...t,
        expenses: [
          {
            id: Date.now(),
            settled: false,
            ...e,
          },
          ...t.expenses,
        ],
      })),
    w = (e) =>
      setState((t) => ({
        ...t,
        expenses: t.expenses.map((t) =>
          t.id === e
            ? {
                ...t,
                settled: !t.settled,
              }
            : t,
        ),
      })),
    T = (e) =>
      setState((t) => ({
        ...t,
        expenses: t.expenses.filter((t) => t.id !== e),
      })),
    ee = (e) =>
      setState((t) => ({
        ...t,
        tasksDone: {
          ...(t.tasksDone || {}),
          [e]: !(t.tasksDone || {})[e],
        },
      })),
    E = (e, n) =>
      setState((t) => ({
        ...t,
        projects: t.projects.map((t) => (t.id === e ? n(t) : t)),
      })),
    D = (state.projects || []).find((e) => e.id === u) || null;
  if (D) {
    return A(D);
  }
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader
        eyebrow={PAID_PLANS ? `Premium · shared money, shared jobs` : `Shared money, shared jobs`}
        title="House Hub"
      />
      <PillTabs options={[`Money`, `Rota`, `Projects`]} active={i} onChange={a} />
      {i === `Money` && O()}
      {i === `Rota` && k()}
      {i === `Projects` && te()}
      {ne()}
    </div>
  );
  function O() {
    return (
      <div className="space-y-4">
        <Card
          style={{
            background: x.amount < -1 ? `var(--amber-soft)` : Q,
            borderColor: `transparent`,
          }}
        >
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-1"
            style={{
              color: `var(--cobalt)`,
            }}
          >
            Your position
          </div>
          <div
            className="ss-mono text-3xl font-semibold"
            style={{
              color: x.amount < -1 ? `var(--coral)` : x.amount > 1 ? `var(--mint)` : `var(--ink)`,
            }}
          >
            {formatMoney(Math.abs(x.amount))}
          </div>
          <p
            className="text-sm mt-0.5"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {x.amount < -1
              ? `you owe the house`
              : x.amount > 1
                ? `the house owes you`
                : `you're square`}
          </p>
          <p
            className="text-xs mt-2"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Your record of the house, not a shared one — Student Survival has no accounts to sync
            between people.
          </p>
        </Card>
        {g.length > 0 && (
          <Card>
            <SectionHeader eyebrow="From what's logged" title="Worth knowing" />
            <div className="space-y-2">
              {g.map((e, t) => (
                <div
                  key={t}
                  className="flex items-start gap-2.5 rounded-xl p-3"
                  style={{
                    background: e.tone === `warning` ? `var(--amber-soft)` : `var(--cobalt-soft)`,
                  }}
                >
                  <span
                    className="rounded-full flex-shrink-0 mt-1.5"
                    style={{
                      width: 6,
                      height: 6,
                      background: e.tone === `warning` ? `var(--amber)` : `var(--cobalt)`,
                    }}
                  />
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {highlightNumbers(e.text)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}
        <Card>
          <SectionHeader eyebrow="Everyone, at a glance" title="Who owes what" />
          <div className="space-y-1">
            {m.map((e) => {
              let t = Math.max(...m.map((e) => Math.abs(e.amount)), 1),
                n = Math.round((Math.abs(e.amount) / t) * 100),
                r = e.amount > 0.5;
              return (
                <div key={e.person} className="py-2">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span
                      style={{
                        color: `var(--ink)`,
                        fontWeight: e.person === p ? 600 : 400,
                      }}
                    >
                      {e.person}
                      {e.person === p ? ` (you)` : ``}
                    </span>
                    <span
                      className="ss-mono text-sm"
                      style={{
                        color: r
                          ? `var(--mint)`
                          : Math.abs(e.amount) < 0.5
                            ? `var(--ink-faint)`
                            : `var(--coral)`,
                      }}
                    >
                      {Math.abs(e.amount) < 0.5
                        ? `square`
                        : r
                          ? `owed ${formatMoney(e.amount)}`
                          : `owes ${formatMoney(e.amount)}`}
                    </span>
                  </div>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{
                      background: `var(--ring-track)`,
                    }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${n}%`,
                        background: r ? `var(--mint)` : `var(--coral)`,
                        transition: `width .4s ease`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        {h.length > 0 && (
          <Card>
            <SectionHeader
              eyebrow={`${h.length} payment${h.length === 1 ? `` : `s`} clears everything`}
              title="Settle up"
            />
            <div className="space-y-1">
              {h.map((e, t) => (
                <div
                  key={t}
                  className="flex items-center gap-2 py-2 border-b"
                  style={{
                    borderColor: `var(--border)`,
                  }}
                >
                  <span
                    className="text-sm flex-1"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.from}
                    {` → `}
                    {e.to}
                  </span>
                  <span
                    className="ss-mono text-sm font-semibold"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {formatMoney(e.amount)}
                  </span>
                </div>
              ))}
            </div>
            <button
              className="ss-btn-ghost w-full mt-3 text-sm ss-focus"
              onClick={() => {
                setState((e) => ({
                  ...e,
                  expenses: e.expenses.map((e) => ({
                    ...e,
                    settled: true,
                  })),
                }));
                r(`Everything marked settled`, {
                  tone: `success`,
                });
              }}
            >
              Mark everything settled
            </button>
          </Card>
        )}
        <Card>
          <SectionHeader
            eyebrow={v.length ? `${v.length} overdue` : `Shared costs`}
            title="Expenses"
            action={
              <button
                className="ss-btn-primary text-sm flex items-center gap-1.5 ss-focus"
                onClick={() => {
                  l({
                    name: ``,
                    kind: `Bill`,
                    amount: 0,
                    paidBy: p,
                    date: $,
                    dueDate: $,
                    method: `Evenly`,
                  });
                  s(`expense`);
                }}
              >
                <PlusIcon size={15} />
                {` Add`}
              </button>
            }
          />
          <div className="space-y-1">
            {(state.expenses || []).map((e) => {
              let t = e.dueDate ? Math.round((new Date(e.dueDate) - new Date($)) / 864e5) : null,
                n = !e.settled && t != null && t < 0,
                i = (e.amount || 0) / Math.max(1, e.members?.length || f.length);
              return (
                <div
                  key={e.id}
                  className="flex items-center gap-2.5 py-2.5 border-b"
                  style={{
                    borderColor: `var(--border)`,
                  }}
                >
                  <button
                    onClick={() => w(e.id)}
                    aria-pressed={e.settled}
                    aria-label={`${e.settled ? `Reopen` : `Settle`} ${e.name}`}
                    className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${e.settled ? `ss-pop` : ``}`}
                    style={{
                      background: e.settled ? `var(--mint)` : `var(--surface-alt)`,
                      border: `1px solid var(--border)`,
                    }}
                  >
                    {e.settled && <CheckIcon size={12} color="#fff" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-sm font-medium truncate ss-strike"
                      style={{
                        color: e.settled ? `var(--ink-faint)` : `var(--ink)`,
                        textDecoration: e.settled ? `line-through` : `none`,
                      }}
                    >
                      {e.name}
                    </div>
                    <div
                      className="text-xs"
                      style={{
                        color: n ? `var(--coral)` : `var(--ink-faint)`,
                      }}
                    >
                      {e.paidBy}
                      {` paid · `}
                      {formatMoney(i)}
                      {` each`}
                      {t == null
                        ? ``
                        : ` · ${n ? `${Math.abs(t)}d overdue` : t === 0 ? `due today` : `due in ${t}d`}`}
                    </div>
                  </div>
                  <span
                    className="ss-mono text-sm flex-shrink-0"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {formatMoney(e.amount)}
                  </span>
                  <button
                    className="ss-icon-btn rounded-full p-1 ss-focus flex-shrink-0"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                    aria-label={`Delete ${e.name}`}
                    onClick={() => {
                      T(e.id);
                      r(`Expense removed`);
                    }}
                  >
                    <Trash2Icon size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    );
  }
  function k() {
    return (
      <div className="space-y-4">
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <SectionHeader eyebrow={`Week ${y}`} title="Whose turn it is" />
          <p
            className="text-sm leading-relaxed"
            style={{
              color: `var(--ink)`,
            }}
          >
            The rota rotates on its own every week, so nobody has to remember whose turn it was and
            nobody can claim it wasn't theirs.
          </p>
        </Card>
        <Card>
          <div className="space-y-1">
            {b.map(({ task, person }) => {
              let r = `${y}-${task}`,
                i = (state.tasksDone || {})[r];
              return (
                <div
                  key={task}
                  className="flex items-center gap-2.5 py-2.5 border-b"
                  style={{
                    borderColor: `var(--border)`,
                  }}
                >
                  <button
                    onClick={() => ee(r)}
                    aria-pressed={!!i}
                    aria-label={`${i ? `Undo` : `Done`}: ${task}`}
                    className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${i ? `ss-pop` : ``}`}
                    style={{
                      background: i ? `var(--mint)` : `var(--surface-alt)`,
                      border: `1px solid var(--border)`,
                    }}
                  >
                    {i && <CheckIcon size={12} color="#fff" />}
                  </button>
                  <span
                    className="text-sm flex-1 ss-strike"
                    style={{
                      color: i ? `var(--ink-faint)` : `var(--ink)`,
                      textDecoration: i ? `line-through` : `none`,
                    }}
                  >
                    {task}
                  </span>
                  <Badge
                    color={person === p ? `var(--cobalt)` : `var(--ink-soft)`}
                    bg={person === p ? `var(--cobalt-soft)` : `var(--surface-alt)`}
                  >
                    {person === p ? `You` : person}
                  </Badge>
                </div>
              );
            })}
          </div>
        </Card>
        <Card>
          <SectionHeader title="Tasks in the rota" />
          <div className="flex gap-2 flex-wrap">
            {rr.map((t) => {
              let n = (state.rotaTasks || []).includes(t);
              return (
                <button
                  key={t}
                  onClick={() =>
                    S({
                      rotaTasks: n
                        ? state.rotaTasks.filter((e) => e !== t)
                        : [...(state.rotaTasks || []), t],
                    })
                  }
                  aria-pressed={n}
                  className="px-3 py-1.5 rounded-full text-sm font-semibold ss-focus"
                  style={{
                    background: n ? `var(--cobalt)` : `var(--surface-alt)`,
                    color: n ? `var(--on-accent)` : `var(--ink-soft)`,
                    border: `1px solid var(--border)`,
                  }}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </Card>
        <Card>
          <SectionHeader title="Who's in the house" />
          <div className="flex gap-2 flex-wrap mb-3">
            {f.map((e) => (
              <span
                key={e}
                className="px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5"
                style={{
                  background: `var(--surface-alt)`,
                  color: `var(--ink)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e}
                {e !== p && f.length > 2 && (
                  <button
                    className="ss-chip-x ss-focus"
                    aria-label={`Remove ${e}`}
                    onClick={() =>
                      S({
                        members: f.filter((t) => t !== e),
                      })
                    }
                  >
                    <XIcon size={12} />
                  </button>
                )}
              </span>
            ))}
          </div>
          <button
            className="ss-btn-ghost text-sm ss-focus"
            onClick={() => {
              l({
                name: ``,
              });
              s(`member`);
            }}
          >
            Add a housemate
          </button>
        </Card>
      </div>
    );
  }
  function te() {
    return (
      <div className="space-y-4">
        <Card>
          <SectionHeader
            eyebrow="Group work, with a record"
            title="Projects"
            action={
              <button
                className="ss-btn-primary text-sm flex items-center gap-1.5 ss-focus"
                onClick={() => {
                  l({
                    name: ``,
                    due: $,
                  });
                  s(`project`);
                }}
              >
                <PlusIcon size={15} />
                {` New`}
              </button>
            }
          />
          {(state.projects || []).length ? (
            <div className="space-y-1">
              {state.projects.map((e) => {
                let t = dr(e);
                return (
                  <button
                    key={e.id}
                    onClick={() => d(e.id)}
                    className="w-full flex items-center gap-3 py-2 text-left ss-focus rounded-lg"
                  >
                    <CircularProgress pct={t.pct} size={38} stroke={4} />
                    <div className="flex-1 min-w-0">
                      <div
                        className="text-sm font-semibold truncate"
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
                        {(e.members || []).length}
                        {` people · `}
                        {t.done}/{t.total}
                        {` done · due `}
                        {e.due}
                      </div>
                    </div>
                    <ChevronRightIcon
                      size={15}
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    />
                  </button>
                );
              })}
            </div>
          ) : (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              No group projects yet.
            </p>
          )}
        </Card>
      </div>
    );
  }
  function A(props) {
    let t = ur(props),
      n = dr(props),
      i = t.length > 1 && t[0].pct - t[t.length - 1].pct >= 30;
    return (
      <div className="ss-fade-in space-y-4">
        <button
          className="flex items-center gap-1 text-sm font-semibold ss-focus"
          style={{
            color: `var(--ink-soft)`,
          }}
          onClick={() => d(null)}
        >
          <ChevronLeftIcon size={16} />
          {` All projects`}
        </button>
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-center gap-3">
            <CircularProgress pct={n.pct} size={54} stroke={6} />
            <div className="flex-1 min-w-0">
              <div
                className="ss-display text-base font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {props.name}
              </div>
              <div
                className="text-xs"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {`Due `}
                {props.due}
                {` · `}
                {n.done}
                {` of `}
                {n.total}
                {` tasks done`}
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <SectionHeader eyebrow="Logged hours, not opinions" title="Who's done what" />
          <div className="space-y-2">
            {t.map((t) => (
              <div key={t.person}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {t.person}
                    {` `}
                    <span
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {`· `}
                      {t.role}
                    </span>
                  </span>
                  <span
                    className="ss-mono text-xs"
                    style={{
                      color: `var(--ink-soft)`,
                    }}
                  >
                    {t.pct}
                    {`% · `}
                    {t.hours}h
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{
                      background: `var(--ring-track)`,
                    }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${t.pct}%`,
                        background: t.person === p ? `var(--cobalt)` : `var(--skyblue)`,
                        transition: `width .4s ease`,
                      }}
                    />
                  </div>
                  <button
                    className="ss-icon-btn rounded-full p-1 ss-focus"
                    aria-label={`Log an hour for ${t.person}`}
                    onClick={() =>
                      E(props.id, (e) => ({
                        ...e,
                        contributions: {
                          ...e.contributions,
                          [t.person]: (e.contributions?.[t.person] || 0) + 1,
                        },
                      }))
                    }
                  >
                    <PlusIcon
                      size={13}
                      style={{
                        color: `var(--cobalt)`,
                      }}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {i && (
            <p
              className="text-sm leading-relaxed mt-3 rounded-xl p-3"
              style={{
                background: `var(--amber-soft)`,
                color: `var(--ink)`,
              }}
            >
              {t[0].person}
              {` has logged `}
              {t[0].pct - t[t.length - 1].pct}
              {` percentage points more than `}
              {t[t.length - 1].person}. Worth raising at the next meeting while it's still fixable
              rather than in the peer review.
            </p>
          )}
        </Card>
        <Card>
          <SectionHeader title="Tasks" />
          <div className="space-y-1">
            {(props.tasks || []).map((t) => (
              <div key={t.id} className="flex items-center gap-2.5 py-2">
                <button
                  onClick={() =>
                    E(props.id, (e) => ({
                      ...e,
                      tasks: e.tasks.map((e) =>
                        e.id === t.id
                          ? {
                              ...e,
                              done: !e.done,
                            }
                          : e,
                      ),
                    }))
                  }
                  aria-pressed={t.done}
                  aria-label={`${t.done ? `Undo` : `Done`}: ${t.text}`}
                  className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${t.done ? `ss-pop` : ``}`}
                  style={{
                    background: t.done ? `var(--mint)` : `var(--surface-alt)`,
                    border: `1px solid var(--border)`,
                  }}
                >
                  {t.done && <CheckIcon size={12} color="#fff" />}
                </button>
                <span
                  className="text-sm flex-1 ss-strike"
                  style={{
                    color: t.done ? `var(--ink-faint)` : `var(--ink)`,
                    textDecoration: t.done ? `line-through` : `none`,
                  }}
                >
                  {t.text}
                </span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionHeader title="Meetings" />
          {(props.meetings || []).length ? (
            <div className="space-y-1 mb-3">
              {props.meetings.map((e) => (
                <div
                  key={e.id}
                  className="py-2 border-b"
                  style={{
                    borderColor: `var(--border)`,
                  }}
                >
                  <div
                    className="text-xs ss-mono"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {e.date}
                  </div>
                  <div
                    className="text-sm"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.note}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p
              className="text-sm mb-3"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Nothing recorded.
            </p>
          )}
          <button
            className="ss-btn-ghost text-sm ss-focus"
            onClick={() => {
              E(props.id, (e) => ({
                ...e,
                meetings: [
                  {
                    id: Date.now(),
                    date: $,
                    note: `Met today`,
                  },
                  ...(e.meetings || []),
                ],
              }));
              r(`Meeting logged`);
            }}
          >
            Log a meeting today
          </button>
        </Card>
      </div>
    );
  }
  function ne() {
    return (
      <>
        <Modal open={o === `expense`} onClose={() => s(null)} title="Add a shared cost">
          {c && (
            <>
              <Field label="What is it?">
                <input
                  className="ss-input"
                  autoFocus={true}
                  placeholder="e.g. Electricity"
                  value={c.name}
                  onChange={(e) =>
                    l((t) => ({
                      ...t,
                      name: e.target.value,
                    }))
                  }
                />
              </Field>
              <Field label="Type">
                <select
                  className="ss-input"
                  value={c.kind}
                  onChange={(e) =>
                    l((t) => ({
                      ...t,
                      kind: e.target.value,
                    }))
                  }
                >
                  {nr.map((e) => (
                    <option key={e}>{e}</option>
                  ))}
                </select>
              </Field>
              <Field label="Total (£)">
                <input
                  className="ss-input"
                  type="number"
                  min="0"
                  step="0.01"
                  value={c.amount}
                  onChange={(e) =>
                    l((t) => ({
                      ...t,
                      amount: parseFloat(e.target.value) || 0,
                    }))
                  }
                />
              </Field>
              <Field label="Who paid?">
                <select
                  className="ss-input"
                  value={c.paidBy}
                  onChange={(e) =>
                    l((t) => ({
                      ...t,
                      paidBy: e.target.value,
                    }))
                  }
                >
                  {f.map((e) => (
                    <option key={e}>{e}</option>
                  ))}
                </select>
              </Field>
              <DateTimeField
                label="Due"
                date={c.dueDate}
                time={c.dueTime}
                onDate={(e) =>
                  l((t) => ({
                    ...t,
                    dueDate: e,
                  }))
                }
                onTime={(e) =>
                  l((t) => ({
                    ...t,
                    dueTime: e,
                  }))
                }
              />
              <p
                className="text-xs mb-3"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {`Split evenly between all `}
                {f.length}
                {` of you — `}
                {formatMoney((c.amount || 0) / Math.max(1, f.length))}
                {` each.`}
              </p>
              <button
                className="ss-btn-primary w-full ss-focus"
                onClick={() => {
                  if (!c.name.trim()) {
                    r(`Give it a name first.`, {
                      tone: `danger`,
                    });
                    return;
                  }
                  C({
                    ...c,
                    name: c.name.trim(),
                  });
                  s(null);
                  r(`${c.name.trim()} added`, {
                    tone: `success`,
                  });
                }}
              >
                Add expense
              </button>
            </>
          )}
        </Modal>
        <Modal open={o === `member`} onClose={() => s(null)} title="Add a housemate">
          {c && (
            <>
              <Field label="Name">
                <input
                  className="ss-input"
                  autoFocus={true}
                  value={c.name}
                  onChange={(e) =>
                    l((t) => ({
                      ...t,
                      name: e.target.value,
                    }))
                  }
                />
              </Field>
              <button
                className="ss-btn-primary w-full ss-focus"
                onClick={() => {
                  let e = c.name.trim();
                  if (e) {
                    if (f.includes(e)) {
                      r(`Already in the house.`, {
                        tone: `danger`,
                      });
                      return;
                    }
                    S({
                      members: [...f, e],
                    });
                    s(null);
                    r(`${e} added`, {
                      tone: `success`,
                    });
                  }
                }}
              >
                Add
              </button>
            </>
          )}
        </Modal>
        <Modal open={o === `project`} onClose={() => s(null)} title="New group project">
          {c && (
            <>
              <Field label="Project name">
                <input
                  className="ss-input"
                  autoFocus={true}
                  placeholder="e.g. Marketing group report"
                  value={c.name}
                  onChange={(e) =>
                    l((t) => ({
                      ...t,
                      name: e.target.value,
                    }))
                  }
                />
              </Field>
              <DateTimeField
                label="Due"
                date={c.due}
                time={c.dueTime}
                onDate={(e) =>
                  l((t) => ({
                    ...t,
                    due: e,
                  }))
                }
                onTime={(e) =>
                  l((t) => ({
                    ...t,
                    dueTime: e,
                  }))
                }
              />
              <button
                className="ss-btn-primary w-full ss-focus"
                onClick={() => {
                  let e = c.name.trim();
                  if (!e) {
                    r(`Give it a name first.`, {
                      tone: `danger`,
                    });
                    return;
                  }
                  let n = Date.now();
                  setState((t) => ({
                    ...t,
                    projects: [
                      {
                        id: n,
                        name: e,
                        due: c.due,
                        members: [p],
                        roles: {},
                        contributions: {
                          [p]: 0,
                        },
                        tasks: [],
                        meetings: [],
                      },
                      ...(t.projects || []),
                    ],
                  }));
                  s(null);
                  d(n);
                  r(`${e} created`, {
                    tone: `success`,
                  });
                }}
              >
                Create project
              </button>
            </>
          )}
        </Modal>
      </>
    );
  }
}
