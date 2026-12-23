# DashDine OS

Restaurant operations app built with React, Vite and Tailwind CSS. Exported from Figma Make.

## Run it

Needs Node.js 22.

```sh
npx pnpm@10.34.3 install   # first time only
npm run dev
```

Then open http://localhost:8443. Set `PORT` to use another port.

The sign-in form is already filled in with a demo account, so just press the sign-in button.
Most screens show sample data.

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Development server with hot reload    |
| `npm run build`   | Production build into `dist/`         |
| `npm run preview` | Serve the production build            |

## Layout

```
src/
  main.tsx             Browser entry point
  app/App.tsx          Opens the home screen and loads each module on demand
  components/ui/       Basic building blocks (buttons, dialogs, tabs)
  components/shared/   Pieces used by several modules
  components/layout/   App-wide layout, such as the sidebar that becomes a drawer on phones
  features/            One folder per module, split into sub-folders by area
  hooks/               Reusable React hooks
  lib/supabase/        Supabase client and project keys
  styles/              Fonts, Tailwind and theme CSS
supabase/functions/    Edge function (deployed to Supabase, not part of the Vite build)
docs/                  Scope notes, design specs and reference files
guidelines/            Instructions for AI tools
assets/, .figma/       Used by Figma Make
```

| Module folder in `src/features/`  | What it is                               |
| --------------------------------- | ---------------------------------------- |
| `auth`, `dashboard`               | Sign-in, home screen and module list     |
| `servepos`, `waitergo`            | Point of sale, waiter app                |
| `kitchview`, `preplab`            | Kitchen display, kitchen production      |
| `console`                         | Outlet, staff access and device settings |
| `menucraft`                       | Menu management                          |
| `billpro`, `ledgerone`            | Billing, accounting                      |
| `stockiq`, `vendorloop`           | Inventory, purchasing                    |
| `dineconnect`, `pulse`            | CRM and loyalty, customer feedback       |
| `customer-app`                    | Customer ordering app                    |
| `insightx`, `planforge`           | Analytics, budgeting                     |
| `staffsuite`, `capexone`          | HR, assets                               |
| `commandhub`                      | Multi-outlet management                  |

Import within a module with relative paths, and across modules with `@/` (which points to `src/`).

## Server function

`supabase/functions/server` creates the first admin and POS accounts. Before deploying it, set
`SETUP_ADMIN_PASSWORD` and `SETUP_POS_PASSWORD` as Supabase function secrets.

See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for third-party credits.
