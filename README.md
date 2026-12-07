# Five O'Clock Gym

Workout plan and tracker for Vikas and Momin. Upper/Lower ×2 at Step Up Fitness plus one Cult Andheri East class, Mon–Fri 5–6 PM.

| Mon | Tue | Wed | Thu | Fri |
|---|---|---|---|---|
| Upper A (strength) | Lower A (squat) | Cult class | Upper B (volume) | Lower B (glutes & hinge) |

Any week can be shuffled in Train → Arrange week.

**Live:** https://kdotlamaar-cpu.github.io/gym-plan/
Personal links: `?who=a` (Vikas) · `?who=b` (Momin)

## Stack

- React 18 + TypeScript, built with Vite
- Tailwind CSS 4, Framer Motion, lucide icons, vaul bottom sheets, Recharts
- Zustand for state, saved to the phone's localStorage (no server, no accounts)
- vite-plugin-pwa: installable, works offline, updates itself
- Hosted on GitHub Pages from the `gh-pages` branch

## Screens

| Tab | What it does |
|---|---|
| Today | Today's session and Start button, week strip, quick stats |
| Train | Day tabs, exercise cards with today's target weight (double progression), set logging, rest timer, machine-busy swaps, Short-on-time mode, auto deload in week 6. Class days are a one-tap picker |
| Progress | Weekly weigh-in, weight chart, 8-week consistency grid, best lifts |
| Me | Who uses this phone, plan, diet, gyms, names and weights, share links, install, theme, backup |

## Code layout

```
src/data/sessions.ts  THE PROGRAM: sessions, slots, moves (Momin's version + swaps), warm-ups
src/data/program.ts   gyms and Cult classes
src/lib/coach.ts      next-weight suggestion, deload, short mode, which move each person does
src/lib/plan.ts       which session is on which day (shuffle, usual week)
src/data/content.ts   plan, diet and gym-bag text
src/store/data.ts     logs + settings (localStorage, migrates the old site's data)
src/store/timer.ts    rest timer
src/components/       UI kit, app shell, exercise card, class picker
src/screens/          Today, Train, Progress, Me, Plan / Diet / Gyms
public/ex/            exercise photos (free-exercise-db, public domain)
public/*.html         redirects from the old page URLs
```

To change an exercise, edit `src/data/sessions.ts`. Keep a move's `id` when only its text changes, so its logged history stays attached.

## Develop and deploy

```bash
npm install
npm run dev       # http://localhost:5173/gym-plan/
npm run deploy    # builds and publishes to the gh-pages branch
```

Commit your source changes to `main` as usual. `npm run deploy` publishes the built site; GitHub Pages picks it up in about a minute.

Data stays on each phone. Use Me → Export / Restore backup to move it between phones.
