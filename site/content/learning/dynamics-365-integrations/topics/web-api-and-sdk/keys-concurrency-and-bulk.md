---
title: "Match records, protect concurrency, and choose bulk APIs"
summary: "Separate alternate keys, upsert, ETags, request batches, same-table bulk operations, and safe throttling recovery."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Use stable configured keys and preserve the observed ETag; choose a bulk contract whose failure semantics you can explain."
  commonError: "Treating upsert as end-to-end idempotency or assuming every table supports every bulk message."
  remember: "Record identity, row version, business operation identity, and correlation are different values."
---

## Four identifiers with different jobs

| Value | Purpose | Do not use it as |
| --- | --- | --- |
| Dataverse row GUID | Identifies a physical row | The only cross-system customer number unless the other system agrees |
| Configured alternate key | Finds a unique business record | A display-name matching heuristic |
| ETag | Detects concurrent version change | A sortable business revision number |
| Operation ID | Identifies a specific business intent | The row's permanent identity or all future amendments |

## Alternate keys and upsert

An alternate key must be defined and active before key-based addressing works. Discuss duplicates, nulls, supported columns, special characters and existing data quality before creating it.

For an **illustrative custom text key** `learn_externalid`, an upsert can resemble:

```http
PATCH [Sandbox URI]/api/data/v9.2/contacts(learn_externalid='TRAINING-C104')
Content-Type: application/json

{"firstname":"Northstar","lastname":"TRAINING-CRMAPI-key-example"}
```

This request is not enabled by the downloadable helper and assumes you have created that specific active key. Do not run it against a table merely because the property name appears in a lesson.

| Intent | Conditional header |
| --- | --- |
| Upsert | No existence constraint beyond the chosen operation |
| Update existing only | `If-Match: *` where supported |
| Create only through key addressing | `If-None-Match: *` where supported |
| Update the observed row version | `If-Match: <actual ETag>` |

Upsert can avoid duplicate **rows** for a stable key. It does not make an external warehouse call or repeated side-effectful plug-in exactly once.

## Optimistic concurrency

Read the row's actual ETag and supply it unchanged in a conditional write. Verify table support. Do not numerically compare ETags or reload-and-resubmit automatically after 412: another user's change may require a business decision.

```flow-explorer
id: crm-concurrency-choice
title: A stale update is a decision, not a retry shortcut
expanded: true
cases:
  - label: Observed version still current
    steps:
      - { label: "1. Read snapshot", detail: The client retains selected data and its ETag. }
      - { label: "2. Conditional update", detail: Dataverse checks that exact observed version. }
      - { label: "3. Verify result", detail: Re-read or inspect the operation's documented response. }
    outcome: The intended conditional write succeeded without blindly overwriting a newer version.
  - label: Another change happened first
    steps:
      - { label: "1. Version is stale", detail: Dataverse refuses the conditional request. }
      - { label: "2. Inspect new state", detail: Compare the business meaning instead of discarding another change. }
      - { label: "3. Decide next action", detail: A new approved intent may use a newly observed version. }
    outcome: Preserve the conflict; do not call a silent refresh-and-overwrite loop reliable integration.
```

## Batch is not one universal transaction

| Mechanism | Suitable meaning | Verify |
| --- | --- | --- |
| Web API `$batch` | Group requests to reduce transport overhead | Individual responses and change-set behavior |
| SDK `ExecuteMultiple` | Execute a group of SDK requests | Per-request results and settings; not automatic all-or-nothing semantics |
| `CreateMultiple`, `UpdateMultiple`, `UpsertMultiple` | Same-table bulk messages | Actual table/message support, business logic, transaction and partial-failure behavior |
| `DeleteMultiple` | Documented elastic-table bulk delete | Do not assume normal CRM tables support it |
| F&O Data Management package API | ERP asynchronous package jobs | A different product and interface, not a Dataverse bulk-load endpoint |

Do not remove required business validation merely to improve throughput. Batch scheduling or a transport-level 200 does not excuse ignoring individual row failures.

## Throttling and recovery

Dataverse service protection can return 429; licensing/request entitlements are separate planning limits. Honor applicable `Retry-After` guidance, control concurrency, and only repeat operations that have a safe recovery contract.

The capstone transport intentionally preserves upstream failure instead of silently returning empty records. Its processor records bounded RetryPending/NeedsReview states; it is not a high-throughput production retry scheduler.

For a real bulk workload, record expected rows, successful rows, rejected rows, checkpoints and reconciliation totals. Advance a checkpoint only when every earlier row is safely accounted for.

## Expected learning result

You can explain why a key matches a record, why a version protects a write, which mechanism groups requests, and where repeated work can still create side effects.

## References

- [Alternate-key addressing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-alternate-key-reference-record)
- [Upsert](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record)
- [Conditional operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api)
- [Bulk messages](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bulk-operations)
- [Service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
