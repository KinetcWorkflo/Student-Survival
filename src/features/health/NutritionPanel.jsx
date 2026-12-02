import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { Hs, Us, Vs } from "../../data/seed.js";
import { Q, au, nu } from "../finance/financeLogic.js";
import { $ } from "./ExercisePlan.jsx";
import { useToast } from "../../lib/contexts.js";
import { formatMoney } from "../../lib/format.js";
export function pd(e) {
  return e.reduce(
    (e, t) => ({
      calories: e.calories + (t.calories || 0),
      protein: e.protein + (t.protein || 0),
      carbs: e.carbs + (t.carbs || 0),
      fats: e.fats + (t.fats || 0),
    }),
    {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
    },
  );
}
function md({
  today,
  targets,
  goal,
  mealsLoggedToday,
  weekAvgCalories,
  foodSpendThisMonth,
  foodSpendLastMonth,
}) {
  let s = [],
    c = targets.calorieGoal - today.calories,
    l = targets.proteinGoal - today.protein;
  if (today.calories > targets.calorieGoal * 1.25) {
    s.push({
      tone: `warning`,
      text: `You're ${Math.round(today.calories - targets.calorieGoal)} kcal over target today. One heavy day won't undo anything — just worth noticing if it's becoming the pattern.`,
    });
  }
  if (mealsLoggedToday === 0) {
    s.push({
      tone: `warning`,
      text: `Nothing logged today yet. Even a rough entry keeps the numbers useful — you can always correct it later.`,
    });
  } else {
    if (mealsLoggedToday < 3) {
      s.push({
        tone: `warning`,
        text: `Only ${mealsLoggedToday} meal${mealsLoggedToday === 1 ? `` : `s`} logged today. Regular meals help keep energy steady through lectures and study sessions.`,
      });
    }
  }
  if (l > 25) {
    s.push({
      tone: `warning`,
      text: `Protein is ${Math.round(l)}g below your goal. Eggs, chicken, Greek yoghurt or a shake would close most of that gap.`,
    });
  }
  if (goal === `Gain weight` && c > 300) {
    s.push({
      tone: `warning`,
      text: `You're ${Math.round(c)} kcal below target today. A high-calorie snack — peanut butter on toast, nuts, or a shake with milk — is the easiest fix.`,
    });
  }
  if (goal === `Build muscle` && c > 400) {
    s.push({
      tone: `warning`,
      text: `Eating this far under target (${Math.round(c)} kcal) will hold back gym progress and leave you flat in sessions.`,
    });
  }
  if (goal === `Lose weight` && today.calories > targets.calorieGoal) {
    s.push({
      tone: `warning`,
      text: `You're above target today. Nothing to undo — just aim to land under it tomorrow rather than cutting hard to compensate.`,
    });
  }
  if (
    goal === `Save money on food` &&
    foodSpendThisMonth > foodSpendLastMonth &&
    foodSpendLastMonth > 0
  ) {
    s.push({
      tone: `warning`,
      text: `Food spending is up on last month (${formatMoney(foodSpendThisMonth)} vs ${formatMoney(foodSpendLastMonth)}). Batch cooking rice, lentils and frozen veg is where the savings are.`,
    });
  }
  if (today.protein >= targets.proteinGoal) {
    s.push({
      tone: `positive`,
      text: `Protein goal hit — ${Math.round(today.protein)}g logged. That's the hardest target for most students to reach.`,
    });
  }
  if (
    mealsLoggedToday >= 3 &&
    today.calories >= targets.calorieGoal * 0.9 &&
    today.calories <= targets.calorieGoal * 1.1
  ) {
    s.push({
      tone: `positive`,
      text: `Three meals logged and calories close to target — this is exactly the day you want to repeat.`,
    });
  }
  if (
    weekAvgCalories > 0 &&
    Math.abs(weekAvgCalories - targets.calorieGoal) < targets.calorieGoal * 0.1
  ) {
    s.push({
      tone: `positive`,
      text: `Your weekly average (${Math.round(weekAvgCalories)} kcal) is tracking your target closely — consistency beats any single day.`,
    });
  }
  s.push({
    tone: `info`,
    text: `Your "${goal}" goal sets a ${targets.calorieGoal} kcal and ${targets.proteinGoal}g protein target. ${Hs[goal]?.desc || ``}`,
  });
  if (c > 0 && c <= 300) {
    s.push({
      tone: `info`,
      text: `${Math.round(c)} kcal left today — roughly a sandwich, or yoghurt with oats and honey.`,
    });
  }
  return s;
}
export function NutritionPanel({ healthStats, setHealthStats, foodLog, setFoodLog, transactions }) {
  let a = useToast(),
    [o, s] = useState(false),
    [c, l] = useState(`Breakfast`),
    [u, d] = useState(``),
    [f, p] = useState(null),
    [m, h] = useState(false),
    [g, v] = useState(healthStats),
    [y, b] = useState(null),
    x = foodLog.filter((e) => e.date === $),
    S = pd(x),
    C = healthStats.calorieGoal - S.calories,
    w = foodLog.filter((e) => nu(e.date) >= 0 && nu(e.date) < 7),
    T = foodLog.filter((e) => nu(e.date) >= 7 && nu(e.date) < 14),
    ee = pd(w),
    E = pd(T),
    D = Math.round(ee.calories / 7),
    O = Math.round(ee.protein / 7),
    k = Math.round(E.calories / 7),
    te = w.length,
    A = T.length,
    ne = (e, t) =>
      transactions
        .filter(
          (n) => n.type === `expense` && n.category === `Food` && nu(n.date) >= e && nu(n.date) < t,
        )
        .reduce((e, t) => e + Math.abs(t.amount), 0),
    j = md({
      today: S,
      targets: healthStats,
      goal: healthStats.goal,
      mealsLoggedToday: x.length,
      weekAvgCalories: D,
      foodSpendThisMonth: ne(0, 30),
      foodSpendLastMonth: ne(30, 60),
    }),
    re = u.trim()
      ? Us.filter((e) => e.name.toLowerCase().includes(u.trim().toLowerCase())).slice(0, 8)
      : Us.slice(0, 6),
    M = (e) => {
      setFoodLog((t) => [
        ...t,
        {
          id: Date.now(),
          date: $,
          meal: c,
          name: e.name,
          calories: e.calories,
          protein: e.protein,
          carbs: e.carbs,
          fats: e.fats,
        },
      ]);
      a(`${e.name} added to ${c}`, {
        tone: `default`,
      });
    },
    N = () => {
      if (!f.name.trim()) {
        a(`Give the food a name first.`, {
          tone: `danger`,
        });
        return;
      }
      M({
        ...f,
        name: f.name.trim(),
      });
      p(null);
      s(false);
    },
    ie = () => {
      if (!y.name.trim()) {
        a(`Give the food a name first.`, {
          tone: `danger`,
        });
        return;
      }
      setFoodLog((e) =>
        e.map((e) =>
          e.id === y.id
            ? {
                ...e,
                ...y,
                name: y.name.trim(),
              }
            : e,
        ),
      );
      b(null);
    },
    ae = () => {
      setFoodLog((e) => e.filter((e) => e.id !== y.id));
      b(null);
      a(`Removed`, {
        tone: `default`,
      });
    },
    oe = () => {
      setHealthStats(() => ({
        goal: g.goal,
        calorieGoal: Math.max(1, g.calorieGoal),
        proteinGoal: Math.max(1, g.proteinGoal),
        carbsGoal: Math.max(1, g.carbsGoal),
        fatsGoal: Math.max(1, g.fatsGoal),
      }));
      a(`Nutrition goals updated`, {
        tone: `default`,
      });
      h(false);
    },
    se = (e) => {
      let t = Hs[e],
        n = Math.round((2600 * t.calorieFactor) / 50) * 50;
      v({
        goal: e,
        calorieGoal: n,
        proteinGoal: Math.round((70 * t.proteinPerKg) / 5) * 5,
        carbsGoal: Math.round((n * 0.45) / 4 / 5) * 5,
        fatsGoal: Math.round((n * 0.28) / 9 / 5) * 5,
      });
    },
    CeComponent = ({ label, value, goal: n, unit, color }) => {
      let a = n > 0 ? (value / n) * 100 : 0;
      return (
        <div>
          <div className="flex items-center justify-between mb-1">
            <span
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {label}
            </span>
            <span
              className="ss-mono text-sm font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {Math.round(value)}
              {unit}
              {` / `}
              {n}
              {unit}
            </span>
          </div>
          <div
            className="h-2 rounded-full overflow-hidden"
            style={{
              background: `var(--ring-track)`,
            }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.min(100, a)}%`,
                background: a > 115 ? `var(--coral)` : color,
                transition: `width .4s ease`,
              }}
            />
          </div>
        </div>
      );
    };
  return (
    <div className="space-y-6">
      <Card
        hover={true}
        onClick={() => {
          v(healthStats);
          h(true);
        }}
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <SectionHeader eyebrow={healthStats.goal} title="Today's nutrition" />
        <div className="flex items-end gap-2 mb-1">
          <div
            className="ss-mono text-3xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {Math.round(S.calories).toLocaleString()}
          </div>
          <div
            className="text-sm mb-1"
            style={{
              color: `var(--ink-soft)`,
            }}
          >
            {`/ `}
            {healthStats.calorieGoal.toLocaleString()}
            {` kcal`}
          </div>
        </div>
        <div
          className="text-xs mb-4"
          style={{
            color: C < 0 ? `var(--amber)` : `var(--ink-soft)`,
          }}
        >
          {C >= 0
            ? `${Math.round(C).toLocaleString()} kcal remaining`
            : `${Math.abs(Math.round(C)).toLocaleString()} kcal over target`}
        </div>
        <div className="space-y-3">
          <CeComponent
            label="Calories"
            value={S.calories}
            goal={healthStats.calorieGoal}
            unit=" kcal"
            color="var(--cobalt)"
          />
          <CeComponent
            label="Protein"
            value={S.protein}
            goal={healthStats.proteinGoal}
            unit="g"
            color="var(--mint)"
          />
          <CeComponent
            label="Carbohydrates"
            value={S.carbs}
            goal={healthStats.carbsGoal}
            unit="g"
            color="var(--amber)"
          />
          <CeComponent
            label="Fats"
            value={S.fats}
            goal={healthStats.fatsGoal}
            unit="g"
            color="#7A4CE1"
          />
        </div>
        <div
          className="text-xs mt-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Tap to edit your goal and targets
        </div>
      </Card>
      <Card>
        <SectionHeader
          eyebrow="Tap any food to edit or remove it"
          title="Today's food log"
          action={
            <span
              className="text-xs ss-mono"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {x.length}
              {` logged`}
            </span>
          }
        />
        <div className="space-y-4">
          {Vs.map((e) => {
            let t = x.filter((t) => t.meal === e),
              n = pd(t);
            return (
              <div key={e}>
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className="text-xs font-semibold uppercase tracking-wide"
                    style={{
                      color: `var(--cobalt)`,
                    }}
                  >
                    {e}
                  </span>
                  {t.length > 0 && (
                    <span
                      className="ss-mono text-xs"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {Math.round(n.calories)}
                      {` kcal`}
                    </span>
                  )}
                </div>
                {t.length === 0 ? (
                  <p
                    className="text-xs pb-1"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    Nothing logged
                  </p>
                ) : (
                  t.map((e) => (
                    <button
                      key={e.id}
                      onClick={() =>
                        b({
                          ...e,
                        })
                      }
                      className="w-full text-left py-1.5 ss-focus block"
                      title="Tap to edit or remove"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span
                          className="text-sm"
                          style={{
                            color: `var(--ink)`,
                          }}
                        >
                          {e.name}
                        </span>
                        <span
                          className="ss-mono text-xs flex-shrink-0"
                          style={{
                            color: `var(--ink-soft)`,
                          }}
                        >
                          {Math.round(e.calories)}
                          {` kcal`}
                        </span>
                      </div>
                      <div
                        className="ss-mono text-xs mt-0.5"
                        style={{
                          color: `var(--ink-faint)`,
                        }}
                      >
                        {Math.round(e.protein)}
                        {`g protein · `}
                        {Math.round(e.carbs)}
                        {`g carbs · `}
                        {Math.round(e.fats)}g fats
                      </div>
                    </button>
                  ))
                )}
              </div>
            );
          })}
        </div>
        <button
          className="ss-btn-primary w-full mt-4 flex items-center justify-center gap-1.5 ss-focus"
          onClick={() => {
            d(``);
            p(null);
            s(true);
          }}
        >
          <PlusIcon size={16} />
          {` Add food`}
        </button>
      </Card>
      <div>
        <SectionHeader eyebrow="Based on what you've logged" title="Nutrition insights" />
        <div className="grid grid-cols-1 gap-3">
          {j.slice(0, 3).map((e, t) => {
            let n = au[e.tone];
            return (
              <Card
                key={t}
                className="ss-fade-in"
                style={{
                  background: e.tone === `info` ? Q : `var(--${n.color}-soft)`,
                  borderColor: `transparent`,
                  animationDelay: `${t * 60}ms`,
                }}
              >
                <div className="flex items-start gap-2.5">
                  <n.icon
                    size={16}
                    className="flex-shrink-0 mt-0.5"
                    style={{
                      color: `var(--${n.color})`,
                    }}
                  />
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.text}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
      <Card>
        <SectionHeader eyebrow="Last 7 days" title="Weekly nutrition review" />
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {D.toLocaleString()}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              avg kcal per day
            </div>
          </div>
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {O}g
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              avg protein per day
            </div>
          </div>
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {te}/21
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              meals logged
            </div>
          </div>
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {k > 0 ? `${D >= k ? `+` : ``}${(D - k).toLocaleString()}` : `—`}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              kcal vs last week
            </div>
          </div>
        </div>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {A === 0
            ? `First week of logging — next week you'll get a comparison here.`
            : te > A
              ? `You logged ${te - A} more meal${te - A === 1 ? `` : `s`} than last week — your consistency is improving.`
              : te === A
                ? `You logged the same number of meals as last week — steady.`
                : `You logged ${A - te} fewer meal${A - te === 1 ? `` : `s`} than last week. Logging even roughly keeps the numbers worth reading.`}
        </p>
      </Card>
      <Modal open={o} onClose={() => s(false)} title="Add food">
        <Field label="Meal">
          <div className="flex flex-wrap gap-1.5">
            {Vs.map((e) => (
              <button
                key={e}
                onClick={() => l(e)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold ss-focus"
                style={{
                  background: c === e ? `var(--cobalt)` : `var(--surface-alt)`,
                  color: c === e ? `var(--on-accent)` : `var(--ink-soft)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e}
              </button>
            ))}
          </div>
        </Field>
        {f ? (
          <>
            <Field label="Food name">
              <input
                className="ss-input"
                placeholder="e.g. Mum's lasagne"
                value={f.name}
                onChange={(e) =>
                  p((t) => ({
                    ...t,
                    name: e.target.value,
                  }))
                }
              />
            </Field>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Calories">
                <input
                  className="ss-input"
                  type="number"
                  min="0"
                  value={f.calories}
                  onChange={(e) =>
                    p((t) => ({
                      ...t,
                      calories: parseInt(e.target.value) || 0,
                    }))
                  }
                />
              </Field>
              <Field label="Protein (g)">
                <input
                  className="ss-input"
                  type="number"
                  min="0"
                  value={f.protein}
                  onChange={(e) =>
                    p((t) => ({
                      ...t,
                      protein: parseInt(e.target.value) || 0,
                    }))
                  }
                />
              </Field>
              <Field label="Carbs (g)">
                <input
                  className="ss-input"
                  type="number"
                  min="0"
                  value={f.carbs}
                  onChange={(e) =>
                    p((t) => ({
                      ...t,
                      carbs: parseInt(e.target.value) || 0,
                    }))
                  }
                />
              </Field>
              <Field label="Fats (g)">
                <input
                  className="ss-input"
                  type="number"
                  min="0"
                  value={f.fats}
                  onChange={(e) =>
                    p((t) => ({
                      ...t,
                      fats: parseInt(e.target.value) || 0,
                    }))
                  }
                />
              </Field>
            </div>
            <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={N}>
              {`Add to `}
              {c}
            </button>
            <button className="ss-btn-ghost w-full mt-2 text-sm ss-focus" onClick={() => p(null)}>
              Back to search
            </button>
          </>
        ) : (
          <>
            <Field label="Search foods">
              <input
                className="ss-input"
                autoFocus={true}
                placeholder="e.g. chicken breast"
                value={u}
                onChange={(e) => d(e.target.value)}
              />
            </Field>
            <div
              className="space-y-1 mb-3"
              style={{
                maxHeight: 260,
                overflowY: `auto`,
              }}
            >
              {re.map((e) => (
                <button
                  key={e.id}
                  onClick={() => M(e)}
                  className="w-full text-left rounded-xl p-2.5 ss-focus"
                  style={{
                    background: `var(--surface-alt)`,
                  }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className="text-sm font-semibold"
                      style={{
                        color: `var(--ink)`,
                      }}
                    >
                      {e.name}
                    </span>
                    <span
                      className="ss-mono text-xs flex-shrink-0"
                      style={{
                        color: `var(--ink-faint)`,
                      }}
                    >
                      {e.portion}
                    </span>
                  </div>
                  <div
                    className="ss-mono text-xs mt-0.5"
                    style={{
                      color: `var(--ink-soft)`,
                    }}
                  >
                    {e.calories}
                    {` kcal · `}
                    {e.protein}
                    {`g P · `}
                    {e.carbs}
                    {`g C · `}
                    {e.fats}g F
                  </div>
                </button>
              ))}
              {re.length === 0 && (
                <p
                  className="text-sm py-2"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  No match — add it manually below.
                </p>
              )}
            </div>
            <button
              className="ss-btn-ghost w-full text-sm ss-focus"
              onClick={() =>
                p({
                  name: u,
                  calories: 0,
                  protein: 0,
                  carbs: 0,
                  fats: 0,
                })
              }
            >
              Enter it manually instead
            </button>
          </>
        )}
      </Modal>
      <Modal open={!!y} onClose={() => b(null)} title="Edit food entry">
        <Field label="Food name">
          <input
            className="ss-input"
            value={y?.name || ``}
            onChange={(e) =>
              b((t) => ({
                ...t,
                name: e.target.value,
              }))
            }
          />
        </Field>
        <Field label="Meal">
          <div className="flex flex-wrap gap-1.5">
            {Vs.map((e) => (
              <button
                key={e}
                onClick={() =>
                  b((t) => ({
                    ...t,
                    meal: e,
                  }))
                }
                className="px-3 py-1.5 rounded-full text-xs font-semibold ss-focus"
                style={{
                  background: y?.meal === e ? `var(--cobalt)` : `var(--surface-alt)`,
                  color: y?.meal === e ? `var(--on-accent)` : `var(--ink-soft)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e}
              </button>
            ))}
          </div>
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Calories">
            <input
              className="ss-input"
              type="number"
              min="0"
              value={y?.calories ?? 0}
              onChange={(e) =>
                b((t) => ({
                  ...t,
                  calories: parseInt(e.target.value) || 0,
                }))
              }
            />
          </Field>
          <Field label="Protein (g)">
            <input
              className="ss-input"
              type="number"
              min="0"
              value={y?.protein ?? 0}
              onChange={(e) =>
                b((t) => ({
                  ...t,
                  protein: parseInt(e.target.value) || 0,
                }))
              }
            />
          </Field>
          <Field label="Carbs (g)">
            <input
              className="ss-input"
              type="number"
              min="0"
              value={y?.carbs ?? 0}
              onChange={(e) =>
                b((t) => ({
                  ...t,
                  carbs: parseInt(e.target.value) || 0,
                }))
              }
            />
          </Field>
          <Field label="Fats (g)">
            <input
              className="ss-input"
              type="number"
              min="0"
              value={y?.fats ?? 0}
              onChange={(e) =>
                b((t) => ({
                  ...t,
                  fats: parseInt(e.target.value) || 0,
                }))
              }
            />
          </Field>
        </div>
        <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={ie}>
          Save changes
        </button>
        <button
          className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
          style={{
            color: `var(--coral)`,
          }}
          onClick={ae}
        >
          Remove entry
        </button>
      </Modal>
      <Modal open={m} onClose={() => h(false)} title="Your nutrition goal">
        <Field label="What are you aiming for?">
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(Hs).map((e) => (
              <button
                key={e}
                onClick={() => se(e)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold ss-focus"
                style={{
                  background: g.goal === e ? `var(--cobalt)` : `var(--surface-alt)`,
                  color: g.goal === e ? `var(--on-accent)` : `var(--ink-soft)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e}
              </button>
            ))}
          </div>
        </Field>
        <p
          className="text-xs mb-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {Hs[g.goal]?.desc}
          {` Picking a goal sets sensible targets — adjust any of them below.`}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Calories">
            <input
              className="ss-input"
              type="number"
              min="1"
              value={g.calorieGoal}
              onChange={(e) =>
                v((t) => ({
                  ...t,
                  calorieGoal: parseInt(e.target.value) || 0,
                }))
              }
            />
          </Field>
          <Field label="Protein (g)">
            <input
              className="ss-input"
              type="number"
              min="1"
              value={g.proteinGoal}
              onChange={(e) =>
                v((t) => ({
                  ...t,
                  proteinGoal: parseInt(e.target.value) || 0,
                }))
              }
            />
          </Field>
          <Field label="Carbs (g)">
            <input
              className="ss-input"
              type="number"
              min="1"
              value={g.carbsGoal}
              onChange={(e) =>
                v((t) => ({
                  ...t,
                  carbsGoal: parseInt(e.target.value) || 0,
                }))
              }
            />
          </Field>
          <Field label="Fats (g)">
            <input
              className="ss-input"
              type="number"
              min="1"
              value={g.fatsGoal}
              onChange={(e) =>
                v((t) => ({
                  ...t,
                  fatsGoal: parseInt(e.target.value) || 0,
                }))
              }
            />
          </Field>
        </div>
        <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={oe}>
          Save goals
        </button>
      </Modal>
    </div>
  );
}
