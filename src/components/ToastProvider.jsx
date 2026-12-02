import { useState } from "react";
import { Undo2Icon } from "lucide-react";
import { TOAST_TONES, ToastContext } from "../lib/contexts.js";
export function ToastProvider({ children }) {
  let [t, n] = useState([]),
    r = (e, t = {}) => {
      let r = Date.now() + Math.random();
      n((n) => [
        ...n,
        {
          id: r,
          message: e,
          tone: t.tone || `default`,
          action: t.action,
          leaving: false,
        },
      ]);
      setTimeout(() => i(r), t.duration || 4200);
    },
    i = (e) => {
      n((t) =>
        t.map((t) =>
          t.id === e
            ? {
                ...t,
                leaving: true,
              }
            : t,
        ),
      );
      setTimeout(() => n((t) => t.filter((t) => t.id !== e)), 220);
    };
  return (
    <ToastContext.Provider value={r}>
      {children}
      <div className="fixed top-4 right-4 left-4 sm:left-auto z-[70] flex flex-col gap-2 items-stretch sm:items-end pointer-events-none">
        {t.map((e) => {
          let t = TOAST_TONES[e.tone],
            NComponent = t.icon;
          return (
            <div
              key={e.id}
              className={`ss-card pointer-events-auto flex items-center gap-3 px-4 py-3 sm:max-w-sm ${e.leaving ? `ss-toast-out` : `ss-toast-in`}`}
            >
              <div
                className="rounded-full p-1.5 flex-shrink-0"
                style={{
                  background: t.bg,
                }}
              >
                <NComponent
                  size={14}
                  style={{
                    color: t.color,
                  }}
                />
              </div>
              <span
                className="text-sm font-medium flex-1"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e.message}
              </span>
              {e.action && (
                <button
                  className="text-xs font-bold flex items-center gap-1 flex-shrink-0 ss-focus"
                  style={{
                    color: `var(--cobalt)`,
                  }}
                  onClick={() => {
                    e.action.onClick();
                    i(e.id);
                  }}
                >
                  <Undo2Icon size={13} />
                  {` `}
                  {e.action.label}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
