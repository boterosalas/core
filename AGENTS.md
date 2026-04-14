# AGENTS.md

## Cursor Cloud specific instructions

### Project Overview

TailAdmin Angular — an Angular + Tailwind CSS admin dashboard template. The workspace contains **three projects** defined in `angular.json`:

| Project | Type | Port | Description |
|---|---|---|---|
| `ng-tailadmin` | Application | 4200 | Main dashboard app (has a pre-existing broken import — see note below) |
| `design-system` | Library | — | Shared Angular component library (must be built before `core` can run) |
| `core` | Application | 4200 | Secondary CRM-like app consuming `design-system` |

### Pre-existing build issue

The main `ng-tailadmin` app has a broken import in `src/app/shared/layout/app-layout/app-layout.component.ts` — it references `../app-sidebar/app-sidebar.component` which does not exist (the component lives only in the `design-system` library). This causes `npm start` / `ng serve` / `ng build` to fail. The `core` app works correctly.

### Key commands

Commands are documented in `package.json`:

- **Install deps**: `npm install`
- **Build design-system** (required before core): `npx ng build design-system`
- **Serve core app**: `npm run start:core -- --host 0.0.0.0`
- **Build core app**: `npm run build:core`
- **Run design-system tests** (vitest): `npx ng test design-system --watch=false`
- **Run core tests** (vitest): `npx ng test core --watch=false`

### Native module gotcha

Tailwind CSS v4 uses native binaries (`lightningcss-linux-x64-gnu`, `@tailwindcss/oxide-linux-x64-gnu`). If `npm install` does not install them (e.g. due to optional dependency skipping), install explicitly:

```bash
npm install lightningcss-linux-x64-gnu @tailwindcss/oxide-linux-x64-gnu
```

### Core app auth

The `core` app uses sessionStorage-based mock auth. Any non-empty email and password will log in successfully.
