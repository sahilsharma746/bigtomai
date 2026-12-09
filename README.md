# bigtomai

Rebuilt from the exported bigtom.ai site into an editable Next.js 16 (App Router) + Tailwind CSS v4 project.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| Page | Route | Files |
| --- | --- | --- |
| Home | `/` | `app/page.jsx`, `components/home/*` (copy and data in `components/home/content.*`) |
| Onboarding | `/onboarding` | `app/onboarding/page.jsx`, `components/onboarding/*` |
| Privacy policy | `/privacy` | `app/privacy/page.jsx` |

Shared:

- `app/layout.jsx` – fonts (Space Grotesk, Space Mono), page title/description, dark-mode bootstrap script
- `app/globals.css` – colour tokens (light + dark), animations and helper classes (`.mono`, `.eyebrow`, `.lift`, `.field`, …)
- `components/ui.jsx` – NavBar, Logo, Btn, Panel, Label, Status, Grade, CountUp, ThemeToggle
- `lib/data.js` – brand name, fuel grades, business types, US states, onboarding defaults
- `lib/api.js` – client for the BigTom API used by onboarding (`/v1/...`)
- `lib/config.js` – `BIGTOM_APP_URL` (override with `NEXT_PUBLIC_BIGTOM_APP_URL`)

## Colours

Colours are CSS variables in `app/globals.css` (`:root` for light, `:root[data-theme="dark"]` for dark) and are
available as Tailwind classes: `bg-sheet`, `bg-panel`, `bg-canopy`, `bg-field`, `text-ink`, `text-ink-2`,
`text-faded`, `border-rule`, `border-edge`, `text-ok/warn/err`. The brand accent is called `yellow`
(`bg-yellow`, `text-yellow`) but is actually teal `#0d9488`.

## API during local development

Onboarding calls same-origin `/v1/...` endpoints (signup, connections, invites). On bigtom.ai those are served by
the backend. Locally, set `BIGTOM_API_ORIGIN=https://<api host>` in `.env.local` and `next.config.mjs` will proxy
`/v1/*` to it. Without it, the marketing pages work fully; onboarding steps that hit the API will show errors.
