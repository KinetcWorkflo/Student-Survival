# Student Survival

A budget and uni-life companion for students: finance, academics, career, health and wellbeing, notes, events and a set of premium planning tools. Everything runs in the browser and is saved to `localStorage` (keys prefixed `unovia:`). There's no server.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run format` | Format `src/` with Prettier |

Built with React 19, Vite, Tailwind CSS 4 and lucide-react icons. Versions are pinned exactly in `package.json`. `lucide-react` is held at 1.26.0 because later releases redraw some of the icons the app uses.

## Layout

```
src/
  main.jsx              entry: theme, text size, providers, mount
  App.jsx               app shell: navigation, routing between screens, all persisted state
  components/           shared UI (Card, Modal, SectionHeader, PillTabs, settings rows, toasts…)
  lib/                  formatting, dates, grades, contexts, usePersistentState (localStorage)
  data/                 demo seed data the app starts with
  features/<area>/      one folder per area: screens (*.jsx) and their logic/data (*.js)
  styles/               Tailwind entry, self-hosted fonts, the app's own design tokens and classes
  assets/fonts/         Space Grotesk, Inter, IBM Plex Mono (woff2)
```

Main areas in `features/`: `home`, `finance`, `academics`, `career`, `health`, `notes`, `events`, `mentors`, `notifications`, `settings`, `auth`, plus the premium tools `today`, `countdowns`, `emergency`, `planner`, `house`, `grocery`, `growth`, `income`, `year`, `assistant`, `calculators`, `resources`, `milestones`, `insights`, `lifestyle` and `premium`.

## Where this code came from

The app was first published as a single compiled HTML file (a Claude artifact). That file is in this repo's history in the first commit. This source was recovered from it:

- React, ReactDOM and the 102 Lucide icons were replaced with the real npm packages.
- The app code was turned back into JSX and split into the modules above, with only behaviour-preserving rewrites.
- Components, screens and shared helpers were given descriptive names. Local variables inside functions are still the short names the compiler produced (`e`, `t`, `n`…), apart from component props, which use their real prop names. Renaming the rest is ordinary refactoring that can happen as the code is worked on.

The rebuilt app was checked against the original by driving both in a headless browser: every main screen and menu entry at desktop and phone widths gave pixel-identical screenshots, and clicking through each tab's buttons gave identical rendered HTML.

One fix was made during recovery. On the habits screen, a "bad" habit without its own icon referenced an undefined `Smartphone` variable, which would crash that screen. It now uses the phone icon that was clearly intended.
