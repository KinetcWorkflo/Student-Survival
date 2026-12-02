import { useMemo, useState } from "react";
import { jsx } from "react/jsx-runtime";
import {
  BookOpenIcon,
  CalendarClockIcon,
  CheckIcon,
  FileTextIcon,
  FlameIcon,
  SparklesIcon,
  StickyNoteIcon,
  TargetIcon,
  TriangleAlertIcon,
  WalletIcon,
  XIcon,
} from "lucide-react";
import { Card, PillTabs, SectionHeader } from "../../components/ui.jsx";
import { go, ho, mo, po } from "./assistant.js";
import { Q } from "../finance/financeLogic.js";
const Gl = {
  class: BookOpenIcon,
  study: FileTextIcon,
  money: WalletIcon,
  event: CalendarClockIcon,
  habit: FlameIcon,
  note: StickyNoteIcon,
};
const Kl = {
  critical: `var(--coral)`,
  warning: `var(--amber)`,
  positive: `var(--mint)`,
  info: `var(--cobalt)`,
};
function AssistantItem({ item }) {
  return (
    <div
      className="flex items-start gap-3 py-2.5 border-b last:border-b-0"
      style={{
        borderColor: `var(--border)`,
      }}
    >
      <div
        className="rounded-full flex items-center justify-center flex-shrink-0"
        style={{
          width: 28,
          height: 28,
          background: `var(--surface-alt)`,
        }}
      >
        {jsx(Gl[item.icon] || SparklesIcon, {
          size: 14,
          style: {
            color: Kl[item.tone] || `var(--cobalt)`,
          },
        })}
      </div>
      <div className="flex-1 min-w-0">
        <div
          className="text-sm font-medium leading-snug"
          style={{
            color: `var(--ink)`,
          }}
        >
          {item.label}
        </div>
        {item.detail && (
          <div
            className="text-xs mt-0.5 leading-relaxed"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {item.detail}
          </div>
        )}
      </div>
    </div>
  );
}
const Jl = {
  yes: {
    color: `var(--mint)`,
    bg: `var(--mint-soft)`,
    icon: CheckIcon,
    label: `Go ahead`,
  },
  tight: {
    color: `var(--amber)`,
    bg: `var(--amber-soft)`,
    icon: TriangleAlertIcon,
    label: `Tight`,
  },
  no: {
    color: `var(--coral)`,
    bg: `var(--coral-soft)`,
    icon: TriangleAlertIcon,
    label: `Not this week`,
  },
};
function AffordabilityCheck({ ctx }) {
  let [t, n] = useState(``),
    [r, i] = useState(``),
    a = parseFloat(t),
    o = Number.isFinite(a) && a > 0 ? go(ctx, a) : null,
    s = o ? Jl[o.verdict] : null;
  return (
    <Card>
      <SectionHeader eyebrow="Before you tap your card" title="Can I afford this?" />
      <div className="flex gap-2 mb-3">
        <input
          className="ss-input"
          style={{
            maxWidth: 120,
          }}
          inputMode="decimal"
          placeholder="£0.00"
          value={t}
          onChange={(e) => n(e.target.value.replace(/[^\d.]/g, ``))}
        />
        <input
          className="ss-input flex-1"
          placeholder="What is it? (optional)"
          value={r}
          onChange={(e) => i(e.target.value)}
        />
      </div>
      {o ? (
        <div
          className="rounded-xl p-4 ss-fade-in"
          style={{
            background: s.bg,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <s.icon
              size={16}
              style={{
                color: s.color,
              }}
            />
            <span
              className="ss-display text-sm font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {o.headline}
            </span>
          </div>
          <div className="space-y-1.5">
            {o.lines.map((e, t) => (
              <p
                key={t}
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e}
              </p>
            ))}
          </div>
          {r.trim() && (
            <div
              className="text-xs mt-2.5"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {`Checked against your budget for: `}
              {r.trim()}
            </div>
          )}
        </div>
      ) : (
        <p
          className="text-sm"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Type an amount and this checks it against what's actually left and the days until your
          next payment. Bills coming up get a mention, but they don't change the answer.
        </p>
      )}
    </Card>
  );
}
export function AssistantScreen(props) {
  let t = new Date().getHours(),
    [n, r] = useState(t < 12 ? `Morning` : t < 17 ? `Afternoon` : `Evening`),
    i = useMemo(() => po(props), [props]),
    a = useMemo(() => mo(props), [props]),
    o = useMemo(() => ho(props), [props]);
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow="Your day, worked out for you" title="Assistant" />
      <PillTabs options={[`Morning`, `Afternoon`, `Evening`]} active={n} onChange={r} />
      {n === `Afternoon` ? (
        <>
          <Card
            style={{
              background: Q,
              borderColor: `transparent`,
            }}
          >
            <div
              className="ss-display text-lg font-semibold mb-1"
              style={{
                color: `var(--ink)`,
              }}
            >
              {a.greeting}
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink)`,
              }}
            >
              {a.headline}
            </p>
          </Card>
          {a.done.length > 0 && (
            <Card>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-2.5"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Done so far
              </div>
              <div className="space-y-2">
                {a.done.map((e, t) => (
                  <div key={t} className="flex items-start gap-2.5">
                    <CheckIcon
                      size={15}
                      className="flex-shrink-0"
                      style={{
                        color: `var(--mint)`,
                        marginTop: 2,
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
            </Card>
          )}
          <Card>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Still open
            </div>
            {a.items.length ? (
              a.items.map((e) => <AssistantItem key={e.key} item={e} />)
            ) : (
              <p
                className="text-sm py-3"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Nothing left on today's list.
              </p>
            )}
          </Card>
          {a.focus && (
            <Card>
              <div className="flex items-start gap-3">
                <div
                  className="rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    width: 30,
                    height: 30,
                    background: `var(--cobalt-soft)`,
                  }}
                >
                  <TargetIcon
                    size={15}
                    style={{
                      color: `var(--cobalt)`,
                    }}
                  />
                </div>
                <div>
                  <div
                    className="text-xs font-semibold uppercase tracking-wide mb-1"
                    style={{
                      color: `var(--cobalt)`,
                    }}
                  >
                    Best use of the rest of the day
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {a.focus}
                  </p>
                </div>
              </div>
            </Card>
          )}
        </>
      ) : n === `Morning` ? (
        <>
          <Card
            style={{
              background: Q,
              borderColor: `transparent`,
            }}
          >
            <div
              className="ss-display text-lg font-semibold mb-1"
              style={{
                color: `var(--ink)`,
              }}
            >
              {i.greeting}
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink)`,
              }}
            >
              {i.headline}
            </p>
          </Card>
          <Card>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Today
            </div>
            {i.items.length ? (
              i.items.map((e) => <AssistantItem key={e.key} item={e} />)
            ) : (
              <p
                className="text-sm py-3"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Nothing scheduled and nothing due. Genuinely a free day.
              </p>
            )}
          </Card>
          {i.focus && (
            <Card>
              <div className="flex items-start gap-3">
                <div
                  className="rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    width: 30,
                    height: 30,
                    background: `var(--cobalt-soft)`,
                  }}
                >
                  <TargetIcon
                    size={15}
                    style={{
                      color: `var(--cobalt)`,
                    }}
                  />
                </div>
                <div>
                  <div
                    className="text-xs font-semibold uppercase tracking-wide mb-1"
                    style={{
                      color: `var(--cobalt)`,
                    }}
                  >
                    Start here
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {i.focus}
                  </p>
                </div>
              </div>
            </Card>
          )}
        </>
      ) : (
        <>
          <Card>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-3"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Today you
            </div>
            <div className="space-y-2">
              {o.wins.map((e, t) => (
                <div key={`w${t}`} className="flex items-start gap-2.5">
                  <CheckIcon
                    size={15}
                    className="flex-shrink-0"
                    style={{
                      color: `var(--mint)`,
                      marginTop: 2,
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
              {o.misses.map((e, t) => (
                <div key={`m${t}`} className="flex items-start gap-2.5">
                  <XIcon
                    size={15}
                    className="flex-shrink-0"
                    style={{
                      color: `var(--ink-faint)`,
                      marginTop: 2,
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
              {!o.wins.length && !o.misses.length && (
                <p
                  className="text-sm"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  Nothing recorded today yet.
                </p>
              )}
            </div>
          </Card>
          <Card>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-3"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Tomorrow
            </div>
            <div className="space-y-2">
              {o.tomorrow.map((e, t) => (
                <div key={t} className="flex items-start gap-2.5">
                  <span
                    className="rounded-full flex-shrink-0"
                    style={{
                      width: 5,
                      height: 5,
                      background: `var(--ink-faint)`,
                      marginTop: 8,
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
              {!o.tomorrow.length && (
                <p
                  className="text-sm"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  Nothing scheduled tomorrow.
                </p>
              )}
            </div>
          </Card>
          {o.focus && (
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
                Tomorrow's first move
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {o.focus}
              </p>
            </Card>
          )}
        </>
      )}
      <AffordabilityCheck ctx={props} />
    </div>
  );
}
