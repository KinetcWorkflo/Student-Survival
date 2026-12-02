import { useState } from "react";
import { ChevronRightIcon, PlusIcon, Trash2Icon } from "lucide-react";
import {
  Badge,
  Card,
  DateTimeField,
  Field,
  Modal,
  PillTabs,
  SectionHeader,
} from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { $ } from "../health/ExercisePlan.jsx";
import { Hn } from "../priorities/priorityEngine.js";
import { useToast } from "../../lib/contexts.js";
export function CountdownRow({ c: e, onOpen, compact = false }) {
  let r = e.urgency;
  return (
    <button
      onClick={() => onOpen(e)}
      className="w-full flex items-center gap-3 py-2.5 text-left ss-focus rounded-lg"
    >
      <span
        className="rounded-lg flex items-center justify-center flex-shrink-0 ss-mono font-semibold"
        style={{
          width: compact ? 44 : 52,
          height: compact ? 34 : 40,
          background: `var(--${r.color}-soft)`,
          color: `var(--${r.color})`,
          fontSize: compact ? 12 : 13,
        }}
      >
        {e.days < 0 ? `${Math.abs(e.days)}d` : e.days === 0 ? `Today` : `${e.days}d`}
      </span>
      <div className="flex-1 min-w-0">
        <div
          className="text-sm font-medium truncate"
          style={{
            color: `var(--ink)`,
          }}
        >
          {e.label}
        </div>
        <div
          className="text-xs truncate"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {e.sub ? `${e.sub} · ` : ``}
          {e.date}
          {e.time ? ` · ${e.time}` : ``}
        </div>
      </div>
      {e.inbound && (
        <Badge color="var(--mint)" bg="var(--mint-soft)">
          In
        </Badge>
      )}
      {r.weight >= 3 && !e.inbound && (
        <Badge color={`var(--${r.color})`} bg={`var(--${r.color}-soft)`}>
          {r.label}
        </Badge>
      )}
      <ChevronRightIcon
        size={15}
        className="flex-shrink-0"
        style={{
          color: `var(--ink-faint)`,
        }}
      />
    </button>
  );
}
export function CountdownsScreen({ items, custom, setCustom, onOpen: r }) {
  let i = useToast(),
    [a, o] = useState(`All`),
    [s, c] = useState(false),
    [l, u] = useState({
      label: ``,
      date: $,
      kind: `Personal`,
      note: ``,
    }),
    d = [`All`, ...Hn.filter((t) => items.some((e) => e.kind === t))],
    f = a === `All` ? items : items.filter((e) => e.kind === a),
    p = items.filter((e) => e.urgency.weight >= 2);
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader
        eyebrow="Every dated thing in the app, in one place"
        title="Countdowns"
        action={
          <button
            className="ss-btn-primary text-sm flex items-center gap-1.5 ss-focus"
            onClick={() => c(true)}
          >
            <PlusIcon size={15} />
            {` Add`}
          </button>
        }
      />
      {p.length > 0 && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-2"
            style={{
              color: `var(--cobalt)`,
            }}
          >
            Needs you first
          </div>
          <div className="space-y-1">
            {p.slice(0, 3).map((e) => (
              <CountdownRow key={e.id} c={e} onOpen={r} compact={true} />
            ))}
          </div>
        </Card>
      )}
      {d.length > 2 && <PillTabs options={d} active={a} onChange={o} />}
      <Card>
        {f.length ? (
          <div className="space-y-1">
            {f.map((e) => (
              <CountdownRow key={e.id} c={e} onOpen={r} />
            ))}
          </div>
        ) : (
          <p
            className="text-sm"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Nothing dated in the next fortnight.
          </p>
        )}
      </Card>
      {custom.length > 0 && (
        <Card>
          <SectionHeader eyebrow="Yours" title="Custom countdowns" />
          <div className="space-y-1">
            {custom.map((e) => (
              <div
                key={e.id}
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
                  {e.label}
                </span>
                <span
                  className="text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {e.date}
                </span>
                <button
                  className="ss-icon-btn rounded-full p-1 ss-focus"
                  style={{
                    color: `var(--coral)`,
                  }}
                  aria-label={`Delete ${e.label}`}
                  onClick={() => {
                    setCustom((t) => t.filter((t) => t.id !== e.id));
                    i(`Countdown removed`);
                  }}
                >
                  <Trash2Icon size={14} />
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}
      <Modal open={s} onClose={() => c(false)} title="New countdown">
        <Field label="What is it?">
          <input
            className="ss-input"
            autoFocus={true}
            placeholder="e.g. Flight home, Mum's birthday"
            value={l.label}
            onChange={(e) =>
              u((t) => ({
                ...t,
                label: e.target.value,
              }))
            }
          />
        </Field>
        <Field label="Type">
          <select
            className="ss-input"
            value={l.kind}
            onChange={(e) =>
              u((t) => ({
                ...t,
                kind: e.target.value,
              }))
            }
          >
            {Hn.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </Field>
        <DateTimeField
          label="Date"
          date={l.date}
          time={l.time}
          onDate={(e) =>
            u((t) => ({
              ...t,
              date: e,
            }))
          }
          onTime={(e) =>
            u((t) => ({
              ...t,
              time: e,
            }))
          }
        />
        <button
          className="ss-btn-primary w-full ss-focus"
          onClick={() => {
            if (!l.label.trim()) {
              i(`Give it a name first.`, {
                tone: `danger`,
              });
              return;
            }
            setCustom((e) => [
              ...e,
              {
                ...l,
                id: Date.now(),
                label: l.label.trim(),
              },
            ]);
            c(false);
            u({
              label: ``,
              date: $,
              kind: `Personal`,
              note: ``,
            });
            i(`Countdown added`, {
              tone: `success`,
            });
          }}
        >
          Add countdown
        </button>
      </Modal>
    </div>
  );
}
