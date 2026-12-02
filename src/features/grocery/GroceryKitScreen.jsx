import { useMemo, useState } from "react";
import {
  CalendarClockIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  LayersIcon,
  LightbulbIcon,
  ListChecksIcon,
  PiggyBankIcon,
  PlusIcon,
  ShoppingCartIcon,
  SparklesIcon,
  TrendingUpIcon,
  UtensilsCrossedIcon,
  WalletIcon,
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
  qc,
} from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import {
  Ai,
  B,
  Bi,
  Ci,
  Ei,
  Gi,
  Hi,
  Ji,
  Ki,
  Mi,
  Ni,
  Qi,
  Ui,
  Vi,
  Wi,
  Xi,
  Zi,
  _i,
  bi,
  ji,
  qi,
  wi,
  xi,
  yi,
  zi,
} from "./groceryKit.js";
import { $ } from "../health/ExercisePlan.jsx";
import { $i } from "../insights/insights.js";
import { yf } from "../notifications/NotificationCentre.jsx";
import { useToast } from "../../lib/contexts.js";
import { sumBy, unique } from "../../lib/format.js";
import { PAID_PLANS } from "../../lib/billing.js";
const $d = [`Dashboard`, `Plans`, `Pantry`, `Meals`, `Templates`, `Compare`, `History`];
const ef = {
  trend: TrendingUpIcon,
  money: WalletIcon,
  list: ListChecksIcon,
  calendar: CalendarClockIcon,
  pantry: LayersIcon,
  health: HeartIcon,
  store: ShoppingCartIcon,
  meal: UtensilsCrossedIcon,
};
const tf = {
  positive: {
    color: `var(--mint)`,
    bg: `var(--mint-soft)`,
  },
  warning: {
    color: `var(--amber)`,
    bg: `var(--amber-soft)`,
  },
  info: {
    color: `var(--cobalt)`,
    bg: `var(--cobalt-soft)`,
  },
};
export function GroceryKitScreen({ state, setState, transactions, goToBudget }) {
  let i = useToast(),
    [a, o] = useState(`Dashboard`),
    [s, c] = useState(null),
    [l, u] = useState(null),
    [d, f] = useState({
      name: ``,
      type: Mi[1],
      date: $,
    }),
    [p, m] = useState(_i[0]),
    [h, g] = useState(`cheaper`),
    v = $,
    y = state.lists || [],
    b = y.filter((e) => !e.archived),
    x = y.find((e) => e.id === s) || null,
    S = useMemo(() => Zi(state, v), [state]),
    C = useMemo(() => Qi(state, v), [state]),
    w = useMemo(() => qi(state.meals, state.pantry), [state.meals, state.pantry]),
    T = b.filter((e) => !e.done),
    ee = sumBy(T, (e) => zi(e)),
    E = state.weeklyBudget || 0,
    D = E - ee,
    O = T.filter((e) => e.date).sort((e, t) => new Date(e.date) - new Date(t.date))[0] || null,
    k = Gi(state.pantry),
    te = (e) =>
      setState((t) => ({
        ...t,
        ...e,
      })),
    A = (e, n) =>
      setState((t) => ({
        ...t,
        lists: t.lists.map((t) => (t.id === e ? n(t) : t)),
      })),
    ne = (e) => {
      let n = Date.now();
      setState((t) => ({
        ...t,
        lists: [
          {
            id: n,
            archived: false,
            done: false,
            ticked: [],
            notes: ``,
            assigned: {},
            ...e,
          },
          ...t.lists,
        ],
      }));
      return n;
    },
    j = (t, n, r, { announce = true } = {}) => {
      let { items, skipped } = Ki(r, state.pantry),
        u = ne({
          name: t,
          type: n,
          date: $,
          items: items,
        });
      c(u);
      o(`Plans`);
      if (announce) {
        i(
          skipped.length
            ? `${t} created — ${skipped.length} already in your cupboard, left off`
            : `${t} created with ${Object.keys(items).length} items`,
          {
            tone: `success`,
          },
        );
      }
      return u;
    },
    re = (e, t) =>
      A(e, (e) => ({
        ...e,
        ticked: (e.ticked || []).includes(t)
          ? e.ticked.filter((e) => e !== t)
          : [...(e.ticked || []), t],
      })),
    M = (e, t, n) =>
      A(e, (e) => {
        let r = {
          ...e.items,
        };
        return n <= 0
          ? (delete r[t],
            {
              ...e,
              items: r,
              ticked: (e.ticked || []).filter((e) => e !== t),
            })
          : ((r[t] = n),
            {
              ...e,
              items: r,
            });
      }),
    N = (e, t) =>
      A(e, (e) => ({
        ...e,
        items: {
          ...e.items,
          [t]: (e.items[t] || 0) + 1,
        },
      })),
    ie = (e, t, n) =>
      A(e, (e) => {
        let r = {
          ...(e.assigned || {}),
        };
        if (n) {
          r[t] = n;
        } else {
          delete r[t];
        }
        return {
          ...e,
          assigned: r,
        };
      }),
    ae = (e) => {
      setState((t) => ({
        ...t,
        lists: t.lists.map((t) =>
          t.id === e.id
            ? {
                ...t,
                done: true,
              }
            : t,
        ),
        history: [
          {
            id: Date.now(),
            name: e.name,
            date: $,
            total: Math.round(zi(e) * 100) / 100,
            items: Bi(e),
          },
          ...(t.history || []),
        ],
        pantry: Object.fromEntries(
          Object.entries(t.pantry || {}).map(([t, n]) => [t, e.items[t] == null ? n : `In stock`]),
        ),
      }));
      c(null);
      i(`${e.name} done — ${B(zi(e))} logged and your cupboard updated`, {
        tone: `celebrate`,
      });
    },
    oe = (e) => {
      let t = ne({
        name: `${e.name} (copy)`,
        type: e.type,
        date: $,
        items: {
          ...e.items,
        },
        notes: e.notes,
      });
      c(t);
      i(`Duplicated`, {
        tone: `success`,
      });
    },
    se = (e) => {
      A(e.id, (e) => ({
        ...e,
        archived: !e.archived,
      }));
      i(e.archived ? `Restored` : `Archived`);
    },
    ce = (e) => {
      setState((t) => ({
        ...t,
        lists: t.lists.filter((t) => t.id !== e.id),
      }));
      c(null);
      i(`List deleted`, {
        tone: `danger`,
      });
    },
    le = (e, n) =>
      setState((t) => ({
        ...t,
        pantry: {
          ...t.pantry,
          [e]: n,
        },
      })),
    ue = (e, n) =>
      setState((t) => ({
        ...t,
        meals: {
          ...(t.meals || {}),
          [e]: t.meals?.[e] === n ? `` : n,
        },
      }));
  if (x) {
    return he();
  }
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader
        eyebrow={PAID_PLANS ? `Premium · your food shop, planned` : `Your food shop, planned`}
        title="Student Grocery Kit"
      />
      <PillTabs options={$d} active={a} onChange={o} />
      {a === `Dashboard` && de()}
      {a === `Plans` && me()}
      {a === `Pantry` && ge()}
      {a === `Meals` && _e()}
      {a === `Templates` && ve()}
      {a === `Compare` && ye()}
      {a === `History` && be()}
      {xe()}
    </div>
  );
  function de() {
    let t = E > 0 ? Math.min(100, Math.round((ee / E) * 100)) : 0,
      n = D < 0 ? `var(--coral)` : t > 85 ? `var(--amber)` : `var(--mint)`;
    return (
      <div className="space-y-4">
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="min-w-0">
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-1"
                style={{
                  color: `var(--cobalt)`,
                }}
              >
                This week's shop
              </div>
              <div
                className="ss-mono text-3xl font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {B(ee)}
              </div>
              <div
                className="text-sm mt-0.5"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {`of a `}
                {B(E)}
                {` budget · `}
                <b
                  style={{
                    color: n,
                  }}
                >
                  {D >= 0 ? `${B(D)} left` : `${B(-D)} over`}
                </b>
              </div>
            </div>
            <CircularProgress pct={t} size={62} stroke={6} color={n} />
          </div>
          <div
            className="h-2 rounded-full overflow-hidden mb-2"
            style={{
              background: `var(--ring-track)`,
            }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${t}%`,
                background: n,
                transition: `width .5s ease`,
              }}
            />
          </div>
          <p
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {`Estimated from own-brand prices at `}
            {state.homeStore}. Nothing here is a live price.
          </p>
        </Card>
        <div className="grid grid-cols-2 gap-3">
          <Card hover={true} onClick={() => u(`score`)} className="min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span
                className="text-xs font-semibold uppercase tracking-wide"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Shopping score
              </span>
              <SparklesIcon
                size={15}
                style={{
                  color: `var(--cobalt)`,
                }}
              />
            </div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {S.total}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {S.band}
              {` · tap for the five parts`}
            </div>
          </Card>
          <Card hover={true} onClick={() => o(`Pantry`)} className="min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span
                className="text-xs font-semibold uppercase tracking-wide"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Cupboard
              </span>
              <LayersIcon
                size={15}
                style={{
                  color: k.out.length ? `var(--coral)` : `var(--mint)`,
                }}
              />
            </div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {k.out.length}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {`out, `}
              {k.low.length}
              {` running low`}
            </div>
          </Card>
        </div>
        {C.length > 0 && (
          <Card>
            <SectionHeader eyebrow="From your own lists and history" title="Smart insights" />
            <div className="space-y-2">
              {C.map((e, t) => {
                let n = tf[e.tone],
                  RView = ef[e.icon] || LightbulbIcon;
                return (
                  <div
                    key={t}
                    className="flex items-start gap-2.5 rounded-xl p-3 ss-fade-in"
                    style={{
                      background: n.bg,
                      animationDelay: `${t * 45}ms`,
                    }}
                  >
                    <RView
                      size={15}
                      className="flex-shrink-0 mt-0.5"
                      style={{
                        color: n.color,
                      }}
                    />
                    <p
                      className="text-sm leading-relaxed flex-1"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {highlightNumbers(e.text)}
                    </p>
                    {e.listId && (
                      <button
                        className="text-xs font-semibold flex-shrink-0 ss-focus"
                        style={{
                          color: n.color,
                        }}
                        onClick={() => c(e.listId)}
                      >
                        Open
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        )}
        <Card>
          <SectionHeader eyebrow="One tap each" title="Quick actions" />
          <div className="grid grid-cols-2 gap-2">
            {[
              {
                label: `Weekly shop`,
                icon: ShoppingCartIcon,
                run: () => j(`Weekly shop`, `Weekly shop`, Ci[0].items),
              },
              {
                label: `Restock cupboard`,
                icon: LayersIcon,
                run: () => {
                  let e = [...k.out, ...k.low];
                  if (!e.length) {
                    i(`Nothing's out or running low — your cupboard is fine.`, {
                      tone: `success`,
                    });
                    return;
                  }
                  j(
                    `Cupboard restock`,
                    `House essentials`,
                    Object.fromEntries(e.map((e) => [e, 1])),
                    {
                      announce: false,
                    },
                  );
                  i(`${e.length} items added from your cupboard`, {
                    tone: `success`,
                  });
                },
              },
              {
                label: `Cheap week`,
                icon: PiggyBankIcon,
                run: () => j(`Cheap week`, `Weekly shop`, Ci[1].items),
              },
              {
                label: `From my meals`,
                icon: UtensilsCrossedIcon,
                run: () => {
                  if (!Object.keys(w.items).length) {
                    o(`Meals`);
                    i(`Pick some meals first — then this builds the list.`);
                    return;
                  }
                  j(`This week's meals`, `Meal prep Sunday`, w.items, {
                    announce: false,
                  });
                  i(`${Object.keys(w.items).length} items from ${w.chosen.length} meals`, {
                    tone: `success`,
                  });
                },
              },
            ].map((e) => (
              <button
                key={e.label}
                onClick={e.run}
                className="flex items-center gap-2 rounded-xl p-3 text-left ss-focus"
                style={{
                  background: `var(--surface-alt)`,
                  border: `1px solid var(--border)`,
                }}
              >
                <e.icon
                  size={16}
                  style={{
                    color: `var(--cobalt)`,
                    flexShrink: 0,
                  }}
                />
                <span
                  className="text-sm font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.label}
                </span>
              </button>
            ))}
          </div>
        </Card>
        {O && (
          <Card hover={true} onClick={() => c(O.id)}>
            <div className="flex items-center gap-3">
              <CircularProgress pct={Vi(O).pct} />
              <div className="flex-1 min-w-0">
                <div
                  className="text-xs font-semibold uppercase tracking-wide"
                  style={{
                    color: `var(--cobalt)`,
                  }}
                >
                  Next planned shop
                </div>
                <div
                  className="ss-display text-base font-semibold truncate"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {O.name}
                </div>
                <div
                  className="text-xs"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {qc(O.date, ``)}
                  {` · `}
                  {Bi(O)}
                  {` items · about `}
                  {B(zi(O))}
                </div>
              </div>
              <ChevronRightIcon
                size={18}
                style={{
                  color: `var(--ink-faint)`,
                }}
              />
            </div>
          </Card>
        )}
        <Card>
          <SectionHeader
            eyebrow="Tap to open"
            title="Your lists"
            action={
              <button
                className="ss-btn-primary text-sm flex items-center gap-1.5 ss-focus"
                onClick={() => u(`newList`)}
              >
                <PlusIcon size={15} />
                {` New`}
              </button>
            }
          />
          {b.length ? (
            <div className="space-y-2">{b.slice(0, 4).map(fe)}</div>
          ) : (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              No lists yet — use a quick action above, or a template.
            </p>
          )}
        </Card>
        <Card hover={true} onClick={() => o(`Meals`)}>
          <div className="flex items-center gap-3">
            <span
              className="rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                width: 38,
                height: 38,
                background: `var(--surface-alt)`,
              }}
            >
              <UtensilsCrossedIcon
                size={18}
                style={{
                  color: `var(--amber)`,
                }}
              />
            </span>
            <div className="flex-1 min-w-0">
              <div
                className="ss-display text-base font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                Meal planner
              </div>
              <div
                className="text-xs"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {w.chosen.length
                  ? `${w.chosen.length} of 7 days · about ${B(w.cost)} · ${w.servings} servings`
                  : `Nothing decided this week`}
              </div>
            </div>
            <ChevronRightIcon
              size={18}
              style={{
                color: `var(--ink-faint)`,
              }}
            />
          </div>
        </Card>
      </div>
    );
  }
  function fe(e) {
    let t = Vi(e);
    return (
      <button
        key={e.id}
        onClick={() => c(e.id)}
        className="w-full flex items-center gap-3 py-2 text-left ss-focus rounded-lg"
      >
        <CircularProgress
          pct={t.pct}
          size={38}
          stroke={4}
          color={e.done ? `var(--mint)` : `var(--cobalt)`}
        />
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
            {t.done}/{t.total}
            {` · `}
            {B(zi(e))}
            {e.date ? ` · ${e.date}` : ``}
          </div>
        </div>
        {e.done && (
          <Badge color="var(--mint)" bg="var(--mint-soft)">
            Done
          </Badge>
        )}
        <ChevronRightIcon
          size={15}
          style={{
            color: `var(--ink-faint)`,
            flexShrink: 0,
          }}
        />
      </button>
    );
  }
  function me() {
    let e = y.filter((e) => e.archived);
    return (
      <div className="space-y-4">
        <Card>
          <SectionHeader
            eyebrow="Plan as far ahead as you like"
            title="Shopping plans"
            action={
              <button
                className="ss-btn-primary text-sm flex items-center gap-1.5 ss-focus"
                onClick={() => u(`newList`)}
              >
                <PlusIcon size={15} />
                {` New plan`}
              </button>
            }
          />
          {b.length ? (
            <div className="space-y-1">{b.map(fe)}</div>
          ) : (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Nothing planned. A template is the fastest way to start.
            </p>
          )}
        </Card>
        {e.length > 0 && (
          <Card>
            <SectionHeader title={`Archived (${e.length})`} />
            <div className="space-y-1">{e.map(fe)}</div>
          </Card>
        )}
      </div>
    );
  }
  function he() {
    let t = x,
      n = Vi(t),
      r = Ui(t),
      a = zi(t),
      o = E > 0 && a > E,
      s = Ji(t, state.pantry, h),
      l = Hi(t),
      d = Wi(t, state.homeStore);
    return (
      <div className="ss-fade-in space-y-4">
        <button
          className="flex items-center gap-1 text-sm font-semibold ss-focus"
          style={{
            color: `var(--ink-soft)`,
          }}
          onClick={() => c(null)}
        >
          <ChevronLeftIcon size={16} />
          {` All plans`}
        </button>
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-start gap-3 mb-3">
            <CircularProgress
              pct={n.pct}
              size={54}
              stroke={6}
              color={n.pct === 100 ? `var(--mint)` : `var(--cobalt)`}
            />
            <div className="flex-1 min-w-0">
              <input
                className="w-full bg-transparent border-none outline-none ss-display text-lg font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
                value={t.name}
                onChange={(e) =>
                  A(t.id, (t) => ({
                    ...t,
                    name: e.target.value,
                  }))
                }
                aria-label="List name"
              />
              <div
                className="text-xs"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {t.type}
                {` · `}
                {n.done}
                {` of `}
                {n.total}
                {` ticked`}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              {
                label: `Estimated`,
                value: B(a),
                tone: o ? `var(--coral)` : `var(--ink)`,
              },
              {
                label: `Calories`,
                value: l.kcal ? `${(l.kcal / 1e3).toFixed(1)}k` : `—`,
                tone: `var(--ink)`,
              },
              {
                label: `Protein`,
                value: l.protein ? `${l.protein}g` : `—`,
                tone: `var(--ink)`,
              },
            ].map((e) => (
              <div
                key={e.label}
                className="rounded-xl py-2"
                style={{
                  background: `var(--surface)`,
                }}
              >
                <div
                  className="ss-mono text-base font-semibold"
                  style={{
                    color: e.tone,
                  }}
                >
                  {e.value}
                </div>
                <div
                  className="text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {e.label}
                </div>
              </div>
            ))}
          </div>
          {o && (
            <p
              className="text-xs mt-2"
              style={{
                color: `var(--coral)`,
              }}
            >
              {B(a - E)}
              {` above your `}
              {B(E)}
              {` weekly budget.`}
            </p>
          )}
        </Card>
        <DateTimeField
          label="Planned shopping date"
          date={t.date}
          time={t.time}
          onDate={(e) =>
            A(t.id, (t) => ({
              ...t,
              date: e,
            }))
          }
          onTime={(e) =>
            A(t.id, (t) => ({
              ...t,
              time: e,
            }))
          }
        />
        <Card>
          <SectionHeader
            eyebrow="In aisle order — walk the shop once"
            title="Checklist"
            action={
              <button
                className="ss-btn-ghost text-sm flex items-center gap-1.5 ss-focus"
                onClick={() => u(`addItems`)}
              >
                <PlusIcon size={14} />
                {` Add`}
              </button>
            }
          />
          {r.length ? (
            r.map((e) => (
              <div key={e.category} className="mb-3">
                <div
                  className="text-xs font-semibold uppercase tracking-wide mb-1.5"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {e.category}
                </div>
                <div className="space-y-1">
                  {e.items.map(({ name, qty }) => {
                    let r = (t.ticked || []).includes(name),
                      i = (t.assigned || {})[name];
                    return (
                      <div key={name} className="flex items-center gap-2.5 py-1.5">
                        <button
                          onClick={() => re(t.id, name)}
                          aria-pressed={r}
                          aria-label={`${r ? `Untick` : `Tick`} ${name}`}
                          className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${r ? `ss-pop` : ``}`}
                          style={{
                            background: r ? `var(--mint)` : `var(--surface)`,
                            border: `1px solid var(--border)`,
                          }}
                        >
                          {r && <CheckIcon size={13} color="white" />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <div
                            className="text-sm ss-strike truncate"
                            style={{
                              color: r ? `var(--ink-faint)` : `var(--ink)`,
                              textDecoration: r ? `line-through` : `none`,
                            }}
                          >
                            {name}
                          </div>
                          <div
                            className="text-xs"
                            style={{
                              color: `var(--ink-faint)`,
                            }}
                          >
                            {bi[name]?.unit}
                            {i ? ` · ${i}` : ``}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <button
                            onClick={() => M(t.id, name, qty - 1)}
                            className="ss-icon-btn rounded-full p-1 ss-focus"
                            style={{
                              color: `var(--ink-faint)`,
                            }}
                            aria-label={`One fewer ${name}`}
                          >
                            −
                          </button>
                          <span
                            className="ss-mono text-sm w-5 text-center"
                            style={{
                              color: `var(--ink)`,
                            }}
                          >
                            {qty}
                          </span>
                          <button
                            onClick={() => M(t.id, name, qty + 1)}
                            className="ss-icon-btn rounded-full p-1 ss-focus"
                            style={{
                              color: `var(--ink-faint)`,
                            }}
                            aria-label={`One more ${name}`}
                          >
                            +
                          </button>
                        </div>
                        <span
                          className="ss-mono text-sm w-14 text-right flex-shrink-0"
                          style={{
                            color: `var(--ink-soft)`,
                          }}
                        >
                          {B(yf(name) * qty)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Empty. Add items, or start from a template.
            </p>
          )}
        </Card>
        {(state.housemates || []).length > 1 && Bi(t) > 0 && (
          <Card>
            <SectionHeader eyebrow="Shared house" title="Who's buying what" />
            <p
              className="text-sm mb-3"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              Tap an item to pass it to someone. Nobody comes home with four bags of the same thing.
            </p>
            <div className="space-y-1">
              {Object.keys(t.items).map((n) => (
                <div
                  key={n}
                  className="flex items-center gap-2 py-1.5 border-b"
                  style={{
                    borderColor: `var(--border)`,
                  }}
                >
                  <span
                    className="text-sm flex-1 truncate"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {n}
                  </span>
                  <div className="flex gap-1 flex-shrink-0">
                    {(state.housemates || []).map((e) => {
                      let r = (t.assigned || {})[n] === e;
                      return (
                        <button
                          key={e}
                          onClick={() => ie(t.id, n, r ? null : e)}
                          className="px-2 py-1 rounded-lg text-xs font-semibold ss-focus"
                          style={{
                            background: r ? `var(--cobalt)` : `var(--surface-alt)`,
                            color: r ? `var(--on-accent)` : `var(--ink-soft)`,
                            border: `1px solid var(--border)`,
                          }}
                        >
                          {e}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
        {s.length > 0 && (
          <Card>
            <SectionHeader
              eyebrow="One tap to apply"
              title="Smart suggestions"
              action={
                <SegmentedControl options={[`cheaper`, `healthier`]} value={h} onChange={g} />
              }
            />
            <div className="space-y-2">
              {s.map((e, n) => (
                <div
                  key={n}
                  className="flex items-start gap-2.5 rounded-xl p-3"
                  style={{
                    background: `var(--surface-alt)`,
                  }}
                >
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-sm font-semibold"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {e.kind === `swap`
                        ? `${e.from} → ${e.to}`
                        : e.kind === `pair`
                          ? `Add ${e.to}`
                          : e.kind === `bulk`
                            ? `Buy ${e.to} in bulk`
                            : `Don't forget ${e.to}`}
                      {e.saving > 0.2 && (
                        <span
                          className="ss-mono ml-2"
                          style={{
                            color: `var(--mint)`,
                          }}
                        >
                          −{B(e.saving)}
                        </span>
                      )}
                    </div>
                    <p
                      className="text-xs leading-relaxed mt-0.5"
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {e.why}
                    </p>
                  </div>
                  {e.kind !== `bulk` && (
                    <button
                      className="ss-btn-ghost text-xs py-1.5 px-2.5 flex-shrink-0 ss-focus"
                      onClick={() => {
                        if (e.kind === `swap`) {
                          M(t.id, e.from, 0);
                          N(t.id, e.to);
                          i(`Swapped to ${e.to}`, {
                            tone: `success`,
                          });
                        } else {
                          N(t.id, e.to);
                          i(`${e.to} added`, {
                            tone: `success`,
                          });
                        }
                      }}
                    >
                      {e.kind === `swap` ? `Swap` : `Add`}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )}
        <Card>
          <SectionHeader eyebrow="Estimated, not live" title="Where to buy it" />
          <div className="space-y-1">
            {d.rows.slice(0, 3).map((e, t) => (
              <div
                key={e.name}
                className="flex items-center gap-3 py-2 border-b"
                style={{
                  borderColor: `var(--border)`,
                }}
              >
                <span
                  className="ss-mono text-xs w-5"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {t + 1}
                </span>
                <span
                  className="text-sm flex-1"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.name}
                </span>
                {t === 0 && (
                  <Badge color="var(--mint)" bg="var(--mint-soft)">
                    Cheapest
                  </Badge>
                )}
                <span
                  className="ss-mono text-sm"
                  style={{
                    color: t === 0 ? `var(--mint)` : `var(--ink-soft)`,
                  }}
                >
                  {B(e.total)}
                </span>
              </div>
            ))}
          </div>
          {d.saving > 0.5 && (
            <p
              className="text-sm mt-2.5"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {`About `}
              <b
                style={{
                  color: `var(--mint)`,
                }}
              >
                {B(d.saving)}
              </b>
              {` cheaper at `}
              {d.cheapest.name}
              {` than at your usual `}
              {state.homeStore}.
            </p>
          )}
        </Card>
        <Card>
          <Field label="Notes">
            <textarea
              className="ss-input"
              rows={2}
              placeholder="Anything you'd forget otherwise"
              value={t.notes || ``}
              onChange={(e) =>
                A(t.id, (t) => ({
                  ...t,
                  notes: e.target.value,
                }))
              }
            />
          </Field>
          {!t.done && (
            <button
              className="ss-btn-primary w-full ss-focus flex items-center justify-center gap-2"
              onClick={() => ae(t)}
            >
              <CheckIcon size={16} />
              {` Mark shop done`}
            </button>
          )}
          <div className="grid grid-cols-3 gap-2 mt-2">
            <button className="ss-btn-ghost text-sm ss-focus" onClick={() => oe(t)}>
              Duplicate
            </button>
            <button className="ss-btn-ghost text-sm ss-focus" onClick={() => se(t)}>
              {t.archived ? `Restore` : `Archive`}
            </button>
            <button
              className="ss-btn-ghost text-sm ss-focus"
              style={{
                color: `var(--coral)`,
              }}
              onClick={() => ce(t)}
            >
              Delete
            </button>
          </div>
        </Card>
      </div>
    );
  }
  function ge() {
    let t = unique([...Ai, ...Object.keys(state.pantry || {})]);
    return (
      <div className="space-y-4">
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <SectionHeader eyebrow="Three taps a week keeps this true" title="Your cupboard" />
          <p
            className="text-sm leading-relaxed"
            style={{
              color: `var(--ink)`,
            }}
          >
            {`Anything marked `}
            <b>In stock</b>
            {` is left off every list this app builds — that's the point of keeping it. `}
            {k.out.length ? `You're out of ${k.out.length}.` : `Nothing's out.`}
          </p>
          {(k.out.length > 0 || k.low.length > 0) && (
            <button
              className="ss-btn-primary w-full mt-3 ss-focus"
              onClick={() => {
                let e = [...k.out, ...k.low];
                j(
                  `Cupboard restock`,
                  `House essentials`,
                  Object.fromEntries(e.map((e) => [e, 1])),
                  {
                    announce: false,
                  },
                );
                i(`${e.length} items added`, {
                  tone: `success`,
                });
              }}
            >
              Build a restock list ({k.out.length + k.low.length}
              {` items)`}
            </button>
          )}
        </Card>
        <Card>
          <div className="space-y-1">
            {t.map((t) => {
              let n = (state.pantry || {})[t] || `In stock`;
              return (
                <div
                  key={t}
                  className="flex items-center gap-2 py-2 border-b"
                  style={{
                    borderColor: `var(--border)`,
                  }}
                >
                  <span
                    className="text-sm flex-1 truncate"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {t}
                  </span>
                  <div className="flex gap-1 flex-shrink-0">
                    {ji.map((e) => {
                      let r = n === e;
                      return (
                        <button
                          key={e}
                          onClick={() => le(t, e)}
                          aria-pressed={r}
                          className="px-2 py-1 rounded-lg text-xs font-semibold ss-focus"
                          style={{
                            background: r
                              ? e === `In stock`
                                ? `var(--mint)`
                                : e === `Running low`
                                  ? `var(--amber)`
                                  : `var(--coral)`
                              : `var(--surface-alt)`,
                            color: r ? `#fff` : `var(--ink-faint)`,
                            border: `1px solid var(--border)`,
                          }}
                        >
                          {e === `In stock` ? `In` : e === `Running low` ? `Low` : `Out`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    );
  }
  function _e() {
    return (
      <div className="space-y-4">
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <SectionHeader eyebrow="Decide once, shop once" title="This week's meals" />
          <div className="grid grid-cols-4 gap-2 text-center mb-3">
            {[
              {
                label: `Cost`,
                value: B(w.cost),
              },
              {
                label: `Servings`,
                value: w.servings || `—`,
              },
              {
                label: `Protein`,
                value: w.proteinPerServing ? `${w.proteinPerServing}g` : `—`,
              },
              {
                label: `Leftovers`,
                value: w.leftovers || `—`,
              },
            ].map((e) => (
              <div
                key={e.label}
                className="rounded-xl py-2"
                style={{
                  background: `var(--surface)`,
                }}
              >
                <div
                  className="ss-mono text-sm font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.value}
                </div>
                <div
                  className="text-[11px]"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {e.label}
                </div>
              </div>
            ))}
          </div>
          <p
            className="text-xs mb-3"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Protein and calories are per serving, estimated from the catalogue. Leftovers counts
            portions that keep.
          </p>
          {w.chosen.length > 0 && (
            <button
              className="ss-btn-primary w-full ss-focus"
              onClick={() => {
                j(`This week's meals`, `Meal prep Sunday`, w.items, {
                  announce: false,
                });
                i(
                  `${Object.keys(w.items).length} items${w.skipped.length ? `, ${w.skipped.length} already in your cupboard` : ``}`,
                  {
                    tone: `success`,
                  },
                );
              }}
            >
              Turn into a shopping list
            </button>
          )}
        </Card>
        {Ni.map((t) => {
          let n = (state.meals || {})[t],
            r = Ei.find((e) => e.id === n);
          return (
            <Card key={t}>
              <div className="flex items-center justify-between mb-2">
                <span
                  className="ss-display text-sm font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {t}
                </span>
                {r && (
                  <span
                    className="text-xs"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {r.minutes}
                    {` min · serves `}
                    {r.serves}
                  </span>
                )}
              </div>
              <div className="flex gap-2 overflow-x-auto ss-scroll pb-1">
                {Ei.map((e) => {
                  let r = n === e.id;
                  return (
                    <button
                      key={e.id}
                      onClick={() => ue(t, e.id)}
                      aria-pressed={r}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 ss-focus"
                      style={{
                        background: r ? `var(--cobalt)` : `var(--surface-alt)`,
                        color: r ? `var(--on-accent)` : `var(--ink-soft)`,
                        border: `1px solid var(--border)`,
                      }}
                    >
                      {e.name}
                    </button>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    );
  }
  function ve() {
    return (
      <div className="space-y-4">
        <Card>
          <SectionHeader eyebrow="One tap builds the whole list" title="Weekly essentials" />
          <div className="space-y-2">
            {Ci.map((e) => {
              let t = sumBy(Object.entries(e.items), ([e, t]) => yf(e) * t);
              return (
                <button
                  key={e.id}
                  onClick={() => j(e.name, `Weekly shop`, e.items)}
                  className="w-full flex items-start gap-3 rounded-xl p-3 text-left ss-focus"
                  style={{
                    background: `var(--surface-alt)`,
                    border: `1px solid var(--border)`,
                  }}
                >
                  <span
                    className="rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      width: 32,
                      height: 32,
                      background: `var(--${e.tone}-soft)`,
                    }}
                  >
                    <ShoppingCartIcon
                      size={15}
                      style={{
                        color: `var(--${e.tone})`,
                      }}
                    />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-sm font-semibold"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {e.name}
                    </div>
                    <p
                      className="text-xs leading-relaxed mt-0.5"
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {e.blurb}
                    </p>
                    <div
                      className="text-xs mt-1 ss-mono"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {Object.keys(e.items).length}
                      {` items · about `}
                      {B(t)}
                    </div>
                  </div>
                  <PlusIcon
                    size={16}
                    style={{
                      color: `var(--cobalt)`,
                      flexShrink: 0,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </Card>
        <Card>
          <SectionHeader eyebrow="For the one-off situations" title="Ready-made checklists" />
          <div className="space-y-2">
            {wi.map((e) => {
              let t = Object.fromEntries(e.items.map((e) => [e, 1])),
                n = sumBy(e.items, (e) => yf(e));
              return (
                <button
                  key={e.id}
                  onClick={() => j(e.name, `House essentials`, t)}
                  className="w-full flex items-start gap-3 rounded-xl p-3 text-left ss-focus"
                  style={{
                    background: `var(--surface-alt)`,
                    border: `1px solid var(--border)`,
                  }}
                >
                  <ListChecksIcon
                    size={16}
                    className="flex-shrink-0 mt-0.5"
                    style={{
                      color: `var(--cobalt)`,
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-sm font-semibold"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {e.name}
                    </div>
                    <p
                      className="text-xs leading-relaxed mt-0.5"
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {e.blurb}
                    </p>
                    <div
                      className="text-xs mt-1 ss-mono"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {e.items.length}
                      {` items · about `}
                      {B(n)}
                    </div>
                  </div>
                  <PlusIcon
                    size={16}
                    style={{
                      color: `var(--cobalt)`,
                      flexShrink: 0,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </Card>
        <Card>
          <SectionHeader eyebrow="Protein per pound, not per gram" title="Best value in the shop" />
          <div className="space-y-1">
            {$i(6).map((e) => (
              <div
                key={e.name}
                className="flex items-center gap-3 py-1.5 border-b"
                style={{
                  borderColor: `var(--border)`,
                }}
              >
                <span
                  className="text-sm flex-1 truncate"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.name}
                </span>
                <span
                  className="text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {B(e.price)}
                </span>
                <span
                  className="ss-mono text-sm w-20 text-right"
                  style={{
                    color: `var(--mint)`,
                  }}
                >
                  {Math.round(e.perPound)}g / £1
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }
  function ye() {
    let t = T[0] || b[0];
    if (!t) {
      return (
        <Card>
          <p
            className="text-sm"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Build a list first and this will price it across all six.
          </p>
        </Card>
      );
    }
    let n = Wi(t, state.homeStore);
    return (
      <div className="space-y-4">
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <SectionHeader eyebrow={`Pricing "${t.name}"`} title="Where to buy it" />
          <p
            className="text-sm leading-relaxed mb-3"
            style={{
              color: `var(--ink)`,
            }}
          >
            {`The same `}
            {Bi(t)}
            {` items would cost about `}
            <b>{B(n.cheapest.total)}</b>
            {` at `}
            {n.cheapest.name}
            {` and `}
            <b>{B(n.dearest.total)}</b>
            {` at `}
            {n.dearest.name}
            {` — a spread of `}
            {B(n.spread)}.
          </p>
          <p
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Estimated from published basket comparisons applied to own-brand prices, not live tills.
            It gets you the order and the rough gap; loyalty prices can close it.
          </p>
        </Card>
        <Card>
          <div className="space-y-1">
            {n.rows.map((t, r) => (
              <div
                key={t.name}
                className="flex items-start gap-3 py-2.5 border-b"
                style={{
                  borderColor: `var(--border)`,
                }}
              >
                <span
                  className="ss-mono text-xs w-5 mt-0.5"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {r + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-sm font-semibold"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {t.name}
                    </span>
                    {r === 0 && (
                      <Badge color="var(--mint)" bg="var(--mint-soft)">
                        Cheapest
                      </Badge>
                    )}
                    {t.name === state.homeStore && (
                      <Badge color="var(--cobalt)" bg="var(--cobalt-soft)">
                        Yours
                      </Badge>
                    )}
                  </div>
                  <p
                    className="text-xs mt-0.5"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {t.note}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div
                    className="ss-mono text-sm font-semibold"
                    style={{
                      color: r === 0 ? `var(--mint)` : `var(--ink)`,
                    }}
                  >
                    {B(t.total)}
                  </div>
                  {r > 0 && (
                    <div
                      className="text-xs"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      +{B(t.total - n.cheapest.total)}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <Field label="Your usual supermarket">
            <select
              className="ss-input"
              value={state.homeStore}
              onChange={(e) =>
                te({
                  homeStore: e.target.value,
                })
              }
            >
              {xi.map((e) => (
                <option key={e.name}>{e.name}</option>
              ))}
            </select>
          </Field>
          <Field label={`Weekly grocery budget — ${B(E)}`}>
            <input
              type="range"
              min="10"
              max="100"
              step="1"
              className="ss-range"
              value={E}
              onChange={(e) =>
                te({
                  weeklyBudget: parseFloat(e.target.value),
                })
              }
            />
          </Field>
          <button className="ss-btn-ghost text-sm ss-focus" onClick={() => goToBudget(`Needs`)}>
            See this against your whole budget
          </button>
        </Card>
      </div>
    );
  }
  function be() {
    let t = [...(state.history || [])].sort((e, t) => new Date(t.date) - new Date(e.date)),
      n = Xi(state.history, v),
      r = t.length ? sumBy(t, (e) => e.total) / t.length : 0;
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              label: `Last 4 weeks`,
              value: B(n.recent),
            },
            {
              label: `Average shop`,
              value: B(r),
            },
            {
              label: `vs last month`,
              value: n.prior ? `${n.changePct >= 0 ? `+` : ``}${n.changePct}%` : `—`,
              color: n.changePct > 0 ? `var(--coral)` : `var(--mint)`,
            },
          ].map((e) => (
            <Card key={e.label} className="text-center">
              <div
                className="ss-mono text-lg font-semibold"
                style={{
                  color: e.color || `var(--ink)`,
                }}
              >
                {e.value}
              </div>
              <div
                className="text-xs"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {e.label}
              </div>
            </Card>
          ))}
        </div>
        <Card>
          <SectionHeader eyebrow="Tap to shop it again" title="Previous shops" />
          {t.length ? (
            <div className="space-y-1">
              {t.map((e) => (
                <div
                  key={e.id}
                  className="flex items-center gap-3 py-2.5 border-b"
                  style={{
                    borderColor: `var(--border)`,
                  }}
                >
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
                      {e.date}
                      {` · `}
                      {e.items}
                      {` items`}
                    </div>
                  </div>
                  <span
                    className="ss-mono text-sm"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {B(e.total)}
                  </span>
                  <button
                    className="ss-btn-ghost text-xs py-1.5 px-2.5 ss-focus"
                    onClick={() => {
                      let t = y.find((t) => t.name === e.name && t.done),
                        n = t
                          ? {
                              ...t.items,
                            }
                          : Ci[0].items;
                      j(`${e.name} again`, `Weekly shop`, n);
                    }}
                  >
                    Repeat
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p
              className="text-sm"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Nothing yet — mark a shop done and it lands here.
            </p>
          )}
        </Card>
      </div>
    );
  }
  function xe() {
    return (
      <>
        <Modal open={l === `newList`} onClose={() => u(null)} title="New shopping plan">
          <Field label="Name">
            <input
              className="ss-input"
              autoFocus={true}
              placeholder="e.g. Weekly shop"
              value={d.name}
              onChange={(e) =>
                f((t) => ({
                  ...t,
                  name: e.target.value,
                }))
              }
            />
          </Field>
          <Field label="Type">
            <select
              className="ss-input"
              value={d.type}
              onChange={(e) =>
                f((t) => ({
                  ...t,
                  type: e.target.value,
                }))
              }
            >
              {Mi.map((e) => (
                <option key={e}>{e}</option>
              ))}
            </select>
          </Field>
          <DateTimeField
            label="Planned date"
            date={d.date}
            time={d.time}
            onDate={(e) =>
              f((t) => ({
                ...t,
                date: e,
              }))
            }
            onTime={(e) =>
              f((t) => ({
                ...t,
                time: e,
              }))
            }
          />
          <button
            className="ss-btn-primary w-full ss-focus"
            onClick={() => {
              let e = d.name.trim() || d.type,
                t = ne({
                  name: e,
                  type: d.type,
                  date: d.date,
                  time: d.time,
                  items: {},
                });
              u(null);
              f({
                name: ``,
                type: Mi[1],
                date: $,
              });
              c(t);
              o(`Plans`);
              i(`${e} created`, {
                tone: `success`,
              });
            }}
          >
            Create plan
          </button>
          <p
            className="text-xs text-center mt-3"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Or start from a template — it fills the whole list in one tap.
          </p>
        </Modal>
        <Modal open={l === `addItems`} onClose={() => u(null)} title="Add items">
          <div className="flex gap-2 overflow-x-auto ss-scroll pb-2 mb-2">
            {_i.map((e) => (
              <button
                key={e}
                onClick={() => m(e)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 ss-focus"
                style={{
                  background: p === e ? `var(--cobalt)` : `var(--surface-alt)`,
                  color: p === e ? `var(--on-accent)` : `var(--ink-soft)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e}
              </button>
            ))}
          </div>
          <div className="space-y-1">
            {yi
              .filter((e) => e.category === p)
              .map((e) => {
                let t = s && (y.find((e) => e.id === s)?.items || {})[e.name];
                return (
                  <button
                    key={e.name}
                    onClick={() => {
                      N(s, e.name);
                      i(`${e.name} added`);
                    }}
                    className="w-full flex items-center gap-3 py-2 text-left ss-focus rounded-lg"
                  >
                    <div className="flex-1 min-w-0">
                      <div
                        className="text-sm"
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
                        {e.unit}
                      </div>
                    </div>
                    <span
                      className="ss-mono text-sm"
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {B(e.price)}
                    </span>
                    {t ? (
                      <Badge color="var(--mint)" bg="var(--mint-soft)">
                        {t}
                      </Badge>
                    ) : (
                      <PlusIcon
                        size={15}
                        style={{
                          color: `var(--cobalt)`,
                        }}
                      />
                    )}
                  </button>
                );
              })}
          </div>
        </Modal>
        <Modal open={l === `score`} onClose={() => u(null)} title="Your shopping score">
          <div className="flex items-center gap-3 mb-4">
            <CircularProgress
              pct={S.total}
              size={62}
              stroke={6}
              color={S.total >= 60 ? `var(--mint)` : `var(--amber)`}
            />
            <div>
              <div
                className="ss-display text-lg font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {S.band}
              </div>
              <p
                className="text-xs"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                Five things that predict whether food shopping is working.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {S.parts.map((e) => (
              <div key={e.key}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.label}
                  </span>
                  <span
                    className="ss-mono text-xs"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {Math.round(e.score)}
                    {`/100 · `}
                    {e.weight}%
                  </span>
                </div>
                <div
                  className="h-1.5 rounded-full overflow-hidden mb-1"
                  style={{
                    background: `var(--ring-track)`,
                  }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${e.score}%`,
                      background: e.score >= 60 ? `var(--mint)` : `var(--amber)`,
                      transition: `width .4s ease`,
                    }}
                  />
                </div>
                <p
                  className="text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {e.detail}
                </p>
              </div>
            ))}
          </div>
        </Modal>
      </>
    );
  }
}
function SegmentedControl({ options, value, onChange }) {
  return (
    <div className="ss-seg" role="radiogroup">
      {options.map((e) => (
        <button
          key={e}
          type="button"
          role="radio"
          aria-checked={value === e}
          onClick={() => onChange(e)}
          className="ss-seg-btn ss-focus"
          style={{
            padding: `5px 10px`,
            fontSize: 12,
          }}
        >
          {e[0].toUpperCase() + e.slice(1)}
        </button>
      ))}
    </div>
  );
}
