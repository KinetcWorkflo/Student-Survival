import { useEffect, useMemo, useState } from "react";
import { CheckIcon, PlusIcon, SparklesIcon, Trash2Icon } from "lucide-react";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { Q, au, hu, iu } from "./financeLogic.js";
import { Cr } from "../year/academicPhase.js";
import { formatMoney } from "../../lib/format.js";
export function BudgetAdvice(props) {
  let t = useMemo(() => iu(props), [props]),
    n = Math.ceil(t.length / 3),
    [r, i] = useState(0);
  useEffect(() => {
    if (n <= 1) {
      return;
    }
    let e = setInterval(() => i((e) => (e + 1) % n), 9e3);
    return () => clearInterval(e);
  }, [n]);
  let a = t.slice(r * 3, r * 3 + 3);
  return (
    <div>
      <SectionHeader eyebrow="Smart insights" title="Budget advice" />
      <div className="grid grid-cols-1 gap-3">
        {a.map((e, t) => {
          let n = au[e.tone];
          return (
            <Card
              key={`${r}-${t}`}
              className="ss-fade-in"
              style={{
                background: e.tone === `info` ? Q : `var(--${n.color}-soft)`,
                borderColor: `transparent`,
                animationDelay: `${t * 60}ms`,
              }}
            >
              <div className="flex items-start gap-2.5">
                <n.icon
                  size={16}
                  className="flex-shrink-0 mt-0.5"
                  style={{
                    color: `var(--${n.color})`,
                  }}
                />
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.text}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
      {n > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {Array.from({
            length: n,
          }).map((e, t) => (
            <span
              key={t}
              className="rounded-full"
              style={{
                width: t === r ? 14 : 6,
                height: 6,
                background: t === r ? `var(--cobalt)` : `var(--ring-track)`,
                transition: `width .3s ease`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
const su = [5, 10, 20, 50];
export function PurchaseImpact({ remaining }) {
  let [t, n] = useState(0),
    [r, i] = useState(``),
    a = (e) => {
      n(e);
      i(String(e));
    },
    o = (e) => {
      i(e);
      n(Math.max(0, parseFloat(e) || 0));
    },
    s = remaining - t,
    c;
  c =
    t === 0
      ? `Enter or pick an amount to see the effect.`
      : s < 0
        ? `This would take you into a negative balance — worth waiting.`
        : s / Math.max(1, remaining) < 0.5
          ? `This purchase would use up more than half of what you have left.`
          : `You're still comfortably within budget.`;
  return (
    <Card
      style={{
        padding: `14px 20px`,
      }}
    >
      <div className="flex items-center justify-between mb-2.5">
        <span
          className="text-xs font-semibold uppercase tracking-wide"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          If I spend...
        </span>
        {t > 0 && (
          <span
            className="ss-mono text-sm font-semibold"
            style={{
              color: s < 0 ? `var(--coral)` : `var(--mint)`,
            }}
          >
            {formatMoney(s)}
            {` left after`}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {su.map((e) => (
          <button
            key={e}
            onClick={() => a(e)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold ss-focus"
            style={{
              background: t === e ? `var(--cobalt)` : `var(--surface-alt)`,
              color: t === e ? `var(--on-accent)` : `var(--ink-soft)`,
              border: `1px solid var(--border)`,
            }}
          >
            £{e}
          </button>
        ))}
        <input
          className="ss-input"
          style={{
            maxWidth: 96,
            padding: `6px 10px`,
            fontSize: 12,
          }}
          type="number"
          min="0"
          placeholder="Other £"
          value={r}
          onChange={(e) => o(e.target.value)}
        />
      </div>
      <p
        className="text-xs"
        style={{
          color: s < 0 ? `var(--coral)` : `var(--ink-soft)`,
        }}
      >
        {c}
      </p>
    </Card>
  );
}
const lu = [2, 5, 10, 20];
function QuickAddCategory({ category, onAdd }) {
  let [n, r] = useState(false),
    [i, a] = useState(``),
    o = Cr[category] || Cr.Other,
    s = (n) => {
      if (n > 0) {
        onAdd(category, n);
      }
      r(false);
      a(``);
    };
  return (
    <div className="relative">
      <button
        onClick={() => r((e) => !e)}
        className="flex flex-col items-center gap-1.5 w-full rounded-xl p-3 ss-focus ss-icon-btn"
        style={{
          background: n ? `${o.color}1A` : `var(--surface-alt)`,
          border: `1px solid ${n ? o.color : `var(--border)`}`,
        }}
      >
        <span
          className="rounded-full p-2"
          style={{
            background: `${o.color}1A`,
          }}
        >
          <o.icon
            size={16}
            style={{
              color: o.color,
            }}
          />
        </span>
        <span
          className="text-xs font-medium text-center"
          style={{
            color: `var(--ink)`,
          }}
        >
          {category}
        </span>
      </button>
      {n && (
        <div
          className="absolute z-10 top-full left-0 right-0 mt-1.5 ss-card ss-dropdown p-3"
          style={{
            minWidth: 180,
          }}
        >
          <div className="flex flex-wrap gap-1.5 mb-2">
            {lu.map((e) => (
              <button
                key={e}
                onClick={() => s(e)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold ss-focus"
                style={{
                  background: `var(--cobalt-soft)`,
                  color: `var(--cobalt)`,
                }}
              >
                £{e}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5">
            <input
              autoFocus={true}
              className="ss-input"
              style={{
                padding: `6px 10px`,
                fontSize: 13,
              }}
              type="number"
              min="0"
              placeholder="Other £"
              value={i}
              onChange={(e) => a(e.target.value)}
              onKeyDown={(e) => e.key === `Enter` && s(parseFloat(i) || 0)}
            />
            <button
              onClick={() => s(parseFloat(i) || 0)}
              className="ss-btn-primary flex-shrink-0 ss-focus"
              style={{
                padding: `6px 10px`,
              }}
            >
              <CheckIcon size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export function CategoryBudget({
  label,
  accent,
  categories,
  customCategories = [],
  hiddenCategories = [],
  onAddCustomCategory,
  onRemoveCategory,
  budget,
  spent,
  transactions,
  onQuickAdd,
  tips,
}) {
  let [f, p] = useState(false),
    [m, h] = useState(``),
    [g, v] = useState(null),
    y = budget - spent,
    b = budget > 0 ? Math.min(150, Math.round((spent / budget) * 100)) : 0,
    x = budget > 0 && spent > budget,
    S = [...categories, ...customCategories],
    C = useMemo(() => {
      let e = {};
      S.forEach((t) => {
        e[t] = 0;
      });
      transactions
        .filter((e) => e.type === `expense` && S.includes(e.category))
        .forEach((t) => {
          e[t.category] = (e[t.category] || 0) + Math.abs(t.amount);
        });
      return Object.entries(e)
        .map(([e, t]) => ({
          name: e,
          total: t,
        }))
        .filter((e) => e.total > 0 && !hiddenCategories.includes(e.name))
        .sort((e, t) => t.total - e.total);
    }, [transactions, S, hiddenCategories]),
    w = C.slice(0, 2).filter((e) => hu[e.name]),
    T = Math.max(1, ...C.map((e) => e.total)),
    ee = () => {
      if (m.trim()) {
        onAddCustomCategory(m.trim());
        h(``);
        p(false);
      }
    };
  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader eyebrow="Set in Finance › Budget" title={`${label} budget`} />
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {formatMoney(budget)}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              allocated
            </div>
          </div>
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: y < 0 ? `var(--coral)` : `var(--mint)`,
              }}
            >
              {formatMoney(Math.abs(y))}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {y < 0 ? `over budget` : `remaining`}
            </div>
          </div>
        </div>
        <div
          className="h-2 rounded-full mt-4 overflow-hidden"
          style={{
            background: `var(--ring-track)`,
          }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${Math.min(100, b)}%`,
              background: b > 100 ? `var(--coral)` : `var(--${accent})`,
              transition: `width .5s ease`,
            }}
          />
        </div>
        <p
          className="text-xs mt-2"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {formatMoney(spent)}
          {` spent so far this period.`}
        </p>
      </Card>
      <Card>
        <SectionHeader
          eyebrow="Two taps, no typing"
          title={`Quick-add ${label.toLowerCase()} spending`}
        />
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
          {categories.map((e) => (
            <QuickAddCategory key={e} category={e} onAdd={onQuickAdd} />
          ))}
          {customCategories.map((e) => (
            <QuickAddCategory key={e} category={e} onAdd={onQuickAdd} />
          ))}
          {onAddCustomCategory &&
            (f ? (
              <div
                className="flex flex-col gap-1.5 rounded-xl p-3"
                style={{
                  background: `var(--surface-alt)`,
                  border: `1px dashed var(--border)`,
                }}
              >
                <input
                  autoFocus={true}
                  className="ss-input"
                  style={{
                    padding: `6px 8px`,
                    fontSize: 12,
                  }}
                  placeholder="Category"
                  value={m}
                  onChange={(e) => h(e.target.value)}
                  onKeyDown={(e) => e.key === `Enter` && ee()}
                />
                <button
                  onClick={ee}
                  className="ss-btn-primary ss-focus"
                  style={{
                    padding: `4px 8px`,
                    fontSize: 12,
                  }}
                >
                  Add
                </button>
              </div>
            ) : (
              <button
                onClick={() => p(true)}
                className="flex flex-col items-center justify-center gap-1.5 w-full rounded-xl p-3 ss-focus ss-icon-btn"
                style={{
                  background: `var(--surface-alt)`,
                  border: `1px dashed var(--border)`,
                }}
              >
                <PlusIcon
                  size={16}
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                />
                <span
                  className="text-xs font-medium"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  Custom
                </span>
              </button>
            ))}
        </div>
      </Card>
      {x && w.length > 0 && (
        <Card
          style={{
            background: `var(--coral-soft)`,
            borderColor: `transparent`,
          }}
        >
          <SectionHeader
            eyebrow={`${formatMoney(spent - budget)} over budget`}
            title={`Ideas to reduce your ${label.toLowerCase()} spending`}
          />
          <div className="space-y-3">
            {w.map((e) => {
              let t = Cr[e.name] || Cr.Other;
              return (
                <div key={e.name} className="flex items-start gap-3">
                  <span
                    className="rounded-full p-1.5 flex-shrink-0 mt-0.5"
                    style={{
                      background: `var(--surface)`,
                    }}
                  >
                    <t.icon
                      size={13}
                      style={{
                        color: t.color,
                      }}
                    />
                  </span>
                  <div>
                    <div
                      className="text-xs font-semibold mb-0.5"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {e.name}
                      {` — `}
                      {formatMoney(e.total)}
                      {` spent`}
                    </div>
                    <p
                      className="text-sm leading-relaxed"
                      style={{
                        color: `var(--ink-soft)`,
                      }}
                    >
                      {hu[e.name]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
      <Card>
        <SectionHeader
          eyebrow={onRemoveCategory ? `Tap a category to remove it from this list` : void 0}
          title={`${label} by category`}
        />
        <div className="space-y-1">
          {C.map((e) => {
            let t = Cr[e.name] || Cr.Other,
              n = g === e.name;
            return (
              <div key={e.name}>
                <button
                  onClick={() => onRemoveCategory && v(n ? null : e.name)}
                  className="w-full flex items-center gap-3 py-2 ss-focus text-left"
                  style={{
                    cursor: onRemoveCategory ? `pointer` : `default`,
                  }}
                >
                  <span
                    className="rounded-full p-1.5 flex-shrink-0"
                    style={{
                      background: `${t.color}1A`,
                    }}
                  >
                    <t.icon
                      size={13}
                      style={{
                        color: t.color,
                      }}
                    />
                  </span>
                  <span
                    className="text-sm w-32 flex-shrink-0 truncate"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.name}
                  </span>
                  <div
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{
                      background: `var(--ring-track)`,
                    }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(e.total / T) * 100}%`,
                        background: t.color,
                        transition: `width .5s ease`,
                      }}
                    />
                  </div>
                  <span
                    className="ss-mono text-xs w-16 text-right flex-shrink-0"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {formatMoney(e.total)}
                  </span>
                </button>
                {n && (
                  <div className="flex justify-end pb-2">
                    <button
                      onClick={() => {
                        onRemoveCategory(e.name);
                        v(null);
                      }}
                      className="ss-btn-ghost text-xs flex items-center gap-1.5 ss-focus"
                      style={{
                        color: `var(--coral)`,
                      }}
                    >
                      <Trash2Icon size={12} />
                      {` Remove `}
                      {e.name}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
          {C.length === 0 && (
            <p
              className="text-sm py-2"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {`No `}
              {label.toLowerCase()}
              {` spending logged yet.`}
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
        <SectionHeader title={`Tips for improving your ${label.toLowerCase()}`} />
        <div className="space-y-2">
          {tips.map((e, t) => (
            <div key={t} className="flex items-start gap-2.5 text-sm">
              <SparklesIcon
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
    </div>
  );
}
