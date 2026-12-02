import { useMemo, useState } from "react";
import {
  CheckIcon,
  LightbulbIcon,
  PartyPopperIcon,
  PiggyBankIcon,
  ShoppingCartIcon,
  TrendingUpIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { PurchaseImpact } from "./BudgetPanels.jsx";
import { NextIncome } from "./StudentFinance.jsx";
import { Q, bu, yu } from "./financeLogic.js";
import { Tr } from "../year/academicPhase.js";
import { useToast } from "../../lib/contexts.js";
import { formatMoney } from "../../lib/format.js";
export function BudgetAllocation({
  totalBudget,
  setTotalBudget,
  remaining,
  needsSpent,
  wantsSpent,
  savingsProgress,
  daysToNextIncome,
  avgDailySpend,
  dailyLimit,
  weeklyLimit,
  customDailyLimit,
  setCustomDailyLimit,
  statusKey,
  forecastText,
  allocation,
  setAllocationCategory,
  transactions,
  incomeSources,
  setIncomeSources,
  sortedIncome,
  nextIncome,
  totalExpectedIncome: S,
  savingsGoals: C,
}) {
  let w = useToast(),
    T = yu[statusKey],
    ee = allocation.needs + allocation.wants + allocation.savings,
    E = Math.max(0, totalBudget - ee),
    [D, O] = useState(false),
    [k, te] = useState(totalBudget),
    A = () => {
      te(totalBudget);
      O(true);
    },
    ne = () => {
      setTotalBudget(Math.max(0, k));
      O(false);
      w(`Total budget updated`, {
        tone: `success`,
      });
    },
    [j, re] = useState(null),
    [M, N] = useState(0),
    ie = (e) => {
      re(e);
      N(allocation[e]);
    },
    ae = () => {
      setAllocationCategory(j, Math.max(0, M));
      re(null);
      w(`${bu[j]} updated`, {
        tone: `success`,
      });
    },
    [oe, se] = useState(false),
    ce = useMemo(() => {
      let e = [],
        t = {};
      transactions
        .filter((e) => e.type === `expense` && Tr.includes(e.category))
        .forEach((e) => {
          t[e.category] = (t[e.category] || 0) + Math.abs(e.amount);
        });
      let n = Object.entries(t).sort((e, t) => t[1] - e[1])[0],
        a = C.find((e) => e.target > 0 && e.current < e.target);
      if (wantsSpent > allocation.wants && n) {
        e.push(`Cut back on ${n[0]} — it's the biggest driver of your Wants overspend.`);
      }
      if (statusKey !== `onTrack`) {
        e.push(
          `Reduce daily spend to £${dailyLimit.toFixed(2)} to stay on track until your next income.`,
        );
      }
      if (E > 0) {
        e.push(`Move your unallocated £${E.toFixed(2)} into Savings to build your buffer faster.`);
      }
      if (needsSpent <= allocation.needs) {
        e.push(`You're spending within your Needs budget — keep it up.`);
      }
      if (a) {
        e.push(
          `£${(a.target - a.current).toFixed(2)} left on your "${a.name}" goal — a little extra from Wants would speed it up.`,
        );
      }
      e.push(
        `You have £${dailyLimit.toFixed(2)}/day to spend until your next income lands in ${daysToNextIncome} day${daysToNextIncome === 1 ? `` : `s`}.`,
      );
      e.push(
        `You're on track across Needs, Wants and Savings — nothing urgent to change right now.`,
      );
      return e.slice(0, 3);
    }, [
      transactions,
      wantsSpent,
      allocation,
      statusKey,
      dailyLimit,
      E,
      needsSpent,
      C,
      daysToNextIncome,
    ]),
    le = [LightbulbIcon, TrendingUpIcon, PiggyBankIcon];
  return (
    <div className="space-y-6">
      <Card
        hover={true}
        onClick={A}
        style={{
          background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-center justify-between mb-1">
          <span
            className="text-xs font-semibold uppercase tracking-wide"
            style={{
              color: `var(--cobalt)`,
            }}
          >
            Total Budget
          </span>
          <button
            className="ss-badge ss-focus"
            style={{
              color: T.color,
              background: `var(--surface)`,
            }}
            onClick={(e) => {
              e.stopPropagation();
              se(true);
            }}
          >
            {T.emoji}
            {` `}
            {T.label}
          </button>
        </div>
        <div
          className="ss-mono text-4xl font-semibold"
          style={{
            color: `var(--ink)`,
          }}
        >
          {formatMoney(totalBudget)}
        </div>
        <div
          className="text-xs mt-1"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Tap to edit
        </div>
      </Card>
      <Modal open={D} onClose={() => O(false)} title="Customise your total budget">
        <p
          className="text-xs mb-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          This is the pool you allocate across Needs, Wants and Savings. If you lower it below
          what's currently allocated, your categories will scale down to fit.
        </p>
        <Field label="Total budget (£)">
          <input
            className="ss-input"
            type="number"
            step="1"
            value={k}
            onChange={(e) => te(parseFloat(e.target.value) || 0)}
          />
        </Field>
        <button className="ss-btn-primary w-full mt-2 ss-focus" onClick={ne}>
          Save
        </button>
      </Modal>
      <Card>
        <SectionHeader eyebrow={`Allocate your £${totalBudget} total`} title="Budget Allocation" />
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span
                className="text-sm font-medium flex items-center gap-1.5"
                style={{
                  color: `var(--ink)`,
                }}
              >
                <ShoppingCartIcon
                  size={14}
                  style={{
                    color: `var(--cobalt)`,
                  }}
                />
                {` Needs`}
              </span>
              <button
                className="ss-mono text-sm font-semibold ss-focus hover:underline"
                style={{
                  color: `var(--ink)`,
                }}
                onClick={() => ie(`needs`)}
                title="Type an exact amount"
              >
                {formatMoney(allocation.needs)}
                {` · `}
                {totalBudget > 0 ? Math.round((allocation.needs / totalBudget) * 100) : 0}%
              </button>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden mb-1.5"
              style={{
                background: `var(--ring-track)`,
              }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${totalBudget > 0 ? (allocation.needs / totalBudget) * 100 : 0}%`,
                  background: `var(--cobalt)`,
                  transition: `width .3s ease`,
                }}
              />
            </div>
            <input
              type="range"
              min="0"
              max={totalBudget}
              className="ss-range"
              value={allocation.needs}
              onChange={(e) => setAllocationCategory(`needs`, parseInt(e.target.value))}
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span
                className="text-sm font-medium flex items-center gap-1.5"
                style={{
                  color: `var(--ink)`,
                }}
              >
                <PartyPopperIcon
                  size={14}
                  style={{
                    color: `var(--amber)`,
                  }}
                />
                {` Wants`}
              </span>
              <button
                className="ss-mono text-sm font-semibold ss-focus hover:underline"
                style={{
                  color: `var(--ink)`,
                }}
                onClick={() => ie(`wants`)}
                title="Type an exact amount"
              >
                {formatMoney(allocation.wants)}
                {` · `}
                {totalBudget > 0 ? Math.round((allocation.wants / totalBudget) * 100) : 0}%
              </button>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden mb-1.5"
              style={{
                background: `var(--ring-track)`,
              }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${totalBudget > 0 ? (allocation.wants / totalBudget) * 100 : 0}%`,
                  background: `var(--amber)`,
                  transition: `width .3s ease`,
                }}
              />
            </div>
            <input
              type="range"
              min="0"
              max={totalBudget}
              className="ss-range"
              value={allocation.wants}
              onChange={(e) => setAllocationCategory(`wants`, parseInt(e.target.value))}
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span
                className="text-sm font-medium flex items-center gap-1.5"
                style={{
                  color: `var(--ink)`,
                }}
              >
                <PiggyBankIcon
                  size={14}
                  style={{
                    color: `var(--mint)`,
                  }}
                />
                {` Savings`}
              </span>
              <button
                className="ss-mono text-sm font-semibold ss-focus hover:underline"
                style={{
                  color: `var(--ink)`,
                }}
                onClick={() => ie(`savings`)}
                title="Type an exact amount"
              >
                {formatMoney(allocation.savings)}
                {` · `}
                {totalBudget > 0 ? Math.round((allocation.savings / totalBudget) * 100) : 0}%
              </button>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden mb-1.5"
              style={{
                background: `var(--ring-track)`,
              }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${totalBudget > 0 ? (allocation.savings / totalBudget) * 100 : 0}%`,
                  background: `var(--mint)`,
                  transition: `width .3s ease`,
                }}
              />
            </div>
            <input
              type="range"
              min="0"
              max={totalBudget}
              className="ss-range"
              value={allocation.savings}
              onChange={(e) => setAllocationCategory(`savings`, parseInt(e.target.value))}
            />
          </div>
        </div>
        <p
          className="text-xs mt-3"
          style={{
            color: E > 0 ? `var(--amber)` : `var(--ink-faint)`,
          }}
        >
          {E > 0
            ? `${formatMoney(E)} of your total budget isn't allocated yet.`
            : `Fully allocated across your £${totalBudget} total.`}
          {` Allocation can never exceed your total budget.`}
        </p>
      </Card>
      <Modal open={j !== null} onClose={() => re(null)} title={`Set ${bu[j]} amount`}>
        <p
          className="text-xs mb-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Type the exact amount to allocate — it can never push your total allocation over £
          {totalBudget}.
        </p>
        <Field label="Amount (£)">
          <input
            className="ss-input"
            type="number"
            step="1"
            value={M}
            onChange={(e) => N(parseFloat(e.target.value) || 0)}
          />
        </Field>
        <button className="ss-btn-primary w-full mt-2 ss-focus" onClick={ae}>
          Save
        </button>
      </Modal>
      <NextIncome
        incomeSources={incomeSources}
        setIncomeSources={setIncomeSources}
        sortedIncome={sortedIncome}
        totalExpectedIncome={S}
      />
      <div>
        <SectionHeader eyebrow="Quick wins" title="Budget advice" />
        <div className="grid grid-cols-1 gap-3">
          {ce.map((e, t) => {
            let NView = le[t % le.length];
            return (
              <Card
                key={t}
                className="ss-fade-in flex items-start gap-3"
                style={{
                  background: Q,
                  borderColor: `transparent`,
                  animationDelay: `${t * 60}ms`,
                }}
              >
                <NView
                  size={16}
                  className="flex-shrink-0 mt-0.5"
                  style={{
                    color: `var(--cobalt)`,
                  }}
                />
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
      <PurchaseImpact remaining={remaining} />
      <Modal open={oe} onClose={() => se(false)} title="Budget forecast">
        <div
          className="rounded-xl p-4 flex items-start gap-2.5"
          style={{
            background: T.bg,
          }}
        >
          {statusKey === `onTrack` ? (
            <CheckIcon
              size={18}
              className="flex-shrink-0 mt-0.5"
              style={{
                color: T.color,
              }}
            />
          ) : (
            <TriangleAlertIcon
              size={18}
              className="flex-shrink-0 mt-0.5"
              style={{
                color: T.color,
              }}
            />
          )}
          <p
            className="text-sm font-medium leading-relaxed"
            style={{
              color: `var(--ink)`,
            }}
          >
            {forecastText}
          </p>
        </div>
      </Modal>
    </div>
  );
}
