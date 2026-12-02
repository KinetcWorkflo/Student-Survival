import { useState } from "react";
import { ChevronRightIcon, SproutIcon } from "lucide-react";
import { CircularProgress } from "../../components/CircularProgress.jsx";
import { highlightNumbers } from "../../components/highlightNumbers.jsx";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { formatMoney } from "../../lib/format.js";
export function IncomePlannerScreen({ plan, hourly, setHourly, phase, goToBudget, goTo }) {
  let [o, s] = useState(false),
    [c, l] = useState(String(hourly)),
    u = plan.shortfall <= 0,
    d = Math.max(1, ...plan.months.map((e) => Math.max(e.in, e.out)));
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow="Money you haven't got yet" title="Income Planner" />
      {plan.gap ? (
        <Card
          style={{
            background: u ? `var(--mint-soft)` : `var(--amber-soft)`,
            borderColor: `transparent`,
          }}
        >
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-1"
            style={{
              color: u ? `var(--mint)` : `var(--amber)`,
            }}
          >
            {plan.gapDays}
            {` days until `}
            {plan.gapLabel.toLowerCase()}
          </div>
          <div
            className="ss-display text-3xl font-semibold leading-tight"
            style={{
              color: `var(--ink)`,
            }}
          >
            {u ? `Covered` : formatMoney(plan.shortfall)}
          </div>
          <p
            className="text-sm leading-relaxed mt-1.5"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {u
              ? `Living at ${formatMoney(plan.monthly)} a month costs about ${formatMoney(plan.livingCost)} over that stretch, and you've got roughly ${formatMoney(plan.expectedIn)} coming in.`
              : `${formatMoney(plan.livingCost)} of living costs against about ${formatMoney(plan.expectedIn)} of recorded income. That's the shortfall — not a worst case, just the arithmetic.`}
          </p>
          {!u && (
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div
                className="rounded-xl p-3"
                style={{
                  background: `var(--surface)`,
                }}
              >
                <div
                  className="ss-mono text-xl font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {plan.hours}h
                </div>
                <div
                  className="text-xs"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {`of work at `}
                  {formatMoney(plan.hourly)}/hr
                </div>
              </div>
              <div
                className="rounded-xl p-3"
                style={{
                  background: `var(--surface)`,
                }}
              >
                <div
                  className="ss-mono text-xl font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {formatMoney(plan.perWeek)}
                </div>
                <div
                  className="text-xs"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  a week, either earned or not spent
                </div>
              </div>
            </div>
          )}
        </Card>
      ) : (
        <Card>
          <div
            className="ss-display text-lg font-semibold mb-1"
            style={{
              color: `var(--ink)`,
            }}
          >
            Nothing to plan against yet
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            No future student finance or loan payment is recorded, so there's no gap to measure.
            Adding the date turns this page into a countdown with a number on it.
          </p>
          <button
            className="ss-btn-primary w-full mt-3 ss-focus"
            onClick={() => goToBudget(`Student Finance`)}
          >
            Add your payment dates
          </button>
        </Card>
      )}
      <Card>
        <SectionHeader
          eyebrow="What it would take"
          title="Your hourly rate"
          action={
            <button
              className="ss-btn-ghost text-sm ss-focus"
              onClick={() => {
                l(String(hourly));
                s(true);
              }}
            >
              Change
            </button>
          }
        />
        {o ? (
          <div className="flex flex-wrap gap-2">
            <input
              className="ss-input"
              style={{
                flex: `1 1 120px`,
                minWidth: 0,
              }}
              type="number"
              step="0.01"
              min="0"
              value={c}
              onChange={(e) => l(e.target.value)}
              aria-label="Hourly rate in pounds"
            />
            <button
              className="ss-btn-primary ss-focus"
              onClick={() => {
                let e = parseFloat(c);
                if (e > 0) {
                  setHourly(Math.round(e * 100) / 100);
                }
                s(false);
              }}
            >
              Save
            </button>
          </div>
        ) : (
          <p
            className="text-sm leading-relaxed"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {`Hours above are worked out at `}
            <span
              className="ss-mono font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {formatMoney(hourly)}
            </span>
            {` an hour. The default is the National Living Wage for 21-and-overs introduced in April 2025 — change it to what you actually earn and every figure here follows.`}
          </p>
        )}
      </Card>
      {plan.insights.length > 0 && (
        <Card>
          <SectionHeader eyebrow="What it means" title="Reading the gap" />
          <div className="space-y-2">
            {plan.insights.map((e, t) => (
              <div
                key={t}
                className="flex items-start gap-2.5 rounded-xl p-3"
                style={{
                  background:
                    e.tone === `warning`
                      ? `var(--amber-soft)`
                      : e.tone === `positive`
                        ? `var(--mint-soft)`
                        : `var(--surface-alt)`,
                }}
              >
                <span
                  className="rounded-full flex-shrink-0 mt-1.5"
                  style={{
                    width: 6,
                    height: 6,
                    background:
                      e.tone === `warning`
                        ? `var(--amber)`
                        : e.tone === `positive`
                          ? `var(--mint)`
                          : `var(--cobalt)`,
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
      {plan.gap && plan.shortfall > 0 && (
        <Card>
          <SectionHeader eyebrow={plan.target.label} title="Target for September" />
          <div className="flex items-center gap-3">
            <CircularProgress
              pct={plan.target.pct}
              size={56}
              stroke={6}
              color={plan.target.pct >= 100 ? `var(--mint)` : `var(--cobalt)`}
            />
            <div className="flex-1 min-w-0">
              <div
                className="ss-display text-base font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {formatMoney(plan.target.saved)}
                {` of `}
                {formatMoney(plan.target.amount)}
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                What's in your savings goals, against the gap above. Money in a goal is money that
                survives August — money in your current account generally isn't.
              </p>
            </div>
          </div>
          <button
            className="ss-btn-ghost w-full text-sm mt-3 ss-focus"
            onClick={() => goToBudget(`Savings`)}
          >
            Open your savings goals
          </button>
        </Card>
      )}
      <Card>
        <SectionHeader eyebrow="What's actually landed" title="Income, last four months" />
        <div
          className="flex items-end gap-2"
          style={{
            height: 92,
          }}
        >
          {plan.trend.map((t) => {
            let n = Math.max(1, ...plan.trend.map((e) => e.amount));
            return (
              <div
                key={t.label}
                className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full"
              >
                <span
                  className="ss-mono text-[11px] font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {t.amount ? `£${t.amount}` : `—`}
                </span>
                <div
                  className="w-full rounded-t-lg"
                  style={{
                    height: `${Math.max(3, (t.amount / n) * 100)}%`,
                    background: t.amount ? `var(--mint)` : `var(--surface-alt)`,
                  }}
                />
                <span
                  className="text-[11px]"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {t.label}
                </span>
              </div>
            );
          })}
        </div>
        <p
          className="text-[11px] leading-snug mt-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Income you've actually recorded as a transaction, not what you expect to be paid. A blank
          month means nothing was logged, which is not the same as nothing arriving.
        </p>
      </Card>
      <Card>
        <SectionHeader eyebrow="The thing nobody checks" title="Tax" />
        <p
          className="text-sm leading-relaxed"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {highlightNumbers(plan.tax.note)}
        </p>
        <p
          className="text-[11px] leading-snug mt-2.5"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Guidance using the UK personal allowance for 2025/26, worked out from the income you've
          recorded here. Student Survival never sees a payslip, so this is a prompt to check yours —
          not a calculation of what you owe.
        </p>
      </Card>
      <Card>
        <SectionHeader eyebrow="Six months out" title="Money in, money out" />
        <div className="space-y-3">
          {plan.months.map((e) => (
            <div key={e.key}>
              <div className="flex items-baseline justify-between mb-1">
                <span
                  className="text-sm font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.label}
                  {e.partial ? ` (rest of)` : ``}
                </span>
                <span
                  className="ss-mono text-sm font-semibold"
                  style={{
                    color: e.running < 0 ? `var(--coral)` : `var(--mint)`,
                  }}
                >
                  {e.running < 0 ? `−` : `+`}
                  {formatMoney(Math.abs(e.running))}
                </span>
              </div>
              <div className="flex gap-1 items-center">
                <div
                  className="flex-1 rounded-full overflow-hidden"
                  style={{
                    height: 8,
                    background: `var(--surface-alt)`,
                  }}
                >
                  <div
                    style={{
                      width: `${(e.in / d) * 100}%`,
                      height: `100%`,
                      background: `var(--mint)`,
                    }}
                  />
                </div>
                <div
                  className="flex-1 rounded-full overflow-hidden"
                  style={{
                    height: 8,
                    background: `var(--surface-alt)`,
                  }}
                >
                  <div
                    style={{
                      width: `${(e.out / d) * 100}%`,
                      height: `100%`,
                      background: `var(--coral)`,
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-between mt-0.5">
                <span
                  className="text-[11px] ss-mono"
                  style={{
                    color: `var(--mint)`,
                  }}
                >
                  {formatMoney(e.in)}
                  {` in`}
                </span>
                <span
                  className="text-[11px] ss-mono"
                  style={{
                    color: `var(--coral)`,
                  }}
                >
                  {formatMoney(e.out)}
                  {` out`}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p
          className="text-[11px] leading-snug mt-4"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          The running figure is your position relative to today, not a bank balance. Outgoings use
          the monthly budget you set, which already covers rent and bills — your Upcoming Bills list
          is a reminder only and is deliberately never added on top, because that would count rent
          twice.
        </p>
      </Card>
      <Card>
        <div className="flex items-start gap-2.5">
          <SproutIcon
            size={16}
            className="flex-shrink-0 mt-0.5"
            style={{
              color: `var(--mint)`,
            }}
          />
          <div className="flex-1 min-w-0">
            <div
              className="text-sm font-semibold mb-1"
              style={{
                color: `var(--ink)`,
              }}
            >
              Closing a gap is a habit, not a decision
            </div>
            <p
              className="text-sm leading-relaxed mb-2.5"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {`The Growth Hub has challenges built for `}
              {phase.label.toLowerCase()}
              {` that are checked against your real transactions rather than your intentions.`}
            </p>
            <button
              className="ss-btn-ghost text-sm ss-focus flex items-center gap-1.5"
              onClick={() => goTo(`growth`)}
            >
              {`Open the Growth Hub `}
              <ChevronRightIcon size={14} />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
