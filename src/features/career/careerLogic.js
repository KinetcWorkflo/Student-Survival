import { useMemo } from "react";
import { hs, ps } from "../../data/seed.js";
import { daysUntil } from "../../lib/dates.js";
export const Qu = {
  checklist: hs.map(() => false),
  checklistEdits: {},
  checklistRemoved: [],
  customChecklist: [],
  questionsPractised: ps.map(() => false),
  questionEdits: {},
  questionsRemoved: [],
  customQuestions: [],
  confidence: 5,
};
export function $u(e, t, n, r) {
  let i = e.length - n.length + r.length,
    a =
      e.reduce((e, r, i) => (n.includes(i) ? e : e + +!!t[i]), 0) + r.filter((e) => e.done).length;
  return {
    total: i,
    doneCount: a,
    pct: i > 0 ? Math.round((a / i) * 100) : 100,
  };
}
export function ed({
  profile,
  placements,
  careerProfile,
  skillTracker,
  interviewPrep,
  experienceItems,
}) {
  return useMemo(() => {
    let e = careerProfile.skills.length > 0 ? 100 : 0,
      o = Math.min(100, experienceItems.length * 25),
      s = careerProfile.cvCreated || placements.some((e) => e.interviewDate),
      c = Math.round((100 + e + o + (s ? 100 : 0)) / 4),
      l = [...skillTracker.technical, ...skillTracker.soft],
      u = {
        Learning: 0,
        Developing: 50,
        Completed: 100,
      },
      d = l.length > 0 ? Math.round(l.reduce((e, t) => e + u[t.status], 0) / l.length) : 0,
      f = $u(
        hs,
        interviewPrep.checklist,
        interviewPrep.checklistRemoved,
        interviewPrep.customChecklist,
      ),
      p = $u(
        ps,
        interviewPrep.questionsPractised,
        interviewPrep.questionsRemoved,
        interviewPrep.customQuestions,
      ),
      m = Math.round((f.pct + p.pct) / 2),
      h = Math.round((c + d + m) / 3),
      g = placements.some((e) => e.interviewDate && !e.interviewCompleted),
      _;
    _ =
      c < 50
        ? {
            text: `Complete your career profile — it's quick and powers everything else here.`,
            goTo: `Profile`,
          }
        : g
          ? {
              text: `You have an interview coming up — work through your interview prep checklist.`,
              goTo: `Interview Prep`,
            }
          : d < 50
            ? {
                text: `Spend 20 minutes moving a skill from Learning to Developing.`,
                goTo: `Skills`,
              }
            : {
                text: `You're on track — keep building your skills and experience.`,
                goTo: `Skills`,
              };
    let v = placements
        .filter(
          (e) =>
            e.interviewDate &&
            !e.interviewCompleted &&
            daysUntil(e.interviewDate) >= 0 &&
            daysUntil(e.interviewDate) <= 7,
        )
        .sort((e, t) => daysUntil(e.interviewDate) - daysUntil(t.interviewDate)),
      y = {
        profile: c === 100,
        cv: careerProfile.cvCreated,
        firstInterview: placements.some((e) => e.interviewDate),
        interviewPrep: f.pct === 100,
      };
    return {
      profileCompletionPct: c,
      skillsPct: d,
      interviewPrepPct: m,
      readiness: h,
      nextAction: _,
      upcomingDeadlines: v,
      milestones: y,
    };
  }, [profile, placements, careerProfile, skillTracker, interviewPrep, experienceItems]);
}
