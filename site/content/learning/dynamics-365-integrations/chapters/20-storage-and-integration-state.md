---
title: "20 - Storage and integration state"
summary: "Give files, checkpoints, identifier mappings, and deduplication records appropriate homes."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Use atomic claims or conditional writes for operation state and align payload retention with processing and approved replay."
  commonError: "Reading then inserting without concurrency protection, or deleting a claim-check object while consumers still need it."
  remember: "A private container still needs correct data-plane roles and network access for the workload."
---

## What it is

An integration often needs its own state: what was submitted, which external identifier was returned, where extraction stopped, and which work needs review.

That does not mean every integration needs a new database. Reuse a suitable existing state store when its consistency, access, and retention meet the requirement.

## How we use it

```screenshot-callouts
image: ../images/learn-storage-container.png
title: Private payload storage
caption: Microsoft Learn container creation image. The right pane chooses a name and anonymous access level. Private does not grant the worker access automatically; it still needs identity, data permissions, and a network route.
learnSource: https://learn.microsoft.com/en-us/azure/storage/blobs/storage-quickstart-blobs-portal
labelsExpanded: true
railSide: right
callouts:
  - y: 107
    title: Container name
    detail: Plan the payload namespace and retention lifecycle.
  - y: 165
    title: Anonymous access
    detail: Keep sensitive integration payloads non-public.
```

| Component | Typical responsibility |
| --- | --- |
| Blob Storage | Files, payload archives, documents, and large message bodies |
| ADLS Gen2 | Hierarchical data-lake organization and supported analytical access |
| Azure SQL | Relational mappings, processing records, constraints, and transactional state changes |
| Cosmos DB | Document-oriented state with a deliberate partition and consistency design |
| Table Storage | Simple key-based state where its query and transaction constraints fit |
| Queue Storage | Basic asynchronous queuing with visibility timeouts and application-defined poison handling |

In the claim-check pattern, a message carries a protected reference to a large payload in storage. The consumer must have access, and the object must remain available until processing and recovery are complete.

For deduplication, a read followed by an unprotected insert is unsafe under concurrency. Use appropriate atomic claims or uniqueness guarantees and design recovery for in-progress records.

## Northstar example

### Configure the state lifecycle

| State or object | What to specify |
| --- | --- |
| Payload blob | Container/path, content contract, access identity, integrity checks and retention |
| Claim-check pointer | Object identity/version and safe access; never put an unrestricted permanent credential in every message |
| Processing record | Unique operation key, state transitions, timestamps and recovery for abandoned work |
| Identifier mapping | Source key, destination key, uniqueness and amendment rules |
| Checkpoint | Which successful work it covers and how to reset/resynchronize |
| Cleanup | Processing/retry/replay horizon, legal requirements and deletion ownership |

Use storage data-plane roles for the actual operation, not only management access. SQL/Cosmos/Table implementations need their own authentication, partition/constraint and consistency design.

Atomic create/conditional updates or database uniqueness can coordinate competing workers. A plain "read, then insert" sequence does not prevent two consumers from claiming the same operation.

Retain referenced payloads until all approved consumers and recovery paths are finished. A queue message containing a URI is useless if the object expired or the worker cannot reach/read it.

```integration-diagram
id: claim-check-route
title: Store a large payload and queue its reference
caption: The producer writes the blob and sends the pointer. Blob Storage does not automatically create the queue message in this pattern.
steps:
  - label: Producer
    detail: Creates a large payload
    via: Saves the protected object
  - label: Blob Storage
    detail: Retains the payload object
    via: Producer queues a pointer
  - label: Work queue
    detail: Contains an object reference
    via: Consumer follows the link
  - label: Consumer
    detail: Reads with allowed access
```

Northstar records the mapping from `NS-1001` to its warehouse order ID. A separate submission record identifies each business operation and its result. Large attachments remain in protected storage rather than being repeated in every message.

## Check your understanding

**Question:** Can a payload archive be deleted as soon as the producer sends a reference?

**Answer:** No. Consumers, retries, and approved replay may still need it. Align retention, access, and deletion with the processing lifecycle.

## References

- [Azure Storage introduction](https://learn.microsoft.com/en-us/azure/storage/common/storage-introduction)
- [Claim-check pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/claim-check)
