# API documentation

All user-owned endpoints require `Authorization: Bearer <Supabase access token>`. The server derives ownership from the verified JWT subject.

| Endpoint | Purpose |
|---|---|
| `POST/PATCH /api/users` | Create or update authenticated profile |
| `GET /api/users/me` | Current profile |
| `POST /api/users/consent` | Store consent version |
| `GET /api/demo-profiles` | Shared synthetic templates |
| `POST /api/reports/select-demo` | Transactionally copy template to user snapshot |
| `GET /api/reports`, `GET /api/reports/:id` | User reports only |
| `POST /api/reports/:id/analyze` | Deterministic analysis and recommendation upsert |
| `GET /api/reports/:id/insights` | Persisted findings |
| `GET /api/reports/compare?beforeId=&afterId=` | Synthetic report comparison |
| `GET /api/dashboard`, `GET /api/progress` | Dashboard aggregations |
| `GET /api/recommendations` | User recommendations |
| `GET/POST/PATCH /api/actions` | Action tracking; history at `/:id/history` |
| `GET/POST/PATCH /api/reminders` | In-app reminders |
| `POST /api/repayment/simulate` | Validated repayment simulation |

All responses follow `{ success: true, data }` or `{ success: false, error: { code, message } }`.
