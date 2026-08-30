# artisaans

Bun monorepo. Two apps, one shared package.

```
artisaans/
├── apps/
│   ├── web/                     Next.js 16 — marketing + authenticated platform (one app)
│   │   ├── app/
│   │   │   ├── (marketing)/      public: / , /resume/[slug] , (blog later)
│   │   │   ├── (admin)/          role: admin      → /admin
│   │   │   ├── (business)/       role: business   → /dashboard
│   │   │   ├── (artisan)/        role: artisan    → /home
│   │   │   ├── login/            shared sign-in
│   │   │   └── actions/          server actions (auth)
│   │   ├── components/           app-shell + dashboard widgets + ui
│   │   ├── lib/                  env, session (cookies), dal (verifySession), api (fetch wrapper)
│   │   └── proxy.ts              optimistic role gate + token refresh (Next 16 "proxy" = middleware)
│   └── api/                      NestJS — SKELETON ONLY (bootable empty app)
│       └── src/
│           ├── common/ auth/ users/ requisitions/ candidates/ artisans/ dashboard/
│           └── database/{migrations,seeds}/
├── packages/
│   └── shared/                   @artisaans/shared — Role enum + DTO / response types
├── docker-compose.example.yml    postgres:16 (for the API, later) — copy to docker-compose.yml
└── tsconfig.base.json
```

## First-run setup

```bash
cp .env.example apps/api/.env          # then fill in the change_me values
cp apps/web/.env.example apps/web/.env
cp docker-compose.example.yml docker-compose.yml   # set POSTGRES_* to match apps/api/.env
bun install
bun run build:packages
```

The real `.env` files and `docker-compose.yml` are git-ignored — only the `*.example`
templates are committed, with every secret set to `change_me`.

## Commands

| command | what |
| --- | --- |
| `bun install` | install the whole workspace |
| `bun run build:packages` | compile `packages/shared` → `dist` (needed before the apps) |
| `bun run dev:web` | Next app on http://localhost:3002 |
| `bun run dev:api` | Nest app on http://localhost:4000 |
| `bun run dev` | both apps + shared watcher |
| `bun run typecheck` | tsc across every workspace |
| `bun run db:up` / `db:down` | start / stop local Postgres |

## Status

- ✅ Monorepo skeleton, `packages/shared`, `apps/web` (marketing moved in, platform route
  groups, auth plumbing, dashboard wired to fetch from the API).
- 🚧 `apps/api` is a **skeleton** — folder structure + a bootable empty Nest app. Entities,
  auth, migrations and seeds are not built yet. The `apps/web` pages that call the API will
  not have data until it exists.

## Auth model (target)

NestJS signs HS256 JWTs (`@nestjs/jwt`, no auth library). `apps/web` keeps the access +
refresh tokens in httpOnly cookies; `proxy.ts` decodes the access token for role routing and
refreshes it when expired; `lib/dal.ts` re-verifies inside server components/actions. The
`JWT_SECRET` (api) and `AUTH_JWT_SECRET` (web) must be identical.
