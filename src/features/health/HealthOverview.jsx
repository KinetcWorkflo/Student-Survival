import { useMemo } from "react";
import {
  CheckIcon,
  DumbbellIcon,
  FlameIcon,
  HeartIcon,
  StickyNoteIcon,
  TargetIcon,
  UtensilsCrossedIcon,
} from "lucide-react";
import { Card } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { $ } from "./ExercisePlan.jsx";
import { pd } from "./NutritionPanel.jsx";
import { Ed, Id, Pd, Td, xd } from "./habitLogic.js";
import { AreaTile } from "../home/HomeScreen.jsx";
function gd({ habits, todayMacros, healthStats, journalEntries, exerciseToday }) {
  return useMemo(() => {
    let a = habits.filter((e) => !e.paused).filter((e) => (e.type || `good`) === `good`),
      o = a.filter((e) => xd(e)).length,
      s = healthStats.proteinGoal - todayMacros.protein,
      c = healthStats.calorieGoal - todayMacros.calories,
      l = journalEntries[0]?.date,
      u = l ? Math.round((new Date($) - new Date(l)) / 864e5) : null;
    return a.length && o === 0
      ? {
          text: `Nothing ticked off yet today. Pick the easiest habit on your list and start there — momentum matters more than the order.`,
          tone: `warning`,
        }
      : todayMacros.calories === 0
        ? {
            text: `No food logged today yet. Even a rough entry keeps your targets meaningful.`,
            tone: `warning`,
          }
        : s > 40
          ? {
              text: `Protein is ${Math.round(s)}g short of your goal. Eggs, chicken, Greek yoghurt or a shake would close most of that.`,
              tone: `warning`,
            }
          : c > 700
            ? {
                text: `You're ${Math.round(c)} kcal under target. Under-eating shows up as flat energy in lectures and the gym before it shows up anywhere else.`,
                tone: `warning`,
              }
            : u !== null && u >= 7
              ? {
                  text: `It's been a while since you wrote anything down. Getting a worry out of your head and onto paper usually shrinks it.`,
                  tone: `info`,
                }
              : a.length && o === a.length
                ? {
                    text: `Every habit ticked off today. That's the day you want to be able to repeat.`,
                    tone: `positive`,
                  }
                : exerciseToday
                  ? {
                      text: `Exercise logged and food tracked — the two that move everything else. Keep it steady.`,
                      tone: `positive`,
                    }
                  : {
                      text: `You're on top of things. Small consistent days are what add up over a term.`,
                      tone: `positive`,
                    };
  }, [habits, todayMacros, healthStats, journalEntries, exerciseToday]);
}
export function HealthOverview({
  habits: e,
  workoutLog,
  foodLog,
  healthStats: r,
  journalEntries: i,
  goToTab,
}) {
  let o = e.filter((e) => !e.paused),
    s = o.filter((e) => (e.type || `good`) === `good`),
    c = o.filter((e) => e.type === `bad`),
    l = s.filter((e) => xd(e)).length,
    u = c.filter((e) => xd(e)).length,
    d = Td(e),
    f = workoutLog.filter((e) => e.date === $),
    p = f.some((e) => e.done),
    m = pd(foodLog.filter((e) => e.date === $)),
    h = Pd(o),
    g = Id(h),
    _ = gd({
      habits: e,
      todayMacros: m,
      healthStats: r,
      journalEntries: i,
      exerciseToday: p,
    }),
    v = _.tone === `warning` ? `var(--amber)` : _.tone === `info` ? `var(--cobalt)` : `var(--mint)`;
  return (
    <div className="space-y-6">
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="rounded-full p-2.5 flex-shrink-0"
            style={{
              background: `var(--surface)`,
            }}
          >
            <HeartIcon
              size={20}
              style={{
                color: v,
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: v,
              }}
            >
              Today's focus
            </div>
            <p
              className="ss-display text-lg font-semibold leading-snug"
              style={{
                color: `var(--ink)`,
              }}
            >
              {_.text}
            </p>
          </div>
        </div>
      </Card>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <AreaTile
          icon={FlameIcon}
          accent="cobalt"
          title="Habit score"
          onClick={() => goToTab(`Habits`)}
        >
          <div
            className="ss-mono text-2xl font-semibold"
            style={{
              color: g.color,
            }}
          >
            {h}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {g.label.toLowerCase()}
          </div>
        </AreaTile>
        <AreaTile
          icon={CheckIcon}
          accent="cobalt"
          title="Habits today"
          onClick={() => goToTab(`Habits`)}
        >
          <div
            className="ss-mono text-2xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {l}/{s.length}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {c.length > 0 ? `${u}/${c.length} bad avoided` : `done today`}
          </div>
        </AreaTile>
        <AreaTile
          icon={DumbbellIcon}
          accent="cobalt"
          title="Exercise"
          onClick={() => goToTab(`Exercise`)}
        >
          <div
            className="ss-mono text-2xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {Ed(
              d || {
                history: [],
              },
            )}
            d
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {p ? `logged today` : f.length ? `planned, not done` : `current streak`}
          </div>
        </AreaTile>
        <AreaTile
          icon={UtensilsCrossedIcon}
          accent="cobalt"
          title="Calories"
          onClick={() => goToTab(`Nutrition`)}
        >
          <div
            className="ss-mono text-2xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {Math.round(m.calories).toLocaleString()}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {`of `}
            {r.calorieGoal.toLocaleString()}
            {` today`}
          </div>
        </AreaTile>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AreaTile
          icon={TargetIcon}
          accent="cobalt"
          title="Protein"
          onClick={() => goToTab(`Nutrition`)}
        >
          <div
            className="ss-mono text-2xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {Math.round(m.protein)}g
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {`of `}
            {r.proteinGoal}g today
          </div>
        </AreaTile>
        <AreaTile
          icon={StickyNoteIcon}
          accent="cobalt"
          title="Journal"
          onClick={() => goToTab(`Journal & Support`)}
        >
          <div
            className="ss-mono text-2xl font-semibold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {i.length}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {i[0] ? `last entry ${i[0].date}` : `no entries yet`}
          </div>
        </AreaTile>
      </div>
    </div>
  );
}
