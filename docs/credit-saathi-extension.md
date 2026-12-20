# CreditSaathi extension audit and implementation plan

## Reused foundation

The existing codebase already supplied Supabase-authenticated ownership middleware, immutable `CreditReport` snapshots, deterministic analysis, recommendations, actions, reminders and React sidebar composition. The extension adds features around those facts rather than changing calculated report data.

## Implemented

1. Manual report input creates `MANUAL_INPUT`, `isDemo=false` immutable snapshots; multiple cards/loans are supported by the API and UI.
2. Gemini Coach uses only stored deterministic findings. Its output is stored as `CoachGuidance`, cannot alter financial facts, and never promises score changes.
3. Dispute drafts, statuses and references are supported. No bureau submission occurs.
4. Creating a reminder queues an idempotent email delivery outbox row (`NotificationDelivery`). A transport worker is deployment/provider dependent.
5. Schema separates manual data from synthetic snapshot history through `sourceType` and `isDemo`.

## Remaining external configuration

- Set `GEMINI_API_KEY` in server environment to enable live coach generation.
- Add `RESEND_API_KEY`, `EMAIL_FROM`, and `CRON_SECRET`, then schedule `POST /api/notifications/process` with its `x-cron-secret`. Delivery records prevent duplicate schedules through a database unique constraint.
