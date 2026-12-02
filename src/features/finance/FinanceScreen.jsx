import { useMemo } from "react";
import { CalendarClockIcon, WalletIcon } from "lucide-react";
import { Card, PillTabs, SectionHeader, StatCard } from "../../components/ui.jsx";
import { BillsAndSubscriptions } from "./BillsAndSubscriptions.jsx";
import { BudgetAllocation } from "./BudgetAllocation.jsx";
import { BudgetAdvice, CategoryBudget } from "./BudgetPanels.jsx";
import { SavingsGoals } from "./SavingsGoals.jsx";
import { StudentFinancePayments } from "./StudentFinance.jsx";
import { Q, _u, gu, vu } from "./financeLogic.js";
import { Cr, Tr, wr } from "../year/academicPhase.js";
import { useToast } from "../../lib/contexts.js";
import { daysUntil, formatLongDate } from "../../lib/dates.js";
import { formatMoney } from "../../lib/format.js";
import { today } from "../../lib/dataMode.js";
export function FinanceScreen(props) {
  let {
      transactions,
      setTransactions,
      section,
      setSection,
      allocation,
      setAllocationCategory,
      totalBudget,
      setTotalBudget,
      needsSpent,
      wantsSpent,
      savingsProgress,
      remaining,
      customDailyLimit,
      setCustomDailyLimit,
      incomeCycleDays,
      daysToNextIncome,
      avgDailySpend,
      dailyLimit,
      weeklyLimit,
      statusKey,
      forecastText: S,
      incomeSources: C,
      setIncomeSources,
      sortedIncome: T,
      nextIncome,
      totalExpectedIncome: E,
      savingsGoals: D,
      setSavingsGoals: O,
      customWantsCategories,
      setCustomWantsCategories,
      customNeedsCategories: A,
      setCustomNeedsCategories,
      hiddenWantsCategories,
      setHiddenWantsCategories,
      hiddenNeedsCategories: M,
      setHiddenNeedsCategories: N,
      daysSinceReview,
      markReviewed,
      studentFinancePayments,
      setStudentFinancePayments,
    } = props,
    ce = useMemo(() => {
      let e = today();
      e.setDate(e.getDate() - 6);
      return e;
    }, []),
    le =
      weeklyLimit -
      useMemo(
        () =>
          transactions
            .filter((e) => e.type === `expense` && new Date(e.date) >= ce)
            .reduce((e, t) => e + Math.abs(t.amount), 0),
        [transactions, ce],
      ),
    de = incomeCycleDays > 0 ? allocation.savings / (incomeCycleDays / 7) : 0,
    P = needsSpent + wantsSpent,
    fe = P > 0 ? Math.round((needsSpent / P) * 100) : 0,
    pe = P > 0 ? Math.round((wantsSpent / P) * 100) : 0,
    F = useMemo(() => {
      let e = {};
      transactions
        .filter((e) => e.type === `expense`)
        .forEach((t) => {
          e[t.category] = (e[t.category] || 0) + Math.abs(t.amount);
        });
      return (
        Object.entries(e)
          .map(([e, t]) => ({
            name: e,
            total: t,
          }))
          .sort((e, t) => t.total - e.total)[0] || null
      );
    }, [transactions]),
    me = F ? Cr[F.name] || Cr.Other : null,
    he = nextIncome ? `${nextIncome.label} in ${daysToNextIncome}d` : `No income sources set`;
  useToast();
  let ge = useMemo(
      () =>
        [...studentFinancePayments]
          .filter((e) => daysUntil(e.date) >= 0)
          .sort((e, t) => daysUntil(e.date) - daysUntil(t.date))[0] || null,
      [studentFinancePayments],
    ),
    _e = ge ? Math.max(daysUntil(ge.date), 0) : null,
    ve = (e) => {
      if (!customWantsCategories.includes(e)) {
        setCustomWantsCategories((t) => [...t, e]);
      }
    },
    ye = (e) => {
      if (!A.includes(e)) {
        setCustomNeedsCategories((t) => [...t, e]);
      }
    },
    be = (e) => setHiddenWantsCategories((t) => (t.includes(e) ? t : [...t, e])),
    xe = (e) => N((t) => (t.includes(e) ? t : [...t, e])),
    Se = (e, t) => {
      setTransactions((n) => [
        {
          id: Date.now(),
          date: `2026-07-22`,
          category: e,
          description: e,
          amount: -Math.abs(t),
          type: `expense`,
        },
        ...n,
      ]);
    };
  return (
    <div className="ss-fade-in space-y-6">
      <SectionHeader eyebrow="Finance" title={`Money, needs, wants & savings`} />
      <PillTabs
        options={[`Overview`, `Student Finance`, `Budget`, `Needs`, `Wants`, `Savings`]}
        active={section}
        onChange={(e) => {
          setSection(e);
          if (e === `Overview`) {
            markReviewed();
          }
        }}
      />
      {section === `Overview` && (
        <div className="space-y-6">
          {daysSinceReview >= 30 && props.notifPrefs?.monthlyReviews !== false ? (
            <Card
              style={{
                background: `var(--amber-soft)`,
                borderColor: `transparent`,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <p
                  className="text-sm"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  It's been over a month since you last reviewed your money. A few minutes here is
                  worth more than any other few minutes in the app.
                </p>
                <button
                  className="ss-btn-ghost text-xs flex-shrink-0 ss-focus"
                  onClick={markReviewed}
                >
                  Mark reviewed
                </button>
              </div>
            </Card>
          ) : daysSinceReview >= 7 && props.notifPrefs?.weeklyReviews !== false ? (
            <Card
              style={{
                background: Q,
                borderColor: `transparent`,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <p
                  className="text-sm"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {`You haven't checked your budget in `}
                  {daysSinceReview}
                  {` days — a 30-second check-in keeps you on track.`}
                </p>
                <button
                  className="ss-btn-ghost text-xs flex-shrink-0 ss-focus"
                  onClick={markReviewed}
                >
                  Mark reviewed
                </button>
              </div>
            </Card>
          ) : null}
          {nextIncome && (
            <div
              className="flex items-center gap-2 text-xs px-1"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              <CalendarClockIcon size={13} />
              <span>
                {he}
                {` (`}
                {formatLongDate(new Date(nextIncome.nextDate))})
              </span>
            </div>
          )}
          {ge ? (
            <Card
              style={{
                background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
                borderColor: `transparent`,
              }}
              onClick={() => setSection(`Student Finance`)}
              hover={true}
            >
              <span
                className="text-xs font-semibold uppercase tracking-wide"
                style={{
                  color: `var(--cobalt)`,
                }}
              >
                Student Loan Countdown
              </span>
              <div
                className="ss-mono text-4xl font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {_e}d
              </div>
              <div
                className="text-xs mt-1"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {`until `}
                {formatMoney(ge.amount)}
                {` lands · `}
                {formatLongDate(new Date(ge.date))}
              </div>
            </Card>
          ) : (
            <Card
              style={{
                background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
                borderColor: `transparent`,
              }}
              onClick={() => setSection(`Student Finance`)}
              hover={true}
            >
              <span
                className="text-xs font-semibold uppercase tracking-wide"
                style={{
                  color: `var(--cobalt)`,
                }}
              >
                Student Loan Countdown
              </span>
              <p
                className="text-sm mt-1"
                style={{
                  color: `var(--ink)`,
                }}
              >
                No upcoming payments — add one in Student Finance to see your countdown.
              </p>
            </Card>
          )}
          <StatCard
            label="Remaining Budget"
            value={remaining}
            format={formatMoney}
            sub={`${totalBudget > 0 ? Math.round((remaining / totalBudget) * 100) : 0}% of £${totalBudget} total`}
            icon={WalletIcon}
            onClick={() => setSection(`Budget`)}
          />
          <Card>
            <SectionHeader title="Total spending" />
            <div
              className="ss-mono text-2xl font-semibold mb-3"
              style={{
                color: `var(--ink)`,
              }}
            >
              {formatMoney(P)}
            </div>
            <div
              className="h-2.5 rounded-full overflow-hidden flex mb-2"
              style={{
                background: `var(--ring-track)`,
              }}
            >
              <div
                style={{
                  width: `${fe}%`,
                  background: `var(--cobalt)`,
                }}
              />
              <div
                style={{
                  width: `${pe}%`,
                  background: `var(--amber)`,
                }}
              />
            </div>
            <div
              className="flex items-center justify-between text-xs"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              <span>
                {fe}% spent on Needs ({formatMoney(needsSpent)})
              </span>
              <span>
                {pe}% spent on Wants ({formatMoney(wantsSpent)})
              </span>
            </div>
          </Card>
          {F && (
            <Card>
              <SectionHeader title="Most spent on" />
              <div className="flex items-center gap-3">
                <span
                  className="rounded-full p-2.5 flex-shrink-0"
                  style={{
                    background: `${me.color}1A`,
                  }}
                >
                  <me.icon
                    size={18}
                    style={{
                      color: me.color,
                    }}
                  />
                </span>
                <div className="flex-1 min-w-0">
                  <div
                    className="text-sm font-semibold truncate"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {F.name}
                  </div>
                  <div
                    className="text-xs"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {P > 0 ? Math.round((F.total / P) * 100) : 0}% of total spending
                  </div>
                </div>
                <span
                  className="ss-mono text-lg font-semibold flex-shrink-0"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {formatMoney(F.total)}
                </span>
              </div>
            </Card>
          )}
          <BillsAndSubscriptions bills={props.bills} setBills={props.setBills} />
          <BudgetAdvice
            bills={props.bills}
            needsSpent={needsSpent}
            needsBudget={allocation.needs}
            wantsSpent={wantsSpent}
            wantsBudget={allocation.wants}
            remaining={remaining}
            totalBudget={totalBudget}
            daysToNextIncome={daysToNextIncome}
            avgDailySpend={avgDailySpend}
            dailyLimit={dailyLimit}
            statusKey={statusKey}
            transactions={transactions}
            savingsGoals={D}
            weeklyLeft={le}
            daysSinceReview={daysSinceReview}
          />
        </div>
      )}
      {section === `Student Finance` && (
        <StudentFinancePayments
          payments={studentFinancePayments}
          setPayments={setStudentFinancePayments}
        />
      )}
      {section === `Budget` && (
        <BudgetAllocation
          totalBudget={totalBudget}
          setTotalBudget={setTotalBudget}
          remaining={remaining}
          needsSpent={needsSpent}
          wantsSpent={wantsSpent}
          savingsProgress={savingsProgress}
          daysToNextIncome={daysToNextIncome}
          avgDailySpend={avgDailySpend}
          dailyLimit={dailyLimit}
          weeklyLimit={weeklyLimit}
          customDailyLimit={customDailyLimit}
          setCustomDailyLimit={setCustomDailyLimit}
          statusKey={statusKey}
          forecastText={S}
          allocation={allocation}
          setAllocationCategory={setAllocationCategory}
          transactions={transactions}
          incomeSources={C}
          setIncomeSources={setIncomeSources}
          sortedIncome={T}
          nextIncome={nextIncome}
          totalExpectedIncome={E}
          savingsGoals={D}
        />
      )}
      {section === `Needs` && (
        <CategoryBudget
          label="Needs"
          accent="cobalt"
          categories={wr}
          customCategories={A}
          hiddenCategories={M}
          onAddCustomCategory={ye}
          onRemoveCategory={xe}
          budget={allocation.needs}
          spent={needsSpent}
          transactions={transactions}
          onQuickAdd={Se}
          tips={gu}
        />
      )}
      {section === `Wants` && (
        <CategoryBudget
          label="Wants"
          accent="amber"
          categories={Tr}
          customCategories={customWantsCategories}
          hiddenCategories={hiddenWantsCategories}
          onAddCustomCategory={ve}
          onRemoveCategory={be}
          budget={allocation.wants}
          spent={wantsSpent}
          transactions={transactions}
          onQuickAdd={Se}
          tips={_u}
        />
      )}
      {section === `Savings` && <SavingsGoals tips={vu} goals={D} setGoals={O} weeklyRate={de} />}
    </div>
  );
}
