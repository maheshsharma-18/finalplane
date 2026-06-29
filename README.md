# ShipFlow AI

ShipFlow AI is a TypeScript monorepo foundation for AI-assisted software delivery. It separates the product surface, API boundary, persistence, authentication, GitHub automation, AI review logic, background workflows, and shared UI components into independently owned workspaces.

## Workspace layout

- `apps/web` — Next.js app router application.
- `packages/api` — tRPC routers, caller helpers, and server context types.
- `packages/db` — Prisma schema and database client singleton.
- `packages/env` — shared Zod environment validation used by server packages.
- `packages/auth` — BetterAuth configuration.
- `packages/github` — Octokit GitHub App and webhook helpers.
- `packages/ai` — AI SDK prompts, schemas, and review agent entry points.
- `packages/workflows` — Inngest client and workflow functions.
- `packages/ui` — shared Shadcn-style UI primitives.

## Common commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

Copy `.env.example` to `.env` and fill in the required values before running server-side packages without `SKIP_ENV_VALIDATION=1`.
