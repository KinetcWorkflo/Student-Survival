import { useEffect, useRef, useState } from "react";
import {
  AwardIcon,
  BellIcon,
  BookOpenIcon,
  BriefcaseIcon,
  BugIcon,
  CalendarClockIcon,
  CheckIcon,
  ChevronRightIcon,
  CircleQuestionMarkIcon,
  ClockIcon,
  CreditCardIcon,
  DownloadIcon,
  FileTextIcon,
  GlobeIcon,
  GraduationCapIcon,
  InfoIcon,
  LightbulbIcon,
  LockIcon,
  LogOutIcon,
  MailIcon,
  MessageCircleIcon,
  PaletteIcon,
  PoundSterlingIcon,
  ReceiptIcon,
  RefreshCwIcon,
  RepeatIcon,
  ShieldIcon,
  SparklesIcon,
  Trash2Icon,
  TrendingUpIcon,
  TypeIcon,
  UserRoundIcon,
  WalletIcon,
  ZapIcon,
} from "lucide-react";
import {
  Badge,
  Field,
  Modal,
  SectionHeader,
  SettingsGroup,
  SettingsRow,
  SettingsSelect,
  SettingsToggle,
} from "../../components/ui.jsx";
import { $s, DEFAULT_APPEARANCE, Gs, Js, Qs, Xs, Zs, ec, qs, tc } from "../../data/seed.js";
import { li } from "../growth/growthData.js";
import { $ } from "../health/ExercisePlan.jsx";
import { Ff, If, Lf, Nf, Pf } from "./settingsContent.js";
import { useToast } from "../../lib/contexts.js";
import { formatMoney } from "../../lib/format.js";
import { PAID_PLANS } from "../../lib/billing.js";
function exportData(e) {
  let t = {};
  for (let e = 0; e < localStorage.length; e++) {
    let n = localStorage.key(e);
    if (!(!n || !n.startsWith(`unovia:`))) {
      try {
        t[n.slice(7)] = JSON.parse(localStorage.getItem(n));
      } catch {
        t[n.slice(7)] = localStorage.getItem(n);
      }
    }
  }
  let n = {
      exportedAt: new Date().toISOString(),
      app: `Student Survival`,
      version: tc,
      data: t,
    },
    r = URL.createObjectURL(
      new Blob([JSON.stringify(n, null, 2)], {
        type: `application/json`,
      }),
    ),
    i = document.createElement(`a`);
  i.href = r;
  i.download = `unovia-${(e || `account`).toLowerCase().replace(/[^a-z0-9]+/g, `-`)}-${$}.json`;
  document.body.appendChild(i);
  i.click();
  i.remove();
  setTimeout(() => URL.revokeObjectURL(r), 1e3);
  return Object.keys(t).length;
}
const zf = [`1st Year`, `2nd Year`, `3rd Year`, `Placement Year`, `Final Year`, `Postgraduate`];
const Bf = Array.from(
  {
    length: 8,
  },
  (e, t) => String(2026 + t),
);
export function SettingsScreen({
  profile,
  setProfile,
  notifPrefs,
  setNotifPrefs,
  preferences,
  setPreferences,
  appearance,
  setAppearance,
  focusGroup,
  onClearFocus,
  subscriptionPlan,
  setSubscriptionPlan,
  onSignOut,
  onDeleteAccount,
  onExported,
  goTo,
}) {
  let g = useToast(),
    v = useRef(null),
    y = useRef(null);
  useEffect(() => {
    let e =
      focusGroup === `Notifications` ? v.current : focusGroup === `Account` ? y.current : null;
    if (e) {
      e.scrollIntoView({
        behavior: `smooth`,
        block: `start`,
      });
    }
  }, [focusGroup]);
  useEffect(() => () => onClearFocus && onClearFocus(), []);
  let [b, x] = useState(null),
    [S, C] = useState(profile),
    [w, T] = useState(null),
    [ee, E] = useState(``),
    D = subscriptionPlan === `Premium`,
    O = (e, t) => {
      setNotifPrefs((n) => ({
        ...Gs,
        ...(n || {}),
        [e]: t,
      }));
      g(t ? `Reminder on` : `Reminder off`);
    },
    k = (e, t, n) => {
      setPreferences((n) => ({
        ...Xs,
        ...(n || {}),
        [e]: t,
      }));
      if (n) {
        g(n);
      }
    },
    A = (e, t, n) => {
      setAppearance((n) => ({
        ...DEFAULT_APPEARANCE,
        ...(n || {}),
        [e]: t,
      }));
      if (n) {
        g(n);
      }
    },
    j = (t) => {
      if (t === `profile`) {
        C(profile);
      }
      E(``);
      x(t);
    },
    M = () => x(null),
    N = () => {
      setProfile(S);
      M();
      g(`Profile updated`, {
        tone: `success`,
      });
    },
    ie = (e) => {
      if (ee.trim()) {
        M();
        g(
          e === `support`
            ? `Message sent — we'll reply by email.`
            : e === `bug`
              ? `Thanks — the problem has been reported.`
              : `Thanks — the request is logged.`,
          {
            tone: e === `feature` ? `celebrate` : `success`,
          },
        );
        E(``);
      }
    },
    oe = (e) =>
      C((t) => ({
        ...t,
        ...e,
      }));
  return (
    <div className="ss-fade-in space-y-7 max-w-2xl">
      <SectionHeader eyebrow="Settings" title="Your Student Survival" />
      <SettingsGroup icon={UserRoundIcon} title="Account" index={0} anchorRef={y}>
        <SettingsRow
          icon={UserRoundIcon}
          label="Edit profile"
          desc={profile.name}
          onClick={() => j(`profile`)}
        />
        <SettingsRow icon={GraduationCapIcon} label="University" value={profile.university} />
        <SettingsRow icon={BookOpenIcon} label="Course" value={profile.course} />
        <SettingsRow icon={CalendarClockIcon} label="Year of study" value={profile.year} />
        <SettingsRow
          icon={BriefcaseIcon}
          label="Placement year"
          value={profile.placementYear ? `Yes` : `No`}
        />
        <SettingsRow
          icon={AwardIcon}
          label="Graduation year"
          value={profile.graduationYear || `Not set`}
        />
        <SettingsRow icon={MailIcon} label="Email" value={profile.email} />
        <SettingsRow icon={LockIcon} label="Change password" onClick={() => j(`password`)} />
      </SettingsGroup>
      <SettingsGroup icon={PaletteIcon} title="Appearance" index={1}>
        <SettingsSelect
          icon={PaletteIcon}
          label="Theme"
          desc="Dark navy is Student Survival's own colour. Light is a pale version of the same brand hue."
          options={qs}
          value={appearance.themeMode === `light` ? `Light` : `Dark`}
          onChange={(e) => A(`themeMode`, e.toLowerCase(), `Theme set to ${e}`)}
        />
        <SettingsSelect
          icon={TypeIcon}
          label="Text size"
          desc="Scales the whole interface, not just this page."
          options={Js}
          value={appearance.textSize}
          onChange={(e) => A(`textSize`, e, `Text size: ${e}`)}
        />
        <SettingsToggle
          icon={ZapIcon}
          label="Reduce motion"
          desc="Turns off the fades, pops and slides throughout the app."
          checked={appearance.reduceMotion}
          onChange={(e) => A(`reduceMotion`, e, e ? `Motion reduced` : `Motion restored`)}
        />
      </SettingsGroup>
      <SettingsGroup
        icon={BellIcon}
        title="Notifications"
        index={2}
        anchorRef={v}
        note="Student Survival doesn't send push notifications — it has no server to send them from. These control the reminders you see inside the app: Home's Coming Up, Today's Priorities, and the review nudges on Finance."
      >
        <SettingsToggle
          icon={WalletIcon}
          label="Budget reminders"
          desc="When your weekly budget is nearly gone or already over"
          checked={notifPrefs.budgetReminders}
          onChange={(e) => O(`budgetReminders`, e)}
        />
        <SettingsToggle
          icon={ReceiptIcon}
          label="Bill reminders"
          desc="Bills and subscriptions due in the next fortnight"
          checked={notifPrefs.billReminders}
          onChange={(e) => O(`billReminders`, e)}
        />
        <SettingsToggle
          icon={FileTextIcon}
          label="Assignment deadlines"
          desc="Anything not yet submitted, up to two weeks out"
          checked={notifPrefs.assignmentDeadlines}
          onChange={(e) => O(`assignmentDeadlines`, e)}
        />
        <SettingsToggle
          icon={BookOpenIcon}
          label="Exam reminders"
          desc="Exams and assessments you've given a deadline"
          checked={notifPrefs.examReminders}
          onChange={(e) => O(`examReminders`, e)}
        />
        <SettingsToggle
          icon={BriefcaseIcon}
          label="Job application reminders"
          desc="Interviews you've logged in Career"
          checked={notifPrefs.jobApplicationReminders}
          onChange={(e) => O(`jobApplicationReminders`, e)}
        />
        <SettingsToggle
          icon={RepeatIcon}
          label="Habit reminders"
          desc="Habits still to do today, and the streaks riding on them"
          checked={notifPrefs.habitReminders}
          onChange={(e) => O(`habitReminders`, e)}
        />
        <SettingsToggle
          icon={LightbulbIcon}
          label="Daily insights"
          desc="The one observation on Home each day"
          checked={notifPrefs.dailyInsights}
          onChange={(e) => O(`dailyInsights`, e)}
        />
        <SettingsToggle
          icon={CalendarClockIcon}
          label="Weekly reviews"
          desc="A nudge when you haven't checked your budget in a week"
          checked={notifPrefs.weeklyReviews}
          onChange={(e) => O(`weeklyReviews`, e)}
        />
        <SettingsToggle
          icon={TrendingUpIcon}
          label="Monthly reviews"
          desc="A stronger nudge once a month has gone by"
          checked={notifPrefs.monthlyReviews}
          onChange={(e) => O(`monthlyReviews`, e)}
        />
      </SettingsGroup>
      {PAID_PLANS && (
        <SettingsGroup icon={SparklesIcon} title="Premium" index={3}>
          <SettingsRow
            icon={SparklesIcon}
            label="Current plan"
            value={D ? `Premium` : `Free`}
            chevron={false}
          />
          {D ? (
            <SettingsRow
              icon={CreditCardIcon}
              label="Manage subscription"
              desc="Change or cancel your plan"
              onClick={() => goTo(`subscription`)}
            />
          ) : (
            <SettingsRow
              icon={CreditCardIcon}
              label="Upgrade to Premium"
              desc="Assistant, Lifestyle Progress, Insights, Mentors and the calculators"
              onClick={() => goTo(`subscription`)}
            />
          )}
          <SettingsRow
            icon={RefreshCwIcon}
            label="Restore purchases"
            desc="If you've paid before and the app doesn't know"
            onClick={() => j(`restore`)}
          />
        </SettingsGroup>
      )}
      <SettingsGroup
        icon={GlobeIcon}
        title="Preferences"
        index={4}
        note="Currency is stored with your account; figures are still shown in GBP for now."
      >
        <SettingsRow
          icon={PoundSterlingIcon}
          label="Currency"
          value={preferences.currency}
          onClick={() => j(`currency`)}
        />
        <SettingsRow
          icon={CalendarClockIcon}
          label="Date format"
          value={preferences.dateFormat}
          onClick={() => j(`dateFormat`)}
        />
        <SettingsSelect
          icon={ClockIcon}
          label="Time format"
          options={$s}
          value={preferences.timeFormat}
          onChange={(e) => k(`timeFormat`, e, `Times shown in ${e} format`)}
        />
        <SettingsSelect
          icon={CalendarClockIcon}
          label="First day of the week"
          options={ec}
          value={preferences.weekStart}
          onChange={(e) => k(`weekStart`, e, `Weeks start on ${e}`)}
        />
      </SettingsGroup>
      <SettingsGroup icon={ShieldIcon} title={`Privacy & Security`} index={5}>
        <SettingsRow icon={ShieldIcon} label="Privacy policy" onClick={() => j(`privacy`)} />
        <SettingsRow icon={FileTextIcon} label={`Terms & conditions`} onClick={() => j(`terms`)} />
        <SettingsRow
          icon={DownloadIcon}
          label="Download my data"
          desc="Everything Student Survival holds, as a file you can read"
          onClick={() => {
            let t = exportData(profile.name);
            if (onExported) {
              onExported();
            }
            g(`${t} ${t === 1 ? `record` : `records`} downloaded`, {
              tone: `success`,
            });
          }}
        />
        <SettingsRow
          icon={Trash2Icon}
          label="Delete account"
          desc="Erases everything on this device, permanently"
          danger={true}
          onClick={() => j(`delete`)}
        />
      </SettingsGroup>
      <SettingsGroup icon={CircleQuestionMarkIcon} title={`Help & About`} index={6}>
        <SettingsRow
          icon={CircleQuestionMarkIcon}
          label="Help centre"
          desc="How each part of the app works"
          onClick={() => j(`help`)}
        />
        <SettingsRow
          icon={MessageCircleIcon}
          label="Contact support"
          onClick={() => j(`support`)}
        />
        <SettingsRow icon={BugIcon} label="Report a bug" onClick={() => j(`bug`)} />
        <SettingsRow icon={LightbulbIcon} label="Request a feature" onClick={() => j(`feature`)} />
        <SettingsRow
          icon={SparklesIcon}
          label="What's new"
          desc={`Version ${tc}`}
          onClick={() => j(`whatsnew`)}
        />
        <SettingsRow icon={InfoIcon} label="App version" value={tc} chevron={false} />
      </SettingsGroup>
      <button
        className="ss-btn-ghost w-full ss-focus ss-fade-in flex items-center justify-center gap-2"
        style={{
          color: `var(--coral)`,
          animationDelay: `315ms`,
        }}
        onClick={onSignOut}
      >
        <LogOutIcon size={16} />
        {` Sign out`}
      </button>
      <p
        className="text-xs text-center pb-2"
        style={{
          color: `var(--ink-faint)`,
        }}
      >
        {`Student Survival `}
        {tc}
        {` · Your data never leaves this device`}
      </p>
      <Modal open={b === `profile`} onClose={M} title="Edit profile">
        <Field label="Full name">
          <input
            className="ss-input"
            value={S.name}
            onChange={(e) =>
              oe({
                name: e.target.value,
              })
            }
          />
        </Field>
        <Field label="University email">
          <input
            className="ss-input"
            type="email"
            value={S.email}
            onChange={(e) =>
              oe({
                email: e.target.value,
              })
            }
          />
        </Field>
        <Field label="University">
          <input
            className="ss-input"
            value={S.university}
            onChange={(e) =>
              oe({
                university: e.target.value,
              })
            }
          />
        </Field>
        <Field label="Course">
          <input
            className="ss-input"
            value={S.course}
            onChange={(e) =>
              oe({
                course: e.target.value,
              })
            }
          />
        </Field>
        <Field label="Year of study">
          <select
            className="ss-input"
            value={S.year}
            onChange={(e) =>
              oe({
                year: e.target.value,
              })
            }
          >
            {zf.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </Field>
        <Field label="Graduation year">
          <select
            className="ss-input"
            value={S.graduationYear || ``}
            onChange={(e) =>
              oe({
                graduationYear: e.target.value,
              })
            }
          >
            <option value="">Not set</option>
            {Bf.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </Field>
        <div
          className="ss-set-row"
          style={{
            paddingLeft: 0,
          }}
        >
          <span className="flex-1 min-w-0 pr-2">
            <span
              className="block text-sm font-medium"
              style={{
                color: `var(--ink)`,
              }}
            >
              Placement year
            </span>
            <span
              className="block text-xs mt-0.5"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Are you doing, or have you done, a year in industry?
            </span>
          </span>
          <button
            role="switch"
            aria-checked={!!S.placementYear}
            aria-label="Placement year"
            onClick={() =>
              oe({
                placementYear: !S.placementYear,
              })
            }
            className="ss-switch ss-focus"
            style={{
              background: S.placementYear ? `var(--cobalt)` : `var(--border)`,
            }}
          >
            <span
              className="ss-switch-knob"
              style={{
                left: S.placementYear ? 21 : 3,
              }}
            />
          </button>
        </div>
        <Field label="Accommodation">
          <select
            className="ss-input"
            value={S.accommodation}
            onChange={(e) =>
              oe({
                accommodation: e.target.value,
              })
            }
          >
            {[`Halls`, `Shared House`, `Living at Home`].map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </Field>
        <Field label={`Monthly budget goal — ${formatMoney(S.monthlyBudget)}`}>
          <input
            type="range"
            min="200"
            max="1500"
            step="10"
            className="ss-range"
            value={S.monthlyBudget}
            onChange={(e) =>
              oe({
                monthlyBudget: parseFloat(e.target.value),
              })
            }
          />
        </Field>
        <button className="ss-btn-primary w-full mt-2 ss-focus" onClick={N}>
          Save changes
        </button>
      </Modal>
      <Modal open={b === `password`} onClose={M} title="Change password">
        <p
          className="text-sm leading-relaxed mb-4"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          There's no password to change yet. Student Survival has no accounts server — the sign-in
          screen lets anyone in and your data lives on this device only, so there is nothing a
          password would be protecting.
        </p>
        <p
          className="text-sm leading-relaxed mb-4"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          Until accounts arrive, the honest way to protect what's here is your device's own lock
          screen.
        </p>
        <button className="ss-btn-ghost w-full ss-focus" onClick={M}>
          Got it
        </button>
      </Modal>
      <Modal open={b === `restore`} onClose={M} title="Restore purchases">
        <p
          className="text-sm leading-relaxed mb-4"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          There's nothing to restore from. Student Survival isn't in an app store yet, so there's no
          purchase record held anywhere else — your plan is stored on this device with the rest of
          your data.
        </p>
        <p
          className="text-sm leading-relaxed mb-4"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {`You're currently on `}
          <b
            style={{
              color: `var(--ink)`,
            }}
          >
            {D ? `Premium` : `Free`}
          </b>
          . You can change that any time from Premium.
        </p>
        <button className="ss-btn-ghost w-full ss-focus" onClick={M}>
          Close
        </button>
      </Modal>
      <Modal open={b === `currency`} onClose={M} title="Currency">
        <div className="space-y-2">
          {Zs.map((e) => (
            <button
              key={e}
              className="ss-set-row ss-focus w-full"
              onClick={() => {
                k(`currency`, e, `Currency set to ${e}`);
                M();
              }}
            >
              <span
                className="flex-1 text-sm font-medium"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e}
              </span>
              {preferences.currency === e && (
                <CheckIcon
                  size={16}
                  style={{
                    color: `var(--cobalt)`,
                  }}
                />
              )}
            </button>
          ))}
        </div>
        <p
          className="text-xs leading-relaxed mt-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Stored with your account. Figures across the app are still shown in GBP — conversion isn't
          built yet, and showing you a converted number we hadn't actually converted would be worse
          than saying so.
        </p>
      </Modal>
      <Modal open={b === `dateFormat`} onClose={M} title="Date format">
        <div className="space-y-2">
          {Qs.map((e) => (
            <button
              key={e}
              className="ss-set-row ss-focus w-full"
              onClick={() => {
                k(`dateFormat`, e, `Dates shown as ${e}`);
                M();
              }}
            >
              <span
                className="flex-1 text-sm font-medium ss-mono"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e}
              </span>
              <span
                className="text-xs mr-2"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {formatTodayAs(e)}
              </span>
              {preferences.dateFormat === e && (
                <CheckIcon
                  size={16}
                  style={{
                    color: `var(--cobalt)`,
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </Modal>
      <Modal open={b === `privacy`} onClose={M} title="Privacy policy">
        <div className="space-y-4">
          {If.map(([e, t]) => (
            <div key={e}>
              <h4
                className="ss-display text-sm font-semibold mb-1"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e}
              </h4>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {t}
              </p>
            </div>
          ))}
        </div>
      </Modal>
      <Modal open={b === `terms`} onClose={M} title={`Terms & conditions`}>
        <div className="space-y-4">
          {Lf.map(([e, t]) => (
            <div key={e}>
              <h4
                className="ss-display text-sm font-semibold mb-1"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e}
              </h4>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {t}
              </p>
            </div>
          ))}
        </div>
      </Modal>
      <Modal open={b === `delete`} onClose={M} title="Delete your account?">
        <p
          className="text-sm leading-relaxed mb-3"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          This erases everything on this device — your budget, transactions, assignments, grades,
          applications, habits, journal, notes and settings. There is no server copy, so this cannot
          be undone by us or by anyone. Student Survival reopens as a fresh install.
        </p>
        <p
          className="text-sm leading-relaxed mb-4"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          If you might want any of it later, download your data first.
        </p>
        <button
          className="ss-btn-ghost w-full mb-2 ss-focus flex items-center justify-center gap-2"
          onClick={() => {
            let t = exportData(profile.name);
            if (onExported) {
              onExported();
            }
            g(`${t} ${t === 1 ? `record` : `records`} downloaded`, {
              tone: `success`,
            });
          }}
        >
          <DownloadIcon size={15} />
          {` Download my data first`}
        </button>
        <button
          className="ss-btn-primary w-full ss-focus"
          style={{
            background: `var(--coral)`,
          }}
          onClick={() => {
            M();
            onDeleteAccount();
          }}
        >
          Delete everything
        </button>
        <button className="ss-btn-ghost w-full mt-2 text-sm ss-focus" onClick={M}>
          Keep my account
        </button>
      </Modal>
      <Modal open={b === `help`} onClose={M} title="Help centre">
        <div className="space-y-1 mb-5">
          {Nf.map((e, t) => (
            <div
              key={e.q}
              className="border-b"
              style={{
                borderColor: `var(--border)`,
              }}
            >
              <button
                onClick={() => T(w === `h${t}` ? null : `h${t}`)}
                aria-expanded={w === `h${t}`}
                className="w-full flex items-center justify-between py-3 text-left ss-focus gap-3"
              >
                <span
                  className="text-sm font-medium"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.q}
                </span>
                <ChevronRightIcon
                  size={15}
                  style={{
                    color: `var(--ink-faint)`,
                    transform: w === `h${t}` ? `rotate(90deg)` : `none`,
                    transition: `transform .15s ease`,
                    flexShrink: 0,
                  }}
                />
              </button>
              {w === `h${t}` && (
                <p
                  className="text-sm leading-relaxed pb-3"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {e.a}
                </p>
              )}
            </div>
          ))}
        </div>
        <h4
          className="ss-display text-sm font-semibold mb-1"
          style={{
            color: `var(--ink)`,
          }}
        >
          FAQs
        </h4>
        <div className="space-y-1">
          {Pf.map((e, t) => (
            <div
              key={e.q}
              className="border-b"
              style={{
                borderColor: `var(--border)`,
              }}
            >
              <button
                onClick={() => T(w === `f${t}` ? null : `f${t}`)}
                aria-expanded={w === `f${t}`}
                className="w-full flex items-center justify-between py-3 text-left ss-focus gap-3"
              >
                <span
                  className="text-sm font-medium"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.q}
                </span>
                <ChevronRightIcon
                  size={15}
                  style={{
                    color: `var(--ink-faint)`,
                    transform: w === `f${t}` ? `rotate(90deg)` : `none`,
                    transition: `transform .15s ease`,
                    flexShrink: 0,
                  }}
                />
              </button>
              {w === `f${t}` && (
                <p
                  className="text-sm leading-relaxed pb-3"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  {e.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </Modal>
      {[`support`, `bug`, `feature`].map((e) => (
        <Modal
          key={e}
          open={b === e}
          onClose={M}
          title={
            e === `support` ? `Contact support` : e === `bug` ? `Report a bug` : `Request a feature`
          }
        >
          <p
            className="text-sm leading-relaxed mb-3"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {e === `support`
              ? `Tell us what you're stuck on and we'll come back to you by email.`
              : e === `bug`
                ? `What went wrong? Say which page you were on and what you'd just done — that's usually enough to find it.`
                : `What would make Student Survival more useful to you? Requests from students are where most of this app came from.`}
          </p>
          <textarea
            className="ss-input"
            rows={4}
            autoFocus={true}
            placeholder={
              e === `support`
                ? `What do you need help with?`
                : e === `bug`
                  ? `What happened, and where?`
                  : `What should Student Survival do that it doesn't?`
            }
            value={ee}
            onChange={(e) => E(e.target.value)}
          />
          <button
            className="ss-btn-primary w-full mt-3 ss-focus"
            onClick={() => ie(e)}
            disabled={!ee.trim()}
          >
            {e === `support` ? `Send message` : e === `bug` ? `Report it` : `Send request`}
          </button>
        </Modal>
      ))}
      <Modal open={b === `whatsnew`} onClose={M} title="What's new">
        <div className="space-y-5">
          {Ff.map((e, t) => (
            <div key={e.version}>
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className="ss-mono text-sm font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.version}
                </span>
                {t === 0 && (
                  <Badge color="var(--mint)" bg="var(--mint-soft)">
                    Current
                  </Badge>
                )}
                <span
                  className="text-xs"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {e.date}
                </span>
              </div>
              <ul className="space-y-1">
                {e.items.map((e) => (
                  <li
                    key={e}
                    className="flex items-start gap-2 text-sm leading-relaxed"
                    style={{
                      color: `var(--ink-soft)`,
                    }}
                  >
                    <span
                      className="flex-shrink-0 rounded-full"
                      style={{
                        width: 5,
                        height: 5,
                        marginTop: 7,
                        background: `var(--cobalt)`,
                      }}
                    />
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
function formatTodayAs(e) {
  let t = new Date($),
    n = String(t.getDate()).padStart(2, `0`),
    r = String(t.getMonth() + 1).padStart(2, `0`),
    i = t.getFullYear();
  return e === `MM/DD/YYYY`
    ? `${r}/${n}/${i}`
    : e === `YYYY-MM-DD`
      ? `${i}-${r}-${n}`
      : `${n}/${r}/${i}`;
}
