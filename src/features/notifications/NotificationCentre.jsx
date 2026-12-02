import { useEffect, useMemo } from "react";
import {
  BookOpenIcon,
  BriefcaseIcon,
  CheckIcon,
  ChevronRightIcon,
  HeartIcon,
  LightbulbIcon,
  ShieldIcon,
  TargetIcon,
  WalletIcon,
} from "lucide-react";
import { highlightNumbers } from "../../components/highlightNumbers.jsx";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { bi } from "../grocery/groceryKit.js";
import { Cn, xn } from "./notificationRules.js";
import { timeAgo } from "../../lib/dates.js";
export const yf = (e) => bi[e]?.price || 0;
const bf = {
  Finance: {
    icon: WalletIcon,
    color: `var(--mint)`,
  },
  Academics: {
    icon: BookOpenIcon,
    color: `var(--cobalt)`,
  },
  Career: {
    icon: BriefcaseIcon,
    color: `#7A4CE1`,
  },
  "Health & Wellbeing": {
    icon: HeartIcon,
    color: `var(--coral)`,
  },
  Goals: {
    icon: TargetIcon,
    color: `var(--amber)`,
  },
  Insights: {
    icon: LightbulbIcon,
    color: `var(--skyblue)`,
  },
  Account: {
    icon: ShieldIcon,
    color: `var(--ink-soft)`,
  },
};
function NotificationItem({ n: e, seenAt, onOpen, index }) {
  let i = bf[e.category] || bf.Account,
    a = Cn[e.priority];
  return (
    <Card
      className="ss-fade-in"
      style={{
        animationDelay: `${Math.min(index, 8) * 45}ms`,
        borderLeft: `3px solid var(--${a.color})`,
      }}
    >
      <span className="sr-only">
        {a.label}
        {` priority.`}
      </span>
      <div className="flex items-start gap-3 mb-2.5">
        <span
          className="rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            width: 34,
            height: 34,
            background: `var(--surface-alt)`,
          }}
        >
          <i.icon
            size={16}
            style={{
              color: i.color,
            }}
            aria-hidden="true"
          />
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span
              className="text-xs font-semibold uppercase tracking-wide"
              style={{
                color: i.color,
              }}
            >
              {e.category}
            </span>
            <span
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {timeAgo(seenAt)}
            </span>
          </div>
          <h3
            className="ss-display text-base font-semibold leading-snug"
            style={{
              color: `var(--ink)`,
            }}
          >
            {e.title}
          </h3>
        </div>
      </div>
      <p
        className="text-sm leading-relaxed mb-3"
        style={{
          color: `var(--ink)`,
        }}
      >
        {highlightNumbers(e.body)}
      </p>
      <div
        className="rounded-xl p-3 mb-3"
        style={{
          background: `var(--surface-alt)`,
        }}
      >
        <div className="mb-2.5">
          <div
            className="text-xs font-semibold mb-0.5"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Why this matters
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {highlightNumbers(e.why)}
          </p>
        </div>
        <div>
          <div
            className="text-xs font-semibold mb-0.5"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Recommended action
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {highlightNumbers(e.action)}
          </p>
        </div>
      </div>
      <button
        className="ss-btn-primary w-full ss-focus flex items-center justify-center gap-1.5"
        onClick={() => onOpen(e)}
      >
        {e.actionLabel}
        {` `}
        <ChevronRightIcon size={15} />
      </button>
    </Card>
  );
}
export function NotificationCentre({ notifications, counts, seen, onSeen, onOpen: i }) {
  let a = useMemo(() => {
    let t = xn.slice(1),
      n = {
        critical: 3,
        high: 2,
        medium: 1,
      };
    return [...notifications].sort(
      (e, r) => t.indexOf(e.category) - t.indexOf(r.category) || n[r.priority] - n[e.priority],
    );
  }, [notifications]);
  useEffect(() => {
    onSeen(notifications.map((e) => e.id));
  }, [notifications, onSeen]);
  let o = counts.critical + counts.high + counts.medium;
  return (
    <div className="ss-fade-in space-y-5 max-w-2xl">
      <SectionHeader
        eyebrow="Only what deserves your attention today"
        title="Notification Centre"
      />
      {o > 0 && (
        <p
          className="text-xs -mt-2"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {o === 1
            ? `One thing worth your attention today`
            : `${o} things worth your attention today`}
          {` · clears overnight`}
        </p>
      )}
      {a.length > 0 ? (
        <div className="space-y-3">
          {a.map((e, t) => (
            <NotificationItem key={e.id} n={e} seenAt={seen[e.id]} onOpen={i} index={t} />
          ))}
        </div>
      ) : (
        <Card
          className="text-center py-10"
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <span
            className="rounded-full inline-flex items-center justify-center mb-3"
            style={{
              width: 46,
              height: 46,
              background: `var(--surface)`,
            }}
          >
            <CheckIcon
              size={22}
              style={{
                color: `var(--mint)`,
              }}
            />
          </span>
          <h3
            className="ss-display text-lg font-semibold mb-1.5"
            style={{
              color: `var(--ink)`,
            }}
          >
            You're all caught up
          </h3>
          <p
            className="text-sm leading-relaxed max-w-sm mx-auto"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            There are no important updates today — which is a good sign, not an empty page. Nothing
            is overdue, nothing is over budget, and nothing needs you right now.
          </p>
        </Card>
      )}
    </div>
  );
}
