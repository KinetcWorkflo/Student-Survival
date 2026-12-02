import { PillTabs, SectionHeader } from "../../components/ui.jsx";
import { ExercisePlan } from "./ExercisePlan.jsx";
import { HabitsPanel } from "./HabitsPanel.jsx";
import { HealthOverview } from "./HealthOverview.jsx";
import { NutritionPanel } from "./NutritionPanel.jsx";
import { SleepLog } from "./SleepLog.jsx";
import { StressTips } from "./StressTips.jsx";
export function HealthScreen({
  habits,
  setHabits,
  moodHistory,
  todayMood,
  setTodayMood,
  profile,
  sleepLog,
  setSleepLog,
  journalEntries,
  setJournalEntries,
  waterToday,
  setWaterToday,
  mealsToday,
  setMealsToday,
  stressToday,
  setStressToday,
  socialToday,
  setSocialToday,
  workoutLog,
  setWorkoutLog,
  waterHistory,
  mealsHistory,
  stressHistory: S,
  socialHistory: C,
  studyHoursHistory,
  breaksHistory: T,
  healthStats,
  setHealthStats: E,
  foodLog: D,
  setFoodLog: O,
  transactions,
  onCheckIn,
  section: A,
  setSection,
}) {
  return (
    <div className="ss-fade-in space-y-6">
      <SectionHeader
        eyebrow={`Health & Wellbeing`}
        title="Am I looking after myself well enough?"
      />
      <PillTabs
        options={[`Overview`, `Exercise`, `Sleep`, `Nutrition`, `Habits`, `Journal & Support`]}
        active={A}
        onChange={setSection}
      />
      {A === `Overview` && (
        <HealthOverview
          habits={habits}
          workoutLog={workoutLog}
          foodLog={D}
          healthStats={healthStats}
          journalEntries={journalEntries}
          goToTab={(e) => setSection(e)}
        />
      )}
      {A === `Exercise` && (
        <ExercisePlan
          habits={habits}
          setHabits={setHabits}
          workoutLog={workoutLog}
          setWorkoutLog={setWorkoutLog}
          onCheckIn={onCheckIn}
        />
      )}
      {A === `Sleep` && <SleepLog sleepLog={sleepLog} setSleepLog={setSleepLog} />}
      {A === `Nutrition` && (
        <NutritionPanel
          healthStats={healthStats}
          setHealthStats={E}
          foodLog={D}
          setFoodLog={O}
          transactions={transactions}
        />
      )}
      {A === `Habits` && <HabitsPanel habits={habits} setHabits={setHabits} />}
      {A === `Journal & Support` && (
        <StressTips journalEntries={journalEntries} setJournalEntries={setJournalEntries} />
      )}
    </div>
  );
}
