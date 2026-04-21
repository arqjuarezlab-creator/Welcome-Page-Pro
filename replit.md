# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Aurora landing (artifacts/landing) + audit API

- Aurora is an AI website auditor for LATAM (es-MX). The landing has Hero, How It Works, Features, Report Preview, Quiz, Testimonials, Team (Hecho en México), Pricing (Express gratis / Pro $199 / Agencia $799 MXN), FAQ, FinalCTA.
- Real audit endpoint: `POST /api/audits` (body `{url}`) fetches the URL with `cheerio`, extracts SEO/perf/a11y signals, sends them to Anthropic Claude (`claude-sonnet-4-6`) with a Spanish system prompt, persists the result in `audits` table and returns the report. `GET /api/audits/:id` retrieves it.
- Hero and FinalCTA submit the URL via `useCreateAudit` and redirect to `/gracias?id=...`. `/gracias` shows the real report (scores, prioritized findings, measured signals).
- Anthropic Replit AI Integration is required (`AI_INTEGRATIONS_ANTHROPIC_BASE_URL` and `_API_KEY`). The shared client lives in `lib/integrations-anthropic-ai/`.
- `lib/api-zod` `index.ts` exports zod schemas as the `schemas` namespace (to avoid name collisions with TS types from `generated/types`).
