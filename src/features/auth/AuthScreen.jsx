import { useState } from "react";
import { GraduationCapIcon } from "lucide-react";
import { Card, Field } from "../../components/ui.jsx";
export function AuthScreen({ onAuth }) {
  let [t, n] = useState(`signin`),
    [r, i] = useState(``),
    [a, o] = useState(``),
    [s, c] = useState(false);
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: `var(--bg)`,
      }}
    >
      <div className="w-full max-w-sm ss-fade-in">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{
              background: `var(--cobalt)`,
            }}
          >
            <GraduationCapIcon size={20} color="var(--on-accent)" />
          </div>
          <span
            className="ss-display text-xl font-bold"
            style={{
              color: `var(--ink)`,
            }}
          >
            Student Survival
          </span>
        </div>
        <Card>
          <h2
            className="ss-display text-lg font-semibold mb-1"
            style={{
              color: `var(--ink)`,
            }}
          >
            {t === `signin` ? `Welcome back` : `Create your account`}
          </h2>
          <p
            className="text-sm mb-5"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {t === `signin` ? `Sign in to see your Home.` : `Set up your Student Survival kit.`}
          </p>
          <Field label="University email">
            <input
              className="ss-input"
              type="email"
              placeholder="you@aston.ac.uk"
              value={r}
              onChange={(e) => i(e.target.value)}
            />
          </Field>
          <Field label="Password">
            <input
              className="ss-input"
              type="password"
              placeholder="••••••••"
              value={a}
              onChange={(e) => o(e.target.value)}
            />
          </Field>
          <button
            className="ss-btn-primary w-full mt-2 ss-focus"
            onClick={() => {
              c(true);
              setTimeout(() => onAuth(r || `student@aston.ac.uk`), 450);
            }}
            disabled={s}
          >
            {s ? `Signing in…` : t === `signin` ? `Sign in` : `Create account`}
          </button>
          <p
            className="text-xs text-center mt-4"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {t === `signin` ? `New here?` : `Already have an account?`}
            {` `}
            <button
              className="font-semibold ss-focus"
              style={{
                color: `var(--cobalt)`,
              }}
              onClick={() => n(t === `signin` ? `signup` : `signin`)}
            >
              {t === `signin` ? `Create an account` : `Sign in`}
            </button>
          </p>
        </Card>
        <p
          className="text-xs text-center mt-5"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Demo mode — any email/password signs you in. No data leaves your browser.
        </p>
      </div>
    </div>
  );
}
