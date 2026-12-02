import { ChevronRightIcon, TriangleAlertIcon } from "lucide-react";
import { highlightNumbers } from "../../components/highlightNumbers.jsx";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { useToast } from "../../lib/contexts.js";
import { formatMoney } from "../../lib/format.js";
export function EmergencyModeScreen({ signal, plan, ctx, active, setActive, onOpen }) {
  let o = useToast(),
    s = [...new Set(signal.signals.map((e) => e.key))];
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow="Everything else can wait" title="Emergency Mode" />
      <Card
        style={{
          background: active ? `var(--coral-soft)` : `var(--surface)`,
          borderColor: active ? `transparent` : `var(--border)`,
        }}
      >
        <div className="flex items-start gap-3 mb-3">
          <span
            className="rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              width: 40,
              height: 40,
              background: active ? `var(--surface)` : `var(--surface-alt)`,
            }}
          >
            <TriangleAlertIcon
              size={19}
              style={{
                color: active ? `var(--coral)` : `var(--ink-faint)`,
              }}
            />
          </span>
          <div className="flex-1 min-w-0">
            <div
              className="ss-display text-lg font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {active ? `Emergency Mode is on` : signal.recommend ? `Recommended right now` : `Off`}
            </div>
            <p
              className="text-sm leading-relaxed mt-0.5"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {active
                ? `Home is stripped to today's priorities and the plan below. Turn it off whenever you're through it.`
                : signal.recommend
                  ? `Two or more areas are under strain at once. This isn't a bad day — it's a week that needs a different plan.`
                  : `Nothing in your data suggests you need this. It's here for when you do, and you can switch it on yourself any time.`}
            </p>
          </div>
        </div>
        <button
          className="ss-btn-primary w-full ss-focus"
          style={
            active
              ? {}
              : {
                  background: signal.recommend ? `var(--coral)` : `var(--cobalt)`,
                }
          }
          onClick={() => {
            setActive(!active);
            o(
              active
                ? `Emergency Mode off — Home is back to normal`
                : `Emergency Mode on — Home is stripped back`,
              {
                tone: active ? `default` : `success`,
              },
            );
          }}
        >
          {active ? `Turn off Emergency Mode` : `Turn on Emergency Mode`}
        </button>
      </Card>
      {signal.signals.length > 0 && (
        <Card>
          <SectionHeader
            eyebrow={`${s.length} area${s.length === 1 ? `` : `s`} under strain`}
            title="What the app can see"
          />
          <div className="space-y-2">
            {signal.signals.map((e, t) => (
              <div
                key={t}
                className="flex items-start gap-2.5 rounded-xl p-3"
                style={{
                  background: e.severity >= 3 ? `var(--coral-soft)` : `var(--amber-soft)`,
                }}
              >
                <span
                  className="rounded-full flex-shrink-0 mt-1.5"
                  style={{
                    width: 6,
                    height: 6,
                    background: e.severity >= 3 ? `var(--coral)` : `var(--amber)`,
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
      {ctx.nextIncome && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-1"
            style={{
              color: `var(--cobalt)`,
            }}
          >
            This ends on
          </div>
          <div
            className="ss-mono text-4xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {ctx.daysToNextIncome}d
          </div>
          <p
            className="text-sm mt-1"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {`until `}
            {ctx.nextIncome.label || `your next payment`}
            {` — `}
            {formatMoney(ctx.nextIncome.amount)}
            {` on `}
            {ctx.nextIncome.nextDate}
          </p>
        </Card>
      )}
      <div className="space-y-2">
        <SectionHeader eyebrow="Do these, in this order" title="Your recovery plan" />
        {plan.map((e, t) => (
          <Card
            key={e.key}
            className="ss-fade-in"
            style={{
              animationDelay: `${t * 50}ms`,
            }}
          >
            <div className="flex items-start gap-3">
              <span
                className="ss-mono text-sm font-semibold flex-shrink-0 rounded-lg flex items-center justify-center"
                style={{
                  width: 26,
                  height: 26,
                  background: `var(--surface-alt)`,
                  color: `var(--cobalt)`,
                }}
              >
                {t + 1}
              </span>
              <div className="flex-1 min-w-0">
                <div
                  className="ss-display text-base font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.title}
                </div>
                <p
                  className="text-sm leading-relaxed mt-1 whitespace-pre-line"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {highlightNumbers(e.body)}
                </p>
                <button
                  className="ss-btn-ghost text-sm mt-2.5 ss-focus flex items-center gap-1.5"
                  onClick={() => onOpen(e)}
                >
                  {e.action}
                  {` `}
                  <ChevronRightIcon size={14} />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
