import { Fragment } from "react";
const NUMBER_PATTERN = /(£\s?-?\d[\d,]*(?:\.\d+)?|-?\d[\d,]*(?:\.\d+)?\s?%|-?\d[\d,]*(?:\.\d+)?)/g;
export function highlightNumbers(e) {
  return (
    e &&
    String(e)
      .split(NUMBER_PATTERN)
      .map((e, t) =>
        t % 2 == 1 ? (
          <span
            key={t}
            className="ss-mono font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {e}
          </span>
        ) : (
          <Fragment key={t}>{e}</Fragment>
        ),
      )
  );
}
