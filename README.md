# Student Survival

A budget and uni-life companion for students: finance, academics, career, health and wellbeing, notes, events and a set of premium planning tools. Everything runs in the browser and is saved to `localStorage` (keys prefixed `unovia:`). The only server code is four small payment functions in `api/billing/`, used only if a paid Premium plan is switched on (see Payments).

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
| `npm test` | Run the billing tests (fake Stripe, no network) |

Built with React 19, Vite, Tailwind CSS 4 and lucide-react icons. Versions are pinned exactly in `package.json`. `lucide-react` is held at 1.26.0 because later releases redraw some of the icons the app uses.

## First launch and example data

On first launch the app asks for the student's name, university, course, year, accommodation, monthly budget and the date their term started. It then starts empty, using the real date. Everything is saved on that device only.

"Explore with example data" on that screen loads the demo student (Alex Morgan) instead, frozen on the demo date of 22 July 2026 so the example deadlines and history line up. A banner shows on every screen while example data is in use, with a button to clear it and set up for real. The switch is in `src/lib/dataMode.js`; each piece of demo data in `App.jsx` is wrapped in `exampleOr(example, empty)`.

There are no real accounts yet. "Sign out" returns to a welcome-back screen on the same device, and "Start again" there deletes the device's data.

## Payments (Stripe)

The app is **free**: every tool is unlocked for everyone, and there is no Premium screen, price or upgrade prompt. That is the default (`VITE_BILLING_MODE` unset).

The Stripe subscription code is kept, switched off, so a paid Premium plan (£3.99 a month or £29.99 a year) can be brought back later:

- **Free** (default): no paid plan anywhere in the app.
- **Stripe** (`VITE_BILLING_MODE=stripe`): the Premium tools (Assistant, Insights, Mentors, calculators and the rest) go behind a subscription taken through Stripe Checkout, with Stripe's billing portal for cancelling, switching plan, updating the card and viewing invoices.

The rest of this section applies only to Stripe mode.

How it works:

1. **Start Premium** calls `/api/billing/checkout`. The server picks the price for the chosen plan, so the browser never sets the amount, and the browser is sent to Stripe's hosted checkout. Card details never touch this app.
2. Stripe redirects back to `/?checkout=success&session_id=…`. `/api/billing/verify` checks with Stripe that the session is complete and is for one of our prices. It then returns a token, signed with `ENTITLEMENT_SECRET`, that names the customer and subscription.
3. On launch, at most every 6 hours, `/api/billing/status` re-reads the subscription from Stripe. Renewals, cancellations and failed payments are picked up there. Premium stays on for `active`, `trialing` and `past_due`.
4. **Manage or cancel** calls `/api/billing/portal`, which opens Stripe's billing portal for the customer in the token only.

There is no database, so Stripe is the source of truth. The server logic is in `api/_lib/billing.js` and is tested in `tests/billing.test.mjs`.

### Setting it up

1. In the Stripe dashboard, in test mode first:
   - Create the product and its two prices (£3.99 monthly, £29.99 yearly) by running `STRIPE_SECRET_KEY=sk_test_… node scripts/create-stripe-products.mjs`. It prints the two price ids, and it is safe to run again. To do it by hand instead, give the product the tax code **Software as a service (SaaS) – personal use** (`txcd_10103000`). If Stripe **Managed Payments** is on, as it is by default on some accounts, checkout fails without one.
   - Turn on the customer portal (Settings → Billing → Customer portal), allowing cancellation and plan switching between the two prices.
2. Deploy to Vercel. The `api/` folder becomes serverless functions automatically.
3. In Vercel → Settings → Environment Variables, set everything in [`.env.example`](.env.example): `VITE_BILLING_MODE=stripe`, `STRIPE_SECRET_KEY`, `STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_ANNUAL`, `ENTITLEMENT_SECRET` (32+ random characters) and `APP_URL`. Redeploy so the `VITE_` variable is built in.
4. Test with card `4242 4242 4242 4242`, any future date and any CVC. Then swap in live keys and live price ids.

For local testing of the payment flow, copy `.env.example` to `.env.local`, fill it in, and run `npx vercel dev`. The plain `npm run dev` has no `/api` routes, so leave `VITE_BILLING_MODE` unset there (free mode).

**Known limits:**

- A subscription is remembered per browser. On a new device, or after clearing site data, Premium shows as off until "restore purchase" is added. That needs user accounts or an email sign-in link.
- Premium features are unlocked in the browser, so a technical user could switch them on locally without paying. This is fine while all data is local. Once Premium includes server features (sync, AI), check the token on the server for those.

## Layout

```
api/
  billing/              checkout, verify, status, portal (Vercel serverless functions)
  _lib/                 Stripe billing logic shared by those functions
tests/                  billing tests (node --test)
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
