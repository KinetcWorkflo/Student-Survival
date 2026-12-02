import { PAID_PLANS } from "../../lib/billing.js";
export const Nf = [
  {
    q: `Setting up your first budget`,
    a: `Finance › Budget is the only place your total budget and the Needs/Wants/Savings split can be changed, so the figures can never disagree across the app. Set the total, drag the three sliders, and every other page follows.`,
  },
  {
    q: `Adding modules and assignments`,
    a: `Academics › Assignments adds a piece of work with its module, deadline and weighting. The six stages — Research through Submission — are added for you; ticking them off is what drives your progress.`,
  },
  {
    q: `Logging an interview`,
    a: `Career › Interviews. Record the company, role, date and any notes. Interviews within a fortnight appear in Home's Coming Up.`,
  },
  {
    q: `Logging a habit or check-in`,
    a: `Health & Wellbeing › Habits for the daily ticks, and the Overview tab for mood, sleep, water and stress. Nothing is required — log what's useful to you.`,
  },
  {
    q: `Understanding your Progress score`,
    a: `It's the average of Finance, Academics, Career and Wellbeing, each built only from actions you've actually logged. Nothing in it is estimated.`,
  },
  {
    q: `Talking to a Mentor`,
    a: `Menu › Mentors${PAID_PLANS ? ` (Premium)` : ``}. Pick the area, ask in your own words. Answers are drawn from your own figures — type "end chat" whenever you're done and the conversation clears.`,
  },
];
export const Pf = [
  {
    q: `Is my data private?`,
    a: `Everything you enter stays in your browser's local storage. Student Survival has no server and no database, so nothing you type is ever sent anywhere — including to us.`,
  },
  {
    q: `How is my Progress score calculated?`,
    a: `It's the average of your Finance, Academic, Career and Wellbeing progress, each based on real actions you've logged — never a guess.`,
  },
  {
    q: `Why can't I edit my budget on the Needs/Wants pages?`,
    a: `Total Budget and the Needs/Wants/Savings split are only editable in Finance › Budget, so the numbers can never drift out of sync across the app.`,
  },
  {
    q: `Does Student Survival use AI?`,
    a: `No. Every insight and recommendation is a plain rule over your own data — nothing is sent to a third-party AI service.`,
  },
  {
    q: `Do bills come out of my budget?`,
    a: `No. Bills and subscriptions are a reminder list. What you've spent is what you've logged as a transaction — counting a bill as a forecast and again when it lands would make your budget lie to you.`,
  },
];
export const Ff = [
  {
    version: `1.4.0`,
    date: `July 2026`,
    items: [
      `Settings rebuilt as grouped cards, with theme, text size and reduced motion`,
      `Notification switches now control the in-app reminders you actually see`,
      `Download your data as a file, and delete your account for real`,
    ],
  },
  {
    version: `1.3.0`,
    date: `July 2026`,
    items: [
      `Bills became reminders only — they no longer touch any budget maths`,
      `A 24-hour Bin for deleted notes and folders`,
      `Sleep nights carry real dates and run oldest to newest`,
    ],
  },
  {
    version: `1.2.0`,
    date: `July 2026`,
    items: [
      `An optional time beside every date and deadline`,
      `Sleep hours accept anything from 0 to 24, not just the presets`,
      `Every notes folder can be removed, starter folders included`,
    ],
  },
  {
    version: `1.1.0`,
    date: `July 2026`,
    items: [
      `Personal Mentors rebuilt around 48 situations and live personalisation`,
      `Advanced Calculator — 53 student tools on one engine`,
      `Afternoon brief added to the Assistant`,
    ],
  },
];
export const If = [
  [
    `What we collect`,
    `Nothing. Student Survival has no server, no database and no analytics. Everything you type — your budget, your grades, your notes, your journal — is written to your own browser's local storage and stays on this device.`,
  ],
  [
    `Who we share it with`,
    `Nobody, because there is nothing to share. No third-party service receives your data, and that includes AI providers: every insight in the app is a plain rule running locally over figures you entered yourself.`,
  ],
  [
    `How long we keep it`,
    `For as long as you keep it. Settings › Delete Account erases everything immediately and irreversibly. Clearing your browser data does the same thing.`,
  ],
  [
    `Your rights`,
    `You can export everything at any time from Settings › Download My Data, as a plain JSON file you can read. You can delete everything just as easily. Neither needs our permission.`,
  ],
  [`Cookies and tracking`, `Student Survival sets no cookies and runs no trackers.`],
];
export const Lf = [
  [
    `What Student Survival is`,
    `A planning tool for university students. It records what you tell it and does arithmetic on it. That is the whole product.`,
  ],
  [
    `What it isn't`,
    `Not financial advice, not academic advice, not medical advice. The guidance in the app is a set of rules over your own numbers, written to be useful, not to be relied on in place of a professional.`,
  ],
  [
    `Your account`,
    `Your data lives on your device. That means you are responsible for it — if you clear your browser storage or lose the device, there is no copy for us to restore. Download My Data is the backup.`,
  ],
  ...(PAID_PLANS
    ? [
        [
          `Premium`,
          `Premium unlocks the analysis layer. Everything that records your life stays free, permanently. You can cancel at any time and keep every piece of data you have entered.`,
        ],
      ]
    : []),
  [
    `Changes`,
    `If these terms change, the version in the app changes with them. There is no other copy.`,
  ],
];
