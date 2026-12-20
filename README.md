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

## CreditSaathi extension

- Manual reports are stored as immutable `MANUAL_INPUT` snapshots, separate from synthetic demo history.
- Gemini AI Coach explains persisted deterministic findings only. Set `GEMINI_API_KEY` in the backend environment; never expose it to the browser.
- Users can create dispute-review drafts and track their own reference/status. The application never submits disputes or modifies bureau records.
- Reminder creation queues a duplicate-safe email delivery record. Set `RESEND_API_KEY`, `EMAIL_FROM`, and a long `CRON_SECRET`, then call `POST /api/notifications/process` from a scheduler with `x-cron-secret`; deliveries are stored as `PENDING`, `SENT`, or `FAILED`.
