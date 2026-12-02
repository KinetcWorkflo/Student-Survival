export function CircularProgress({
  pct,
  size = 44,
  stroke = 5,
  color = `var(--cobalt)`,
  children,
}) {
  let a = (size - stroke) / 2,
    o = 2 * Math.PI * a;
  return (
    <div
      className="relative flex-shrink-0"
      style={{
        width: size,
        height: size,
      }}
    >
      <svg
        width={size}
        height={size}
        style={{
          transform: `rotate(-90deg)`,
        }}
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={a}
          fill="none"
          stroke="var(--ring-track)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={a}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={o}
          strokeDashoffset={o - (o * Math.min(100, pct)) / 100}
          style={{
            transition: `stroke-dashoffset .5s ease`,
          }}
        />
      </svg>
      <div
        className="absolute inset-0 flex items-center justify-center ss-mono font-semibold"
        style={{
          fontSize: size / 4,
          color: `var(--ink)`,
        }}
      >
        {children ?? `${pct}%`}
      </div>
    </div>
  );
}
