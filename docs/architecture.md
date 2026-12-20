# Architecture

```mermaid
flowchart LR
  FE[React + Vite] -->|Bearer Supabase access token| API[Express API]
  AUTH[Supabase Auth] -->|JWT verification| API
  API --> Zod[Validation + ownership middleware]
  Zod --> Services[Modular services]
  Services --> Prisma[Prisma ORM]
  Prisma --> DB[(Supabase PostgreSQL)]
  Services --> Analysis[Deterministic analysis]
  Analysis --> Rules[Idempotent recommendations]
```

The browser only renders data and submits validated user input. Financial calculations and decisions stay in backend services. The API derives the user from a verified JWT and never accepts a user ID as authority.

| Module | Responsibility |
|---|---|
| Users | Profile and consent |
| Reports | Templates, immutable snapshots, ownership |
| Analysis | Deterministic credit metrics/findings |
| Recommendations | Explainable, idempotent rule outputs |
| Actions/Reminders | User action state and tracking |
| Dashboard/Progress | User-owned aggregations |
