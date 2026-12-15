---
title: Data actions and expressions
summary: Read and update the right Dataverse row, work with arrays, and handle nulls and empty values without guessing.
updated: "2026-12-15"
---

## Choose the Dataverse action

| Action | Use it when | What to check |
|---|---|---|
| **Get a row by ID** | You know the ID and need the current values of one row. | Use the Service Request **GUID** from the trigger, not the readable reference `SR-014`. Re-read before checking a queued approval attempt. |
| **List rows** | You need zero, one, or many rows that match a query. | Filter on the server first, select only needed columns, and check ordering and paging. The result's `value` property is an **array**. |
| **Add a new row** | The requirement calls for a new record, such as a follow-up task. | Decide how to detect an existing task for the same attempt before creating another. |
| **Update a row** | You intend to modify specific fields on a known row. | Supply the verified existing GUID and only the fields to change. The documented action can **upsert** if the ID doesn't exist; don't generate a new GUID for a must-update-only operation. |
| **Relate rows / Unrelate rows** | You need to link or unlink rows through a supported relationship. | Use the actual relationship and row IDs; don't mistake unlinking for deleting. |
| **Perform a bound/unbound action** | Dataverse exposes a compatible operation for this requirement. | A bound action needs the target; an unbound action doesn't. Verify the action's inputs and privileges before invoking it. |

Changing only selected fields is different from clearing them. With **Update a row**, a field left blank on the card is skipped unless you supply an explicit `null`. To set a lookup, verify the entity set name and the target GUID; for example, `contacts(<contact-guid>)`. Never substitute the record's display name.

## Query before you loop

For the daily overdue sweep, use **List rows** on **Service Request**. Set **Filter rows** to the verified overdue/status criteria, **Select columns** to the fields the loop actually needs, and **Sort by** to a deterministic order (for example due date, then primary key). Use **Row count** for a deliberate batch size. For a job that must read every match, separately configure and verify pagination or continuation handling; checking one page doesn't prove the job is complete. Confirm the overflow plan for a batch: where will the next run pick up?

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Filter rows before processing the array
    accDescr: Ask Dataverse only for the needed rows and columns. List rows returns a value array. Check that array before processing its items.
    SOURCE["Dataverse<br/>Filter rows + Select columns"] --> ARRAY["List rows output<br/>value array"]
    ARRAY -->|Empty| SKIP["No work this run"]
    ARRAY -->|Has items| LOOP["Apply to each<br/>Only if each row needs an action"]
```

**Same label, different job:** **Select columns** on the Dataverse **trigger** checks which columns are present in an update; **Select columns** on **List rows** chooses which fields to return. The **Select** data operation is different from both: it reshapes items in an array you already have.

## Choose a data operation

| Item | What it does | Useful example |
|---|---|---|
| **Compose** | Produces a named result without a mutable variable. | Build a preview subject line or hold a normalized attempt ID. |
| **Variables** | Hold a value you need to change during a run. | Keep a count when it genuinely needs to change. Don't rely on shared mutation inside parallel iterations. |
| **Select** | Maps each array item to another shape. | Keep just the request reference and due date for a digest. |
| **Filter array** | Keeps the matching items from an array already in the flow. | Filter an array returned by a service that can't do the required filtering itself. Prefer a server query where supported. |
| **Parse JSON** | Interprets a JSON payload using a schema and exposes properties as tokens. | Read an approved response body. Also validate business meaning, not just shape. |
| **Join / Create CSV table** | Builds text from an array. | Produce a permitted summary without sending an email for every row. |

## Read an expression before pasting it

Use the **Expression** editor for these examples. This one reads a text field from the trigger, turns missing or null into an empty string, and removes surrounding spaces:

```text
trim(coalesce(triggerBody()?['ns_approvalattemptid'], ''))
```

`?` lets a missing property resolve to null. `coalesce` picks the first non-null value; it does **not** turn an existing empty string into a different default. Use `empty(...)` after normalization when an empty value matters. Replace `ns_approvalattemptid` with the verified logical name from your trigger. Do not use a formatted Choice label where the expression or OData filter expects the numeric value.

This expression returns the **array** from a **List rows** action. Use its dynamic **value** token if possible; if typing the expression, use the action's actual internal name.

```text
body('List_overdue_requests')?['value']
```

**Try it safely:** Feed Compose/Select with two synthetic objects and check the output in Run history. Compare zero rows, one row, and two rows before adding a loop. Don't call `first(...)` as if a result exists: check that the array is nonempty and decide what to do if several results matched.

**References:** [List rows, filtering, and pagination](https://learn.microsoft.com/en-us/power-automate/dataverse/list-rows) · [Update a row and set lookups](https://learn.microsoft.com/en-us/power-automate/dataverse/update) · [Data operations](https://learn.microsoft.com/en-us/power-automate/data-operations) · [Expression functions](https://learn.microsoft.com/en-us/azure/logic-apps/workflow-definition-language-functions-reference).
