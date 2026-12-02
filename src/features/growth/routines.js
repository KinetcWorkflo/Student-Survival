export const di = [`Morning`, `Daytime`, `Evening`];
const fi = {
  summer: [
    {
      slot: `Morning`,
      text: `One career task before noon`,
      why: `Applications open in summer and close before term. An hour a day clears a round.`,
    },
    {
      slot: `Daytime`,
      text: `One thing from Life Skills`,
      why: `This is the only stretch of the year with time for the things that aren't urgent.`,
    },
    {
      slot: `Evening`,
      text: `A fixed wind-down time`,
      why: `A summer body clock takes two weeks to move. Moving it now beats moving it in freshers' week.`,
    },
  ],
  workingSummer: [
    {
      slot: `Morning`,
      text: `Leave time that doesn't depend on the alarm`,
      why: `Shift work wrecks sleep first and everything else second.`,
    },
    {
      slot: `Daytime`,
      text: `Bank the shift, don't spend it`,
      why: `Money that doesn't reach a savings goal on payday rarely reaches it later.`,
    },
    {
      slot: `Evening`,
      text: `One non-work hour, protected`,
      why: `A working summer with no evenings is how people arrive at term already tired.`,
    },
  ],
  exams: [
    {
      slot: `Morning`,
      text: `Hardest revision first`,
      why: `Focus is a resource that depletes. Spend it on the thing you're avoiding.`,
    },
    {
      slot: `Daytime`,
      text: `A real break, away from the desk`,
      why: `Breaks taken at the desk aren't breaks and don't restore anything.`,
    },
    {
      slot: `Evening`,
      text: `A hard stop, then sleep`,
      why: `Revision after the stop costs more in tomorrow than it gains tonight.`,
    },
  ],
  coursework: [
    {
      slot: `Morning`,
      text: `The top task from the Study Planner`,
      why: `The ranking already knows the order. Following it is the whole system.`,
    },
    {
      slot: `Daytime`,
      text: `One admin task cleared`,
      why: `Small unfinished things are what make a workload feel bigger than it is.`,
    },
    {
      slot: `Evening`,
      text: `Stop at a stage boundary`,
      why: `Ending mid-paragraph costs you twenty minutes tomorrow finding your place.`,
    },
  ],
  term: [
    {
      slot: `Morning`,
      text: `Check Today before anything else`,
      why: `Five minutes of ordering beats an hour of reacting.`,
    },
    {
      slot: `Daytime`,
      text: `One block of focused work`,
      why: `One real block beats four interrupted ones, and it's the only thing that reliably fits.`,
    },
    {
      slot: `Evening`,
      text: `Something that isn't work`,
      why: `The evenings you protect in October are what get you through December.`,
    },
  ],
  startOfTerm: [
    {
      slot: `Morning`,
      text: `A fixed wake time, all seven days`,
      why: `The routine set in the first fortnight is the one that survives the term.`,
    },
    {
      slot: `Daytime`,
      text: `One setup task from Life Skills`,
      why: `Registering, insuring and exempting are ten-minute jobs that take weeks once term starts.`,
    },
    {
      slot: `Evening`,
      text: `Plan tomorrow in five minutes`,
      why: `It's the cheapest habit here and the one that makes the rest work.`,
    },
  ],
  placementHunt: [
    {
      slot: `Morning`,
      text: `One application, properly`,
      why: `One considered application beats five copied ones, and it fits before nine.`,
    },
    {
      slot: `Daytime`,
      text: `Keep up with the course`,
      why: `The year you apply is still a year you're graded on.`,
    },
    {
      slot: `Evening`,
      text: `Follow up on one thing`,
      why: `Most opportunities are lost to silence rather than rejection.`,
    },
  ],
  placementYear: [
    {
      slot: `Morning`,
      text: `A commute that isn't dead time`,
      why: `Ten months of commuting is enough to learn something substantial in.`,
    },
    {
      slot: `Daytime`,
      text: `Write down one thing you did`,
      why: `Placement examples fade fast, and you'll need them for graduate applications.`,
    },
    {
      slot: `Evening`,
      text: `Keep one student thing`,
      why: `The people who lose contact with the course have the hardest final year.`,
    },
  ],
  graduation: [
    {
      slot: `Morning`,
      text: `One application or reference chase`,
      why: `Graduate deadlines cluster, and the university is only on your side until you leave.`,
    },
    {
      slot: `Daytime`,
      text: `Use something you're about to lose`,
      why: `Careers service, library access, alumni discounts — all time-limited.`,
    },
    {
      slot: `Evening`,
      text: `One adult-admin task a week`,
      why: `Tax codes, tenancies and pensions all arrive at once otherwise.`,
    },
  ],
};
export const pi = [
  {
    key: `auto`,
    label: `Match my phase`,
    note: `Follows whatever the app has detected. The safe default.`,
  },
  {
    key: `study`,
    label: `Study day`,
    note: `A day with a deadline in it.`,
    anchors: [
      {
        slot: `Morning`,
        text: `Hardest task first, before messages`,
        why: `Focus is a resource that depletes. Spend it on the thing you're avoiding.`,
      },
      {
        slot: `Daytime`,
        text: `Two blocks, with a real break between`,
        why: `Two protected blocks beat six interrupted hours, and they actually fit round lectures.`,
      },
      {
        slot: `Evening`,
        text: `Stop at a stage boundary`,
        why: `Ending mid-paragraph costs twenty minutes tomorrow finding your place.`,
      },
    ],
  },
  {
    key: `work`,
    label: `Work day`,
    note: `A shift, a placement day, or an office day.`,
    anchors: [
      {
        slot: `Morning`,
        text: `Leave time that doesn't depend on the alarm`,
        why: `The morning rush is what makes a working day feel longer than it is.`,
      },
      {
        slot: `Daytime`,
        text: `Write down one thing you did`,
        why: `Work examples fade within weeks and you'll need them for applications.`,
      },
      {
        slot: `Evening`,
        text: `One hour that isn't work`,
        why: `A working stretch with no evenings is how people arrive at term already tired.`,
      },
    ],
  },
  {
    key: `gym`,
    label: `Training day`,
    note: `Built around a session rather than fitting one in.`,
    anchors: [
      {
        slot: `Morning`,
        text: `Eat before, not after`,
        why: `Most missed sessions are decided at breakfast, not at the gym door.`,
      },
      {
        slot: `Daytime`,
        text: `Train at a fixed time`,
        why: `Adherence beats intensity. A fixed slot survives a bad week; a flexible one doesn't.`,
      },
      {
        slot: `Evening`,
        text: `Protect the sleep after it`,
        why: `Training you don't recover from is training you don't benefit from.`,
      },
    ],
  },
  {
    key: `rest`,
    label: `Rest day`,
    note: `Deliberate, not accidental.`,
    anchors: [
      {
        slot: `Morning`,
        text: `No alarm, no guilt`,
        why: `A rest day taken properly is what makes the other six sustainable.`,
      },
      {
        slot: `Daytime`,
        text: `One thing you'd do anyway`,
        why: `Rest that's entirely unstructured tends to become a day you feel worse after.`,
      },
      {
        slot: `Evening`,
        text: `Set tomorrow up in five minutes`,
        why: `It's the one bit of work that makes a rest day pay off.`,
      },
    ],
  },
  {
    key: `weekend`,
    label: `Weekend`,
    note: `Social and admin, without losing the whole day.`,
    anchors: [
      {
        slot: `Morning`,
        text: `A wake time within an hour of a weekday`,
        why: `The Sunday-night problem is made on Friday and Saturday mornings.`,
      },
      {
        slot: `Daytime`,
        text: `Clear the week's admin in one go`,
        why: `Batching it is the difference between an hour on Saturday and a nagging week.`,
      },
      {
        slot: `Evening`,
        text: `Something with other people in it`,
        why: `The thing that most reliably protects the other four areas.`,
      },
    ],
  },
  {
    key: `holiday`,
    label: `Holiday`,
    note: `Away from home, and off.`,
    anchors: [
      {
        slot: `Morning`,
        text: `Keep one anchor from normal life`,
        why: `One familiar thing is what stops a week off wrecking the fortnight after it.`,
      },
      {
        slot: `Daytime`,
        text: `Spend to a daily number`,
        why: `Holiday overspend is almost always the last two days, not the first.`,
      },
      {
        slot: `Evening`,
        text: `Nothing scheduled`,
        why: `This is the one template where an empty slot is the point.`,
      },
    ],
  },
];
const mi = (e) => {
  let t = String(e).toLowerCase();
  return /morning|wake|breakfast|run|gym|water|meditat|journal|stretch/.test(t)
    ? `Morning`
    : /sleep|bed|read|wind|evening|night|reflect/.test(t)
      ? `Evening`
      : `Daytime`;
};
export function hi(e, t, n = {}, r = `auto`) {
  let i = (e.habits || []).filter((e) => !e.paused && e.type !== `bad`),
    a = pi.find((e) => e.key === r),
    o = (a && a.anchors) || fi[t?.key] || fi.term,
    s = di.map((t) => ({
      slot: t,
      anchor: o.find((e) => e.slot === t) || null,
      habits: i
        .filter((e) => (n[e.id] || mi(e.name)) === t)
        .map((t) => ({
          ...t,
          doneToday: (t.history || []).includes(e.today),
        })),
    })),
    c = s.filter((e) => !e.habits.length).map((e) => e.slot),
    l = i.filter((t) => (t.history || []).includes(e.today)).length;
  return {
    day: s,
    empty: c,
    kept: l,
    total: i.length,
    template: a || pi[0],
    anchorSource: a && a.anchors ? a.label : t?.label || `your phase`,
    summary: i.length
      ? c.length
        ? `${i.length} habit${i.length === 1 ? `` : `s`} arranged across the day, with nothing in your ${c.join(` or `).toLowerCase()}.`
        : `${l} of ${i.length} done today, spread across all three parts of the day.`
      : `No habits recorded yet, so there's nothing to arrange. Add one on the Wellbeing page and it appears here.`,
  };
}
