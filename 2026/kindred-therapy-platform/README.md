# Kindred — therapy platform prototype

Working name; change it in `src/brand.ts`.

One React codebase holds all four products so a single link can be shared:

| Route | Product | Status |
|---|---|---|
| `/` | Portfolio hub with "Start here" | Done |
| `/app` | Customer app (mobile + desktop) | Done |
| `/tour` | Guided live tour: client, therapist and admin side by side | Done |
| `/therapist` | Therapist app | Done |
| `/admin` | Admin portal | Done |
| `/site` | Marketing website | Done |

## Run

```powershell
npm.cmd install
npm.cmd run dev      # http://localhost:5173 (also on your Wi-Fi IP for phone testing)
npm.cmd run build    # static output in dist/
```

## Stack
Vite, React 19, TypeScript, Tailwind CSS v4 (design tokens in `src/index.css`), Motion, Lucide icons.

## Structure
- `docs/` PRD and case-study material
- `src/data/` fictional therapists, concerns, reviews
- `src/lib/match.ts` transparent matching (every score produces a reason)
- `src/lib/intake.ts` rule-based stand-in for the AI intake assistant
- `src/apps/customer/` customer app screens
- `src/components/` shared design-system components and safety features

## Demo tips
- Profile → "Restart demo" clears local state.
- Typing a crisis phrase in the intake (e.g. "I want to end my life") opens the crisis sheet.
- Press Esc twice to quick-exit.
- `/_preview.html?entry=family` (dev helper) seeds demo data and shows four screens at phone size.

All people, reviews and registration numbers are fictional.

## Deploy (Netlify)
- Connect the GitHub repo, set **Base directory** to `2026/kindred-therapy-platform`. Build settings come from `netlify.toml` (build `npm run build`, publish `dist`).
- `vercel.json` is also included if you prefer Vercel.
- Public demo mode keeps data in each visitor's browser. A shared live backend is planned (see `docs/05-SAAS-PLAN.md`).
