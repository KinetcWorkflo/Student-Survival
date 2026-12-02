import { useState } from "react";
import { InfoIcon } from "lucide-react";

/** Shown on every screen while the app is showing the example student's data. */
export function ExampleDataBanner({ onStartOwn }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <div
      role="status"
      className="mb-4 rounded-xl px-3 py-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs"
      style={{
        background: `var(--surface-alt)`,
        border: `1px solid var(--border)`,
        color: `var(--ink-soft)`,
      }}
    >
      <InfoIcon size={14} color="var(--cobalt)" aria-hidden="true" />
      <span className="flex-1 min-w-0">
        {confirming
          ? `Clear the example data and set up your own? Anything you changed here is removed.`
          : `You're exploring with example data for Alex, a made-up student.`}
      </span>
      {confirming ? (
        <span className="flex gap-2">
          <button
            className="ss-btn-ghost ss-focus !py-1.5 !px-3 !text-xs"
            onClick={() => setConfirming(false)}
          >
            Not yet
          </button>
          <button className="ss-btn-primary ss-focus !py-1.5 !px-3 !text-xs" onClick={onStartOwn}>
            Set up mine
          </button>
        </span>
      ) : (
        <button
          className="font-semibold ss-focus"
          style={{
            color: `var(--cobalt)`,
          }}
          onClick={() => setConfirming(true)}
        >
          Set up my own
        </button>
      )}
    </div>
  );
}
