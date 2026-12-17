---
title: Standard operations or a Custom API?
summary: Choose the standard Web API for ordinary reads and edits, and use the Resolve Request Custom API when you need the full business operation.
updated: "2026-12-17"
---

## Choose the operation from the business need

| Need | Use | Why |
|---|---|---|
| Read a request or find matching requests | **GET** one row or query a collection. | Dataverse already knows how to read rows. |
| Create a new request | **POST** to the entity set, if approved. | This is standard row creation, not the Resolve Request action. |
| Edit an ordinary field | **PATCH** the intended row, if approved. | Send only the fields you want to change. |
| Remove a row | **DELETE** only with explicit approval. | Not part of this lab and not an undo button for integration. |
| Resolve a request under Northstar's rules | **POST** to the entity-bound **Resolve Request** Custom API from [Part 20](#/learn/dynamics-365-crm/custom-apis-and-business-operations). | Use its checks, inputs, and defined outcome instead of independently changing the stage and summary. |

For regular edits that must not overwrite newer data, use the actual observed ETag with **`If-Match`** on a table that supports optimistic concurrency. If a conditional write conflicts, refresh and review instead of blindly resending. `If-Match: *` checks that the row exists; it does not compare the observed version.

```flow-explorer
id: part21-choose-operation
title: The same request, two different tasks
expanded: true
cases:
  - label: Change a routine field
    steps:
      - { label: Identify the existing row, detail: Use the verified entity set and row GUID. }
      - { label: Conditionally PATCH the allowed field, detail: Send the observed ETag in If-Match when a version check is required. }
    outcome: The standard Update runs. It does not automatically invoke Resolve Request.
  - label: Ask Northstar to resolve the request
    steps:
      - { label: Call the bound Resolve Request Action, detail: Supply the target, resolution summary, and the version that Part 20's contract expects. }
      - { label: Check the result, detail: Verify RequestId and Outcome, or handle the returned error. }
    outcome: The reviewed handler decides whether to resolve, return AlreadyResolved, or reject the request.
```

**Don't mix the version formats:** For a conditional PATCH, use the **full ETag** in the header. Part 20's Custom API takes its **observed version string** as a request input; follow that contract rather than copying the whole ETag wrapper into it. If the response to a write is lost, check what was saved before deciding whether to issue another write.

**Integration choice:** A supported connector is often enough for a simple flow. Use custom Web API or SDK code when you need explicit control of queries, paging, version checks, or recovery. The Part 21 export **reads Dataverse only**; neither write option is executed.

**References:** [Dataverse Web API operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-operations-web-api) · [Conditional requests](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api) · [Calling the Resolve Request API](#/learn/dynamics-365-crm/custom-apis-and-business-operations/call-the-api).
