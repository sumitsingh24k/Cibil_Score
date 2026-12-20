# Database design

```mermaid
erDiagram
  UserProfile ||--o{ CreditReport : owns
  UserProfile ||--o{ Consent : accepts
  SyntheticProfileTemplate ||--o{ TemplateCreditAccount : contains
  SyntheticProfileTemplate ||--o{ TemplateCreditEnquiry : contains
  CreditReport ||--o{ CreditAccount : snapshots
  CreditReport ||--o{ CreditEnquiry : snapshots
  CreditReport ||--o{ Recommendation : generates
  CreditAccount ||--o{ PaymentRecord : has
  CreditAccount ||--o{ AccountReview : reviewed_by
  CreditEnquiry ||--o{ EnquiryReview : reviewed_by
  Recommendation ||--o| Action : becomes
  Action ||--o{ ActionHistory : records
  UserProfile ||--o{ Reminder : owns
```

`SyntheticProfileTemplate` is shared seed data. It is not a user report. Phase 2 will copy a selected template, its accounts, payments and enquiries into a freshly generated, user-owned `CreditReport` in one transaction. `profileId`, `templateVersion`, `snapshotVersion`, and `sourceType` preserve provenance. Snapshot facts are never updated; user recognition and notes belong in `AccountReview` and `EnquiryReview`.

Monetary values use PostgreSQL `Decimal(14,2)`. Constraints include per-report account references, per-user report snapshots, per-user reviews, and a globally unique recommendation deduplication key.
