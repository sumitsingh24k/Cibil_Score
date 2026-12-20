# Sure Credit Health Coach

An educational fintech prototype that turns clearly labelled synthetic credit reports into deterministic insights and actionable follow-ups.

## Run

1. Configure `.env`, `backend/.env`, and `frontend/.env` from `.env.example`.
2. `npm install`
3. `npm run db:generate && npm run db:migrate && npm run db:seed`
4. `npm run dev`

Frontend: `http://localhost:5173`; API: `http://localhost:5000/api/health`.

## Architecture

- React/Vite frontend with Supabase Auth.
- Express modular monolith with JWT-based ownership checks.
- Supabase PostgreSQL via Prisma.
- Shared synthetic templates are copied transactionally into immutable user-owned report snapshots.
- Analysis and recommendations are deterministic; repeated analysis upserts recommendations through a database uniqueness constraint.

## Validation

`npm run test --workspace=backend` tests utilisation, delayed/unknown payment handling, unfamiliar-account concerns and recommendation determinism. `npm run build` builds both apps.

## Limits

This prototype does not connect to a credit bureau or initiate payments. Results are educational simulations, not score guarantees.
