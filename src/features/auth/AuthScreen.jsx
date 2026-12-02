import { useState } from "react";
import { GraduationCapIcon } from "lucide-react";
import { Card, Field } from "../../components/ui.jsx";
import { chooseExampleData, guessTermStart, saveOwnSetup } from "../../lib/dataMode.js";

const YEARS = [`1st Year`, `2nd Year`, `3rd Year`, `Placement Year`, `Final Year`, `Postgraduate`];
const HOMES = [`Halls`, `Shared House`, `Living at Home`];

function Shell({ children, footnote }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-10"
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
        <Card>{children}</Card>
        {footnote && (
          <p
            className="text-xs text-center mt-5"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {footnote}
          </p>
        )}
      </div>
    </div>
  );
}

function Heading({ title, sub }) {
  return (
    <>
      <h2
        className="ss-display text-lg font-semibold mb-1"
        style={{
          color: `var(--ink)`,
        }}
      >
        {title}
      </h2>
      <p
        className="text-sm mb-5"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        {sub}
      </p>
    </>
  );
}

const linkStyle = { color: `var(--cobalt)` };

/**
 * First launch on this device: the student sets up their own space (starts empty),
 * or looks around with the example student's data. The page reloads afterwards so
 * the whole app starts in the chosen mode.
 */
export function SetupScreen() {
  const [form, setForm] = useState({
    name: ``,
    university: ``,
    course: ``,
    year: `1st Year`,
    accommodation: `Halls`,
    monthlyBudget: ``,
    termStart: guessTermStart(),
  });
  const [error, setError] = useState(``);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim().replace(/\s+/g, ` `);
    const budget = Number(form.monthlyBudget);
    if (!name) return setError(`Enter your name so the app knows what to call you.`);
    if (!(budget > 0))
      return setError(`Enter roughly what you have to spend each month, in pounds.`);
    saveOwnSetup({
      name,
      email: ``,
      university: form.university.trim(),
      course: form.course.trim(),
      year: form.year,
      accommodation: form.accommodation,
      monthlyBudget: Math.round(budget),
      termStart: form.termStart,
    });
    window.location.reload();
  };

  return (
    <Shell footnote="Everything you enter stays on this device. Nothing is sent anywhere.">
      <Heading title="Set up your space" sub="A few details so your budget and plans fit you." />
      <form onSubmit={submit} noValidate>
        <Field label="Your name">
          <input
            id="setup-name"
            className="ss-input"
            autoComplete="given-name"
            placeholder="e.g. Sam Taylor"
            value={form.name}
            onChange={set(`name`)}
          />
        </Field>
        <Field label="University">
          <input
            id="setup-university"
            className="ss-input"
            placeholder="e.g. Aston University"
            value={form.university}
            onChange={set(`university`)}
          />
        </Field>
        <Field label="Course">
          <input
            id="setup-course"
            className="ss-input"
            placeholder="e.g. BSc Psychology"
            value={form.course}
            onChange={set(`course`)}
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Year">
            <select id="setup-year" className="ss-input" value={form.year} onChange={set(`year`)}>
              {YEARS.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </Field>
          <Field label="Living in">
            <select
              id="setup-home"
              className="ss-input"
              value={form.accommodation}
              onChange={set(`accommodation`)}
            >
              {HOMES.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Monthly budget (£)">
            <input
              id="setup-budget"
              className="ss-input"
              type="number"
              inputMode="decimal"
              min="0"
              placeholder="e.g. 600"
              value={form.monthlyBudget}
              onChange={set(`monthlyBudget`)}
            />
          </Field>
          <Field label="Term started">
            <input
              id="setup-term"
              className="ss-input"
              type="date"
              value={form.termStart}
              onChange={set(`termStart`)}
            />
          </Field>
        </div>
        {error && (
          <p
            role="alert"
            className="text-xs mb-3"
            style={{
              color: `var(--coral)`,
            }}
          >
            {error}
          </p>
        )}
        <button type="submit" className="ss-btn-primary w-full mt-1 ss-focus">
          Start
        </button>
      </form>
      <p
        className="text-xs text-center mt-4"
        style={{
          color: `var(--ink-faint)`,
        }}
      >
        Just looking?{` `}
        <button
          type="button"
          className="font-semibold ss-focus"
          style={linkStyle}
          onClick={() => {
            chooseExampleData();
            window.location.reload();
          }}
        >
          Explore with example data
        </button>
      </p>
    </Shell>
  );
}

/** Shown after "Sign out": the data stays on this device, so there's nothing to type. */
export function AuthScreen({ profile, onContinue, onStartOver }) {
  const [confirming, setConfirming] = useState(false);
  const first = (profile?.name || ``).split(` `)[0];
  return (
    <Shell footnote="Your data is saved on this device only.">
      <Heading
        title={first ? `Welcome back, ${first}` : `Welcome back`}
        sub="Pick up where you left off."
      />
      <button className="ss-btn-primary w-full ss-focus" onClick={onContinue}>
        Continue
      </button>
      {confirming ? (
        <div className="mt-4">
          <p
            className="text-xs mb-3"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            This deletes everything saved on this device and starts set-up again. It can't be
            undone.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button className="ss-btn-ghost ss-focus" onClick={() => setConfirming(false)}>
              Keep my data
            </button>
            <button
              className="ss-btn-ghost ss-focus"
              style={{
                color: `var(--coral)`,
              }}
              onClick={onStartOver}
            >
              Delete and restart
            </button>
          </div>
        </div>
      ) : (
        <p
          className="text-xs text-center mt-4"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Not you?{` `}
          <button
            className="font-semibold ss-focus"
            style={linkStyle}
            onClick={() => setConfirming(true)}
          >
            Start again
          </button>
        </p>
      )}
    </Shell>
  );
}
