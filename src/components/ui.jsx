import { useId } from "react";
import { createPortal } from "react-dom";
import { jsxs } from "react/jsx-runtime";
import { ChevronRightIcon, XIcon } from "lucide-react";
import { useTheme } from "../lib/contexts.js";
import { formatLongDate } from "../lib/dates.js";
import { mn } from "../lib/grades.js";
export function Card({ children, className = ``, style = {}, hover = false, onClick }) {
  return (
    <div
      className={`ss-card p-5 ${hover ? `ss-card-hover` : ``} ${className}`}
      style={{
        ...style,
        cursor: onClick ? `pointer` : void 0,
      }}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
export function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-4 flex-wrap gap-3">
      <div>
        {eyebrow && (
          <div
            className="text-xs font-semibold tracking-wide uppercase mb-1"
            style={{
              color: `var(--cobalt)`,
            }}
          >
            {eyebrow}
          </div>
        )}
        <h2
          className="ss-display text-xl font-semibold"
          style={{
            color: `var(--ink)`,
          }}
        >
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}
export function StatCard({
  label: e,
  value,
  format = (e) => e,
  sub,
  icon: IComponent,
  tone = `default`,
  color,
  onClick: s,
}) {
  let c =
      color ||
      (tone === `positive`
        ? `var(--mint)`
        : tone === `negative`
          ? `var(--coral)`
          : `var(--cobalt)`),
    l = mn(typeof value == `number` ? value : 0);
  return (
    <Card hover={true} className="flex flex-col gap-2 min-w-0" onClick={s}>
      <div className="flex items-center justify-between">
        <span
          className="text-xs font-semibold uppercase tracking-wide"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {e}
        </span>
        {IComponent && (
          <IComponent
            size={16}
            style={{
              color: c,
            }}
          />
        )}
      </div>
      <div
        className="ss-mono text-2xl font-semibold truncate"
        style={{
          color: `var(--ink)`,
        }}
      >
        {typeof value == `number` ? format(l) : value}
      </div>
      {sub && (
        <div
          className="text-xs"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {sub}
        </div>
      )}
    </Card>
  );
}
export function Badge({ children: e, color: t, bg, className: r = `` }) {
  return (
    <span
      className={`ss-badge ${r}`}
      style={{
        color: t,
        background: bg,
      }}
    >
      {e}
    </span>
  );
}
export function Modal({ open, onClose, title: n, children: r }) {
  let i = useTheme();
  return open
    ? createPortal(
        <div
          className={`ss-root theme-${i} fixed inset-0 z-50 flex items-center justify-center p-4`}
          style={{
            background: `rgba(10,14,26,0.5)`,
          }}
          onClick={onClose}
        >
          <div
            className="ss-card ss-fade-in w-full sm:max-w-md p-6 max-h-[85vh] overflow-y-auto ss-scroll"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3
                className="ss-display text-lg font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {n}
              </h3>
              <button
                onClick={onClose}
                className="ss-focus ss-icon-btn rounded-full p-1"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                <XIcon size={20} />
              </button>
            </div>
            {r}
          </div>
        </div>,
        document.body,
      )
    : null;
}
export function Field({ label: e, children: t }) {
  return (
    <label className="block mb-3">
      <span
        className="block text-xs font-semibold mb-1.5"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        {e}
      </span>
      {t}
    </label>
  );
}
export function DateTimeField({ label: e, date, time, onDate, onTime }) {
  return (
    <div className="mb-4">
      <span
        className="block text-xs font-semibold mb-1.5"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        {e}
      </span>
      <div className="flex flex-wrap gap-2">
        <input
          className="ss-input"
          style={{
            flex: `1 1 150px`,
            minWidth: 0,
          }}
          type="date"
          value={date || ``}
          onChange={(e) => onDate(e.target.value)}
          aria-label={e}
        />
        <input
          className="ss-input"
          style={{
            flex: `0 1 118px`,
            minWidth: 0,
          }}
          type="time"
          value={time || ``}
          onChange={(e) => onTime(e.target.value)}
          aria-label={`${e} — time, optional`}
        />
      </div>
      <span
        className="block text-[11px] leading-snug mt-2"
        style={{
          color: `var(--ink-faint)`,
        }}
      >
        {time
          ? `Set for ${time}. Clear the time if it doesn't matter.`
          : `Time is optional — leave it blank if it doesn't matter.`}
      </span>
    </div>
  );
}
export const qc = (e, t) => `${formatLongDate(new Date(e))}${t ? `, ${t}` : ``}`;
export function SettingsGroup({
  icon: EComponent,
  title: t,
  note,
  children: r,
  index = 0,
  anchorRef,
}) {
  return (
    <section
      ref={anchorRef}
      className="ss-fade-in"
      style={{
        animationDelay: `${Math.min(index, 8) * 45}ms`,
        scrollMarginTop: 80,
      }}
    >
      <div className="flex items-center gap-2 mb-2.5 px-1">
        <EComponent
          size={15}
          style={{
            color: `var(--cobalt)`,
          }}
          aria-hidden="true"
        />
        <h2
          className="ss-display text-sm font-semibold tracking-wide uppercase"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {t}
        </h2>
      </div>
      <Card className="ss-set-group">{r}</Card>
      {note && (
        <p
          className="text-xs leading-relaxed mt-2 px-1"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {note}
        </p>
      )}
    </section>
  );
}
export function SettingsRow({
  icon: EView,
  label: t,
  desc,
  value: r,
  onClick: i,
  danger = false,
  chevron = true,
}) {
  return jsxs(i ? `button` : `div`, {
    className: `ss-set-row ss-focus`,
    onClick: i,
    type: i ? `button` : void 0,
    children: [
      EView && (
        <span className="ss-set-icon">
          <EView
            size={15}
            style={{
              color: danger ? `var(--coral)` : `var(--ink-soft)`,
            }}
            aria-hidden="true"
          />
        </span>
      ),
      <span className="flex-1 min-w-0">
        <span
          className="block text-sm font-medium"
          style={{
            color: danger ? `var(--coral)` : `var(--ink)`,
          }}
        >
          {t}
        </span>
        {desc && (
          <span
            className="block text-xs mt-0.5 leading-snug"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {desc}
          </span>
        )}
      </span>,
      r != null && (
        <span
          className="text-xs text-right leading-snug"
          style={{
            color: `var(--ink-soft)`,
            maxWidth: `50%`,
            wordBreak: `break-word`,
          }}
        >
          {r}
        </span>
      ),
      i && chevron && (
        <ChevronRightIcon
          size={16}
          className="flex-shrink-0"
          style={{
            color: `var(--ink-faint)`,
          }}
          aria-hidden="true"
        />
      ),
    ],
  });
}
export function SettingsToggle({ icon: E2, label: t, desc: n, checked, onChange }) {
  let a = useId();
  return (
    <div className="ss-set-row">
      {E2 && (
        <span className="ss-set-icon">
          <E2
            size={15}
            style={{
              color: `var(--ink-soft)`,
            }}
            aria-hidden="true"
          />
        </span>
      )}
      <span className="flex-1 min-w-0 pr-2">
        <span
          id={a}
          className="block text-sm font-medium"
          style={{
            color: `var(--ink)`,
          }}
        >
          {t}
        </span>
        {n && (
          <span
            className="block text-xs mt-0.5 leading-snug"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {n}
          </span>
        )}
      </span>
      <button
        role="switch"
        aria-checked={checked}
        aria-labelledby={a}
        onClick={() => onChange(!checked)}
        className="ss-switch ss-focus"
        style={{
          background: checked ? `var(--cobalt)` : `var(--border)`,
        }}
      >
        <span
          className="ss-switch-knob"
          style={{
            left: checked ? 21 : 3,
          }}
        />
      </button>
    </div>
  );
}
export function SettingsSelect({ icon: E3, label: t, desc: n, options, value: i, onChange: a }) {
  let o = useId();
  return (
    <div
      className="ss-set-row"
      style={{
        alignItems: `flex-start`,
      }}
    >
      {E3 && (
        <span
          className="ss-set-icon"
          style={{
            marginTop: 2,
          }}
        >
          <E3
            size={15}
            style={{
              color: `var(--ink-soft)`,
            }}
            aria-hidden="true"
          />
        </span>
      )}
      <span className="flex-1 min-w-0">
        <span
          id={o}
          className="block text-sm font-medium mb-0.5"
          style={{
            color: `var(--ink)`,
          }}
        >
          {t}
        </span>
        {n && (
          <span
            className="block text-xs mb-2 leading-snug"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {n}
          </span>
        )}
        <span className="ss-seg" role="radiogroup" aria-labelledby={o}>
          {options.map((e) => (
            <button
              key={e}
              type="button"
              role="radio"
              aria-checked={i === e}
              onClick={() => a(e)}
              className="ss-seg-btn ss-focus"
            >
              {e}
            </button>
          ))}
        </span>
      </span>
    </div>
  );
}
export function PillTabs({ options: e, active, onChange: n }) {
  return (
    <div className="flex gap-2 overflow-x-auto ss-scroll pb-1">
      {e.map((e) => (
        <button
          key={e}
          onClick={() => n(e)}
          className="px-4 py-2 rounded-full text-sm font-semibold flex-shrink-0 ss-focus"
          style={{
            background: active === e ? `var(--cobalt)` : `var(--surface-alt)`,
            color: active === e ? `var(--on-accent)` : `var(--ink-soft)`,
            border: `1px solid var(--border)`,
            transition: `background .15s ease`,
          }}
        >
          {e}
        </button>
      ))}
    </div>
  );
}
