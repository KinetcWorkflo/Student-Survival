import { Fragment, useState } from "react";
import { CheckIcon, XIcon } from "lucide-react";
import { Badge, Card, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { $ } from "../health/ExercisePlan.jsx";
import { useToast } from "../../lib/contexts.js";
import { formatLongDate } from "../../lib/dates.js";
import { formatMoney } from "../../lib/format.js";
const Ef = {
  monthly: {
    price: 3.99,
    per: `month`,
    note: `Billed monthly`,
  },
  annual: {
    price: 29.99,
    per: `year`,
    note: `Billed once a year`,
  },
};
const Df = +(Ef.monthly.price * 12 - Ef.annual.price).toFixed(2);
const Of = +(Ef.annual.price / 12).toFixed(2);
const kf = [
  `Budget, Needs, Wants and Savings tracking`,
  `Assignments, timetable and grade calculator`,
  `Career profile, CV checklist and interview prep`,
  `Habits, nutrition, exercise and journal`,
  `The rule-based advice built into each section`,
  `Resources — 29 guides, free forever`,
  `Notes, Events and your own planning`,
];
const Af = [
  `Everything in Free, always`,
  `A morning and evening brief built from your own day`,
  `Lifestyle Progress — where each area stands and what to fix next`,
  `Insights — daily, weekly and monthly analysis of your own data`,
  `Milestones — the record of what your degree added up to`,
  `Student Grocery Kit — meal planning, price comparison and a cupboard that builds your list`,
  `Today — the handful of actions worth doing, ranked across everything`,
  `Study Planner — every deadline ranked by what it will actually cost you`,
  `Countdowns — every dated thing in the app in one place`,
  `House Hub — shared bills split, settled and rota'd`,
  `Emergency Mode — for the weeks that need a different plan`,
  `Resources read against your own budget, marks and sleep`,
  `Personal Mentors for money, study, career and wellbeing`,
  `Targets that adapt to the goal you set`,
  `New analysis added as the app grows`,
];
const jf = [
  {
    feature: `Budget tracking`,
    free: true,
    premium: true,
  },
  {
    feature: `Academic and career planning`,
    free: true,
    premium: true,
  },
  {
    feature: `Built-in advice in each section`,
    free: true,
    premium: true,
  },
  {
    feature: `Student Resources — every guide`,
    free: true,
    premium: true,
  },
  {
    feature: `Lifestyle Progress — status, why, next step`,
    free: false,
    premium: true,
  },
  {
    feature: `Daily assistant briefs`,
    free: false,
    premium: true,
  },
  {
    feature: `Insights and Milestones`,
    free: false,
    premium: true,
  },
  {
    feature: `Daily, weekly and monthly reviews`,
    free: false,
    premium: true,
  },
  {
    feature: `Resources applied to your own numbers`,
    free: false,
    premium: true,
  },
  {
    feature: `Personal Mentors`,
    free: false,
    premium: true,
  },
  {
    feature: `Goal-adaptive targets`,
    free: false,
    premium: true,
  },
];
export function PremiumScreen({ subscriptionPlan, setSubscriptionPlan, billing }) {
  let n = useToast(),
    [r, i] = useState(`monthly`),
    a = subscriptionPlan === `Premium`,
    o = Ef[r],
    stripeMode = billing?.mode === `stripe`,
    details = billing?.details,
    s =
      stripeMode && details?.periodEnd
        ? new Date(details.periodEnd)
        : new Date(new Date($).getTime() + (r === `annual` ? 365 : 30) * 864e5),
    c = () => {
      if (stripeMode) {
        billing.startCheckout(r);
        return;
      }
      setSubscriptionPlan(`Premium`);
      n(`Demo mode — Premium switched on. No payment was taken.`, {
        tone: `default`,
      });
    },
    l = () => {
      if (stripeMode) {
        billing.manage();
        return;
      }
      setSubscriptionPlan(`Free`);
      n(`Premium switched off — you're back on Free and keep all your data.`, {
        tone: `default`,
      });
    },
    UComponent = ({ on }) =>
      on ? (
        <CheckIcon
          size={15}
          style={{
            color: `var(--mint)`,
          }}
        />
      ) : (
        <XIcon
          size={14}
          style={{
            color: `var(--ink-faint)`,
          }}
        />
      );
  return (
    <div className="ss-fade-in space-y-6 max-w-3xl">
      <div>
        <SectionHeader
          eyebrow="Student Survival Premium"
          title="Your personalised student life assistant"
        />
        <p
          className="text-sm leading-relaxed"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          Free gives you everything you need to run your week. Premium is for when you want the app
          to make sense of it — spotting the patterns in your spending, study and health that are
          hard to see from the inside.
        </p>
      </div>
      <div className="flex items-center justify-center gap-2">
        <div
          className="inline-flex rounded-full p-1"
          style={{
            background: `var(--surface-alt)`,
            border: `1px solid var(--border)`,
          }}
        >
          {[
            [`monthly`, `Monthly`],
            [`annual`, `Yearly`],
          ].map(([e, t]) => (
            <button
              key={e}
              onClick={() => i(e)}
              className="px-4 py-1.5 rounded-full text-sm font-semibold ss-focus flex items-center gap-1.5"
              style={{
                background: r === e ? `var(--cobalt)` : `transparent`,
                color: r === e ? `var(--on-accent)` : `var(--ink-soft)`,
                transition: `background .15s ease`,
              }}
            >
              {t}
              {e === `annual` && (
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{
                    background: r === e ? `rgba(255,255,255,0.22)` : `var(--mint-soft)`,
                    color: r === e ? `white` : `var(--mint)`,
                  }}
                >
                  {`SAVE `}
                  {formatMoney(Df)}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <Card
          style={{
            borderColor: a ? `var(--border)` : `var(--cobalt)`,
          }}
        >
          <div className="flex items-center justify-between mb-1">
            <span
              className="ss-display text-lg font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              Free
            </span>
            {!a && (
              <Badge color="var(--cobalt)" bg="var(--cobalt-soft)">
                Your plan
              </Badge>
            )}
          </div>
          <div className="flex items-baseline gap-1.5 mb-1">
            <span
              className="ss-mono text-3xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              £0
            </span>
            <span
              className="text-sm"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              /month
            </span>
          </div>
          <div
            className="text-xs mb-4"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Free forever — no card needed
          </div>
          <div className="space-y-2 mb-4">
            {kf.map((e) => (
              <div key={e} className="flex items-start gap-2.5">
                <CheckIcon
                  size={14}
                  className="flex-shrink-0 mt-0.5"
                  style={{
                    color: `var(--mint)`,
                  }}
                />
                <span
                  className="text-sm leading-relaxed"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {e}
                </span>
              </div>
            ))}
          </div>
          <div
            className="text-xs text-center py-2.5"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {a ? `Included with Premium` : `You're on this plan`}
          </div>
        </Card>
        <Card
          style={{
            borderColor: `var(--cobalt)`,
            borderWidth: 2,
            background: Q,
          }}
        >
          <div className="flex items-center justify-between mb-1">
            <span
              className="ss-display text-lg font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              Premium
            </span>
            <Badge color="var(--cobalt)" bg="var(--surface)">
              {a ? `Your plan` : `Recommended`}
            </Badge>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span
              className="ss-mono text-3xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {formatMoney(o.price)}
            </span>
            <span
              className="text-sm"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              /{o.per}
            </span>
          </div>
          {r === `annual` ? (
            <div
              className="text-xs mt-1 mb-4"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {`Works out at `}
              <strong
                style={{
                  color: `var(--ink)`,
                }}
              >
                {formatMoney(Of)}
                {` a month`}
              </strong>
              {` — `}
              {formatMoney(Df)}
              {` less than paying monthly.`}
            </div>
          ) : (
            <div
              className="text-xs mt-1 mb-4"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {`Around `}
              <strong
                style={{
                  color: `var(--ink)`,
                }}
              >
                92p a week
              </strong>
              {` — less than a coffee.`}
            </div>
          )}
          <div className="space-y-2 mb-4">
            {Af.map((e) => (
              <div key={e} className="flex items-start gap-2.5">
                <CheckIcon
                  size={14}
                  className="flex-shrink-0 mt-0.5"
                  style={{
                    color: `var(--mint)`,
                  }}
                />
                <span
                  className="text-sm leading-relaxed"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e}
                </span>
              </div>
            ))}
          </div>
          {a ? (
            <>
              <div
                className="text-xs text-center mb-2"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {stripeMode && details?.cancelAtPeriodEnd ? `Ends ` : `Renews `}
                {formatLongDate(s)}
              </div>
              <button
                className="ss-btn-ghost w-full text-sm ss-focus"
                style={{
                  color: `var(--coral)`,
                }}
                onClick={l}
                disabled={billing?.busy}
              >
                {stripeMode ? `Manage or cancel subscription` : `Switch off Premium (demo)`}
              </button>
            </>
          ) : (
            <>
              <button
                className="ss-btn-primary w-full ss-focus"
                onClick={c}
                disabled={billing?.busy}
              >
                {billing?.busy ? `Opening secure checkout…` : `Start Premium`}
              </button>
              <div
                className="text-xs text-center mt-2"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {stripeMode
                  ? `Secure payment by Stripe · Cancel anytime · ${o.note}`
                  : `Demo mode — no payment is taken`}
              </div>
            </>
          )}
        </Card>
      </div>
      <Card>
        <SectionHeader eyebrow="Side by side" title="What's included" />
        <div className="grid grid-cols-[1fr_56px_56px] gap-y-1 items-center">
          <div />
          <div
            className="text-xs font-semibold uppercase tracking-wide text-center"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Free
          </div>
          <div
            className="text-xs font-semibold uppercase tracking-wide text-center"
            style={{
              color: `var(--cobalt)`,
            }}
          >
            Premium
          </div>
          {jf.map((e) => (
            <Fragment key={e.feature}>
              <div
                className="text-sm py-2.5 pr-2 border-b"
                style={{
                  color: `var(--ink)`,
                  borderColor: `var(--border)`,
                }}
              >
                {e.feature}
              </div>
              <div
                className="flex justify-center py-2.5 border-b"
                style={{
                  borderColor: `var(--border)`,
                }}
              >
                <UComponent on={e.free} />
              </div>
              <div
                className="flex justify-center py-2.5 border-b"
                style={{
                  borderColor: `var(--border)`,
                }}
              >
                <UComponent on={e.premium} />
              </div>
            </Fragment>
          ))}
        </div>
      </Card>
    </div>
  );
}
