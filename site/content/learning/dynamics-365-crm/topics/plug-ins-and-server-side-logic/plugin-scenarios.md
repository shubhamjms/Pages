---
title: "Plug-in scenarios: choose the right stage"
summary: Eight worked Dataverse plug-in questions about stage selection, images, rollback, concurrency, and work after commit.
updated: "2026-12-15"
---

## How to answer a stage question

Start with three questions: **Which message and table? Which values do I need? What should happen if my code fails?** For example, on **Create → Service Request**, the answer is different if you need to fix the title, create a required Task, or send a notification.

## Compare the stages on one save

Casey submits request `SR-001` with spaces around the title. Follow the save from **check** to **edit** to **write**. The blue box shows which steps share the transaction on a typical initial Create.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: One service request through the Dataverse pipeline
    accDescr: PreValidation checks the request. PreOperation trims the title. Dataverse creates the row. Synchronous PostOperation creates a required task before commit. Asynchronous PostOperation sends a notification later.
    CHECK["10 PreValidation<br/>Check the request number"] --> EDIT
    subgraph TX["Same database transaction"]
      direction LR
      EDIT["20 PreOperation<br/>Trim the title"] --> WRITE["30 MainOperation<br/>Dataverse creates the row"]
      WRITE --> TASK["40 PostOperation (sync)<br/>Create the required Task"]
    end
    TASK --> COMMIT["Commit<br/>Keep both rows"]
    COMMIT -. "later" .-> NOTIFY["40 PostOperation (async)<br/>Notify the service team"]
    style TX fill:#e6f4fb,stroke:#1f7599,stroke-width:2px
    classDef platformManaged fill:#f1f3f5,stroke:#64748b,stroke-width:2px,stroke-dasharray:6 4,color:#334155;
    class WRITE platformManaged
```

| Stage | When to use it | Simple example and why |
|---|---|---|
| **10 · PreValidation (sync)** | Reject bad input when you already have enough information. | Reject `TEST-001` instead of an `SR-` number. You don't need to create a row to spot the bad format. |
| **20 · PreOperation (sync)** | Change what the original request will write. | Trim the title on `Target` (the submitted row data). The original Create saves the trimmed title; no second Update is needed. |
| **30 · MainOperation** | **Platform-managed.** Not a step you can select for a standard Create or Update. | Dataverse creates `SR-001` and produces the row ID. Your plug-in does not replace this operation. |
| **40 · PostOperation (sync)** | You need the result of the write, and related Dataverse work must succeed or roll back with it. | Use the new ID to create a **required** Task. If that work fails, the request can roll back too. |
| **40 · PostOperation (async)** | The work can wait, and its failure should not undo the save. | Notify the service team after commit. If delivery fails, the request stays saved. |

**Stage** tells you where the step runs; **mode** tells you whether the caller waits. Initial PreValidation is usually outside the transaction, but a nested request can already be inside one. For a named operation such as **Resolve Request**, see the [Custom API example](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-scenarios#scenario-7-expose-a-named-resolve-request-action).

## The two stage 40 modes

Both run **after Dataverse creates the row**. Only the asynchronous step runs **after commit**.

```flow-explorer
id: plugin-postoperation-modes
title: What happens if the work fails?
expanded: true
cases:
  - label: Synchronous PostOperation
    steps:
      - { label: Row created, detail: Dataverse has the new ID but has not committed the write. }
      - { label: Required Task fails, detail: The plug-in reports failure while still inside the transaction. }
    outcome: The request and any participating writes in that transaction roll back.
  - label: Asynchronous PostOperation
    steps:
      - { label: Transaction commits, detail: The request is saved. }
      - { label: Notification fails later, detail: Check the delivery or system job separately. }
    outcome: The notification failed. The saved request stays saved.
```

These are practice examples, not live results. Try the questions below, or jump to the [multi-stage resolution scenario](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-scenarios#scenario-8-combine-validation-an-atomic-write-and-reliable-delivery). For details, see the [pipeline reference](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic#pipeline-stages) and [image guide](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/entity-images).

## Scenario 1 - Reject an invalid request before it is created

**Question:** Northstar accepts requests from a form and an API. A supplied External Request Number must start with `SR-` and end in digits. If the value is `TEST-001`, the row must not be created. Which stage fits?

**Answer:** Use **Create → Service Request → PreValidation (10), synchronous**, if standard validation cannot meet the requirement across those entry points. Read the supplied value from `Target`. Reject the invalid format with a clear `InvalidPluginExecutionException`. A Create has no Pre Image.

**Why:** The format check needs only submitted text. It can reject the operation before the main write and normally before the initial transaction starts.

**Explain it simply:** “I can tell the number is invalid before Dataverse tries to create the row.”

**Verify:** `SR-001` passes this rule, `TEST-001` fails, and the invalid request leaves no new row. This format check does not prove the number is unique.

## Scenario 2 - Change the same row without a second save

**Question:** Casey creates a request with leading and trailing spaces in Request Title. The saved title must be trimmed. A teammate proposes a PostOperation plug-in that calls `Update` on the row. What would you do instead?

**Answer:** Use **Create → Service Request → PreOperation (20), synchronous**. Trim the submitted title on the incoming `Target` and let the original Create save it. Do not call `service.Update` for that change. Leave missing or whitespace-only titles to the existing validation rather than inventing a title.

**Why:** PreOperation can change the input before Dataverse writes the row. A PostOperation `Update` would start another pipeline for a change that could have been made in the original one.

**Explain it simply:** “Edit the values going into the save, not the row that just came out of it.”

**Verify:** Submit a padded title, reopen the saved record, and check that the stored title is trimmed. Confirm this plug-in makes no separate Update call. See [the first C# plug-in](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/write-your-first-plugin).

## Scenario 3 - Validate a sparse Update after normalization

**Question:** A resolved request needs a meaningful Resolution Summary. Sometimes `Target` carries only Request Stage; sometimes it carries only a summary clear. An earlier PreOperation step may normalize the text. How do you check the right values without treating a clear as “keep the old value”?

**Answer:** Use **Update → Service Request → PreOperation (20), synchronous**, after the normalizer in the same stage. For example, if the approved execution ranks are available, give the normalizer rank 10 and the validator rank 20. Filter on **Request Stage and Resolution Summary**, and register a **Pre Image** with both columns. For each column, use the value in `Target` **if its key is present**, including `null`; otherwise use `Before`. Reject a Resolved effective stage with no meaningful summary. Cover Create separately if that entry point also needs the rule.

**Why:** You need the working values after normalization and the old values omitted from the request. That is why this example validates in PreOperation even though simple rejection should happen earlier when possible. Failure rolls back the transaction; review later writers so none can invalidate the check.

**Explain it simply:** “I merge the submitted fields with the old ones after normalization, but a submitted null still means clear.”

**Verify:**

| Test | Expected result |
|---|---|
| Set Stage to Resolved; omit Summary | Use the previous summary. Pass this rule only if that text is meaningful. |
| Clear Summary on an already resolved request | Reject; don't put the old summary back. |
| Submit both Stage and a meaningful Summary | Use both submitted values; allow the operation to continue. |
| Change only the title | The step does not run unless the payload also includes a filtered column. The filter is not a repair mechanism for older invalid rows. |

See [the advanced resolution lab](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/resolution-lab) for the full Create/Update contract.

## Scenario 4 - Save a required child row in the same transaction

**Question:** A new request must have a related intake Task. The Task needs the new request's ID. If Task creation fails, the request must not remain saved on its own. Which stage and mode meet that requirement?

**Answer:** Use **Create → Service Request → PostOperation (40), synchronous**. Read the new row ID from the Create output and create the related Task through the Organization Service. Treat Task creation failure as failure of the parent operation; do not catch it and return success.

**Why:** The core Create has produced the ID, but the transaction has not committed. The related Dataverse Create can join that transaction. If a Task **PreValidation** plug-in runs inside this nested request, it can already be inside the parent's transaction; check `IsInTransaction`.

**Explain it simply:** “I need the parent's ID, but both records must save together, so I run after Create and before commit.”

**Verify:** On success, check the Task points to the new request. In an approved failure test, make the Task fail and confirm neither the parent request nor its Task persists. This rollback applies to writes in the transaction, not to a message already sent outside Dataverse.

## Scenario 5 - Deliver a notification after the save

**Question:** Whenever a request transitions into High priority, send a notification to a separate system. A downstream outage must not block the save. Should the call run in synchronous PostOperation?

**Answer:** No. Use **Update → Service Request → PostOperation (40), asynchronous**, or a suitable after-commit automation. For the plug-in approach, filter on Priority and register Pre and Post Images with Priority. Send only for the transition into High, not every request that resubmits `High`. If retries matter, use a stable identifier for that notification and verify receiver-side duplicate handling.

**Why:** A synchronous external call can slow or fail the user's save, and an external side effect cannot be rolled back by Dataverse. A later job can fail without undoing the original write. Its images describe that Update, not the latest row.

**Explain it simply:** “Save first; deliver the notification separately and handle its failures separately.”

**Verify:** Test Normal → High, High → High, and receiver unavailable. The last test must leave the priority change saved. If the receiver processes a message but the acknowledgement is lost, retries must not send a second business notification if deduplication is required.

## Scenario 6 - Prevent duplicates when two imports run together

**Question:** Two imports can submit `SR-001` at the same time. Would a query in PreValidation that checks for an existing request guarantee uniqueness?

**Answer:** No. Use an **active alternate key** on the populated External Request Number and define what the caller should do on a duplicate key. A PreValidation lookup can improve feedback, but it does not replace the key.

**Why:** Both requests can check before either one saves and both can see no match. The uniqueness constraint, not the timing of the plug-in, prevents duplicates.

**Explain it simply:** “Checking first isn't locking the number. The key enforces uniqueness when the row is written.”

**Verify:** Confirm the key is **Active**, then test two approved concurrent Creates with the same populated number. Verify that only one row exists. See [alternate keys vs. duplicate detection](#/learn/dynamics-365-crm/dataverse-data-modeling#step-5-distinguish-alternate-keys-from-duplicate-detection-rules).

## Scenario 7 - Expose a named Resolve Request action

**Question:** A form button and an integration need to invoke the same operation: Resolve Request. It must accept a summary and a row version, check the allowed transition, and return an outcome. Can you select MainOperation (30) on the standard Update step to implement this?

**Answer:** No. Define a **row-bound Custom API** and associate the implementing plug-in using its **Plugin Type**. That class implements the custom message's main operation. Keep necessary validation of ordinary writes separate on supported Create or Update steps.

**Why:** MainOperation for a standard Update is owned by Dataverse. The Custom API has its own message and input/output contract. Its implementation must still check authorization, valid state, and the expected version.

**Explain it simply:** “A Custom API adds my own operation. It doesn't replace Dataverse's Update.”

**Verify:** Invoke the Custom API with valid input, then test a stale version and a denied caller. Check its response and the stored row. Calling ordinary Update should not be mistaken for invoking the Custom API. See [the Part 20 contract](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-2-write-the-exact-request-response-and-repeat-contract).

## Scenario 8 - Combine validation, an atomic write, and reliable delivery

**Question:** Resolving a request requires a valid summary and a saved delivery row for an external system. The request and delivery row must save together, but the external system can be down. A retry after a timeout must not create a second business event. Would you put everything in one plug-in step?

**Answer:** Split the requirement into three responsibilities:

1. **PreOperation (20), synchronous:** On the supported Update, validate the effective Stage and Summary after normalization, using `Target` plus `Before`. Reject invalid resolutions. A version-checked transition, such as the one in Part 20, is needed if this operation must guard against conflicting decisions.
2. **PostOperation (40), synchronous:** On the same Update message, compare Request Stage in the registered Pre and Post Images to identify a real transition to Resolved. Create a small **Pending Delivery** row in the same Dataverse transaction. If that row can't be saved, fail the operation. Do not call the external system in this step.
3. **After commit:** A worker or suitable automation reads committed Pending Delivery rows and sends them. Persist an event ID for each resolution occurrence and reuse it on delivery retries; don't generate a new ID per attempt or use just the request ID if it can be reopened and resolved again. The receiver must deduplicate by that ID if duplicate effects aren't acceptable. A repeated Resolve call that doesn't transition the row must not create a new delivery row.

**Why:** Validation prevents an invalid save, synchronous PostOperation makes the database changes succeed or fail together, and separate delivery keeps an external outage from undoing the save. A durable pending row records the intent to send; it is not a guarantee of exactly-once delivery.

```flow-explorer
id: plugin-capstone-outcomes
title: Follow the resolution through the transaction boundary
expanded: true
cases:
  - label: The summary is invalid
    steps:
      - { label: PreOperation, detail: Effective summary fails validation. }
      - { label: Reject the write, detail: The request stays in its previous state. }
    outcome: No delivery row is created.
  - label: The delivery row cannot be saved
    steps:
      - { label: Main operation, detail: The resolved state is not committed yet. }
      - { label: Synchronous PostOperation, detail: Creating the delivery row fails. }
      - { label: Rollback, detail: Undo the participating Dataverse writes. }
    outcome: The request is not resolved and there is nothing for the worker to send.
  - label: The external system is unavailable
    steps:
      - { label: Commit, detail: The resolved request and delivery row are saved together. }
      - { label: Async delivery, detail: The worker gets a failure or no acknowledgement. }
      - { label: Check and recover, detail: Retain the delivery record and reuse its event ID under the retry policy. }
    outcome: The request stays resolved. Delivery is pending or unconfirmed until verified.
```

**Explain it simply:** “Make the record change and the promise to send atomic. Deliver separately once that promise is saved.”

**Verify:** Test a failed validation, a failed delivery-row Create, an external timeout, and a lost acknowledgement after the receiver has accepted the event. Check both Dataverse rows and the receiver's receipt. Do not claim delivery from a successful plug-in trace alone.

**References:** [Pipeline stages](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework#event-execution-pipeline), [exceptions and rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions), and [filtering attributes](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/include-filtering-attributes-plugin-registration).

**Next part:** [Part 20 - Custom APIs and business operations](#/learn/dynamics-365-crm/custom-apis-and-business-operations#start-here).
