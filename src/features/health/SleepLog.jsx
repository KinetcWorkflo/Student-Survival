import { useMemo, useState } from "react";
import { ClockIcon, MoonIcon } from "lucide-react";
import { Card, Field, Modal, SectionHeader, StatCard } from "../../components/ui.jsx";
import { Ss } from "../../data/seed.js";
import { Q, nu } from "../finance/financeLogic.js";
import { $ } from "./ExercisePlan.jsx";
import { useToast } from "../../lib/contexts.js";
const Vd = (e) => new Date(new Date($).getTime() - e * 864e5).toISOString().slice(0, 10);
const Hd = (e) =>
  new Date(e).toLocaleDateString(`en-GB`, {
    weekday: `short`,
    day: `numeric`,
    month: `short`,
  });
const Ud = (e, t) => {
  let n = e.filter((e) => {
    let n = nu(e.date);
    return n >= 0 && n < t;
  });
  return n.length ? n.reduce((e, t) => e + t.hours, 0) / n.length : null;
};
export function SleepLog({ sleepLog, setSleepLog }) {
  let n = useToast(),
    [r, i] = useState(null),
    [a, o] = useState(7),
    [s, c] = useState(`23:30`),
    [l, u] = useState(``),
    d = !Ss.includes(a),
    f = useMemo(
      () =>
        Array.from(
          {
            length: 7,
          },
          (t, n) => {
            let r = Vd(6 - n);
            return {
              date: r,
              entry: sleepLog.find((e) => e.date === r) || null,
            };
          },
        ),
      [sleepLog],
    ),
    p = f[f.length - 1],
    m = Ud(sleepLog, 7),
    h = (() => {
      let t = sleepLog.filter((e) => {
        let t = nu(e.date);
        return t >= 7 && t < 14;
      });
      return t.length ? t.reduce((e, t) => e + t.hours, 0) / t.length : null;
    })(),
    g = m != null && h != null ? m - h : null,
    v = m == null ? null : (7 - m) * 7,
    y = (t) => {
      let n = sleepLog.find((e) => e.date === t),
        r = n?.hours ?? 7;
      o(r);
      u(Ss.includes(r) ? `` : String(r));
      c(n?.bedtime ?? `23:30`);
      i(t);
    },
    b = () => {
      setSleepLog((e) =>
        [
          ...e.filter((e) => e.date !== r),
          {
            date: r,
            hours: a,
            bedtime: s,
          },
        ].sort((e, t) => e.date.localeCompare(t.date)),
      );
      i(null);
      n(`${a} hours logged`, {
        tone: a >= 7 ? `success` : `warning`,
      });
    },
    x = () => {
      setSleepLog((e) => e.filter((e) => e.date !== r));
      i(null);
      n(`Night cleared`, {
        tone: `danger`,
      });
    },
    S = p.entry,
    C =
      m == null
        ? `var(--ink-faint)`
        : m >= 7
          ? `var(--mint)`
          : m >= 6
            ? `var(--amber)`
            : `var(--coral)`;
  return (
    <div className="space-y-5 ss-fade-in">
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
          {Hd(p.date)}
        </div>
        <button className="flex items-baseline gap-2 ss-focus rounded-lg" onClick={() => y(p.date)}>
          <span
            className="ss-mono text-4xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {S ? S.hours : `—`}
          </span>
          <span
            className="text-sm"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {S ? `hours${S.bedtime ? `, bed at ${S.bedtime}` : ``}` : `tap to log`}
          </span>
        </button>
        <p
          className="text-sm leading-relaxed mt-2"
          style={{
            color: `var(--ink)`,
          }}
        >
          {m == null
            ? `Log a few nights and this starts telling you something.`
            : `You're averaging ${m.toFixed(1)} hours over the last week${g == null ? `` : `, ${Math.abs(g) < 0.2 ? `about the same as` : g > 0 ? `${g.toFixed(1)} more than` : `${Math.abs(g).toFixed(1)} less than`} the week before`}.`}
        </p>
      </Card>
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="7-night average"
          value={m == null ? 0 : Number(m.toFixed(1))}
          format={(e) => (m == null ? `—` : `${e}h`)}
          sub="Target 7h"
          icon={MoonIcon}
          color={C}
        />
        <StatCard
          label="Sleep debt"
          value={v == null ? 0 : Math.max(0, Number(v.toFixed(1)))}
          format={(e) => (v == null ? `—` : `${e}h`)}
          sub={v != null && v <= 0 ? `You're on top of it` : `Behind target this week`}
          icon={ClockIcon}
          color={v != null && v <= 0 ? `var(--mint)` : `var(--amber)`}
        />
      </div>
      <Card>
        <SectionHeader eyebrow="Tap any night to log or change it" title="Last 7 nights" />
        <div className="space-y-1">
          {f.map(({ date, entry }) => {
            let n = entry && entry.hours >= 7;
            return (
              <button
                key={date}
                onClick={() => y(date)}
                className="flex items-center gap-3 w-full py-2.5 border-b ss-focus rounded-lg text-left"
                style={{
                  borderColor: `var(--border)`,
                }}
              >
                <span
                  className="text-sm flex-shrink-0 ss-mono"
                  style={{
                    color: `var(--ink)`,
                    width: 92,
                    fontSize: 12,
                  }}
                >
                  {Hd(date)}
                </span>
                <div
                  className="flex-1 h-2.5 rounded-full overflow-hidden"
                  style={{
                    background: `var(--ring-track)`,
                  }}
                >
                  {entry && (
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(100, (entry.hours / 10) * 100)}%`,
                        background: n
                          ? `var(--mint)`
                          : entry.hours >= 6
                            ? `var(--amber)`
                            : `var(--coral)`,
                        transition: `width .4s ease`,
                      }}
                    />
                  )}
                </div>
                <span
                  className="ss-mono text-xs flex-shrink-0 text-right"
                  style={{
                    color: entry ? `var(--ink)` : `var(--ink-faint)`,
                    width: 42,
                  }}
                >
                  {entry ? `${entry.hours}h` : `—`}
                </span>
              </button>
            );
          })}
        </div>
      </Card>
      <Modal
        open={!!r}
        onClose={() => i(null)}
        title={
          r
            ? new Date(r).toLocaleDateString(`en-GB`, {
                weekday: `long`,
                day: `numeric`,
                month: `long`,
              })
            : ``
        }
      >
        <Field label="Hours slept">
          <div className="flex flex-wrap gap-1.5">
            {Ss.map((e) => (
              <button
                key={e}
                onClick={() => {
                  o(e);
                  u(``);
                }}
                className="px-2.5 py-1.5 rounded-lg text-sm font-semibold ss-focus"
                style={{
                  background: a === e && !d ? `var(--cobalt)` : `var(--surface-alt)`,
                  color: a === e && !d ? `var(--on-accent)` : `var(--ink-soft)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e}
              </button>
            ))}
            <input
              className="ss-input ss-mono"
              style={{
                width: 92,
                padding: `6px 10px`,
                fontSize: 13,
                borderColor: d ? `var(--cobalt)` : `var(--border)`,
              }}
              inputMode="decimal"
              placeholder="Other"
              value={l}
              onChange={(e) => {
                let t = e.target.value.replace(/[^\d.]/g, ``);
                u(t);
                let n = parseFloat(t);
                if (Number.isFinite(n)) {
                  o(Math.max(0, Math.min(24, n)));
                }
              }}
            />
          </div>
          <span
            className="block text-[11px] mt-1.5"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {d
              ? `Logging ${a} hours.`
              : `Tap a number, or type any amount — 3 hours and 11.5 both count.`}
          </span>
        </Field>
        <Field label="Bedtime (optional)">
          <input className="ss-input" type="time" value={s} onChange={(e) => c(e.target.value)} />
        </Field>
        <button className="ss-btn-primary w-full mt-2 ss-focus" onClick={b}>
          Save night
        </button>
        {r && sleepLog.some((e) => e.date === r) && (
          <button
            className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={x}
          >
            Clear this night
          </button>
        )}
      </Modal>
    </div>
  );
}
