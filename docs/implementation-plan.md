# Implementation plan

## Architecture decisions

- A TypeScript npm-workspace monorepo keeps the React app and Express API separate while remaining a modular monolith.
- Supabase owns authentication. The browser sends its Supabase access token as `Authorization: Bearer <token>`; Express verifies it and uses only the JWT `sub` as the application user ID.
- PostgreSQL facts live in immutable user-owned `CreditReport` snapshots. Shared synthetic templates are separately versioned and copied into a new snapshot in a transaction in Phase 2.
- Report facts and user reviews are separate: an unfamiliar account is a user concern (`AccountReview`), never a bureau fact.

## Phases

1. **Foundation:** completed — workspace, React/Vite/Tailwind, Express, Prisma schema, environment templates and synthetic seed.
2. **Business logic:** completed — authenticated user/consent/report APIs; transactional snapshots; deterministic analysis and idempotent recommendations.
3. **Core journey:** completed — Supabase sign-up/sign-in, onboarding, synthetic selection, dashboard, report and insights.
4. **Action and progress:** completed — action history, repayment simulation, reminders, progress and report comparison APIs/screens.
5. **Quality:** completed baseline — production builds, database migration/seed and deterministic service tests.
6. **Delivery:** docs and local deployment readiness completed; hosted deployment remains a manual credential/configuration step.

## Phase 1 acceptance

- [x] React/Vite TypeScript foundation
- [x] Express TypeScript foundation and health endpoint
- [x] Tailwind visual system and responsive landing shell
- [x] Prisma PostgreSQL schema with ownership, immutable snapshot and deduplication constraints
- [x] Idempotent synthetic-template seed script
- [ ] Migration and database connectivity (requires user-provided Supabase URLs)
