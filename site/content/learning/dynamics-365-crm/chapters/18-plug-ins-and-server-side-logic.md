---
title: 18 - Plug-ins and server-side logic
summary: See what Dataverse plug-ins do, trace the pipeline, transactions and images, then write and register a first C# plug-in.
type: chapter
level: intermediate
updated: "2026-12-15"
draft: false
topics: [entity-images, plugin-project-setup, write-your-first-plugin, target-entity, plugin-services, plugin-constructors, early-bound-and-late-bound, plugin-registration, resolution-lab, plugin-scenarios]
sequenceTopics: true
movedAnchors:
  step-1-justify-the-server-rule-and-bound-the-supported-operations: "resolution-lab#step-1-justify-the-server-rule-and-bound-the-supported-operations"
  step-2-prepare-the-project-actual-mappings-and-execution-identity: "resolution-lab#step-2-prepare-the-project-actual-mappings-and-execution-identity"
  step-3-understand-pipeline-stages-sparse-target-values-and-images: "resolution-lab#step-3-understand-pipeline-stages-sparse-target-values-and-images"
  step-4-write-the-independent-validation-helper: "resolution-lab#step-4-write-the-independent-validation-helper"
  step-5-connect-the-rule-to-a-stateless-iplugin-adapter: "resolution-lab#step-5-connect-the-rule-to-a-stateless-iplugin-adapter"
  step-6-register-exact-steps-minimal-images-and-solution-components: "resolution-lab#step-6-register-exact-steps-minimal-images-and-solution-components"
  step-7-test-the-helper-sparse-adapter-and-actual-entry-points: "resolution-lab#step-7-test-the-helper-sparse-adapter-and-actual-entry-points"
  step-8-complete-the-eight-item-server-validation-evidence-pack: "resolution-lab#step-8-complete-the-eight-item-server-validation-evidence-pack"
legacyAnchors:
  start-here-17: start-here
  step-1-justify-the-server-rule-and-bound-the-supported-operations: step-1-justify-the-server-rule-and-bound-the-supported-operations
  step-2-prepare-the-project-actual-mappings-and-execution-identity: step-2-prepare-the-project-actual-mappings-and-execution-identity
  step-3-understand-pipeline-stages-sparse-target-values-and-images: step-3-understand-pipeline-stages-sparse-target-values-and-images
  step-4-write-the-independent-validation-helper: step-4-write-the-independent-validation-helper
  step-5-connect-the-rule-to-a-stateless-iplugin-adapter: step-5-connect-the-rule-to-a-stateless-iplugin-adapter
  step-6-register-exact-steps-minimal-images-and-solution-components: step-6-register-exact-steps-minimal-images-and-solution-components
  step-7-test-the-helper-sparse-adapter-and-actual-entry-points: step-7-test-the-helper-sparse-adapter-and-actual-entry-points
  step-8-complete-the-eight-item-server-validation-evidence-pack: step-8-complete-the-eight-item-server-validation-evidence-pack
  official-references-for-this-part-17: official-references-for-this-part
---

## Start here

A **Dataverse plug-in** is compiled C# code that runs on the Dataverse server when a registered operation occurs. It implements `IPlugin`, so Dataverse knows to call its `Execute` method. Unlike a JavaScript form handler, it does not need a browser form to run.

**Example:** Casey creates a Service Request with spaces around its title. The plug-in can trim the submitted text before Dataverse saves the row. The same step can run for another client that sends the matching **Create** message; it isn't tied to Casey's particular form.

| Term | Think of it as |
|---|---|
| **Assembly** | The compiled `.dll` that contains one or more plug-in classes. |
| **Plug-in type** | The specific C# class Dataverse can call. |
| **Step** | The instruction that says **which class runs, for what message/table, at which stage, and in which mode**. Registering a DLL does not register a step. |
| **Execution context** | Details of this one call, including the message, stage, target, images, and whether it is inside a transaction. |

Prefer standard configuration when it meets the requirement. Use a plug-in when the logic belongs on the server and needs to run for the approved operations. [Part 16 C# basics](./16-programming-foundations.md#start-here) are enough to start; no JavaScript is required.

If the code is a reusable step in an existing classic process rather than a rule for a Dataverse operation, see [Plug-in vs. custom workflow activity](#/learn/dynamics-365-crm/custom-workflow-activities/plug-in-vs-workflow-activity).

If callers need to ask for a named operation instead of triggering code with a standard save, see [Custom API vs. plug-in](#/learn/dynamics-365-crm/custom-apis-and-business-operations/custom-api-vs-plug-in).

## Pipeline stages

The **pipeline** is the order in which Dataverse handles a message. The shaded box shows the transaction boundary for a **typical initial write**.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Dataverse pipeline for an initial write
    accDescr: PreValidation usually precedes the transaction. PreOperation, platform-managed MainOperation, and synchronous PostOperation are inside it. MainOperation is not a selectable plug-in stage for standard Create or Update steps. Asynchronous PostOperation runs separately.
    VALIDATION["10 PreValidation"] --> BEFORE
    subgraph TX["Database transaction for this write"]
      direction LR
      BEFORE["20 PreOperation"] --> CORE["30 MainOperation<br/>Platform-managed"]
      CORE --> AFTER["40 PostOperation (sync)"]
    end
    AFTER --> COMMIT["Commit"]
    COMMIT -. "later" .-> ASYNC["40 PostOperation (async)"]
    style TX fill:#e6f4fb,stroke:#1f7599,stroke-width:2px
    classDef platformManaged fill:#f1f3f5,stroke:#64748b,stroke-width:2px,stroke-dasharray:6 4,color:#334155;
    class CORE platformManaged
```

**Gray dashed box:** Dataverse still runs MainOperation, but developers cannot select it when registering a standard Create or Update plug-in step.

| Stage | What to use it for |
|---|---|
| **10 · PreValidation** | Reject invalid input early when the decision can be made here. Usually outside the initial transaction. A nested request can already be in its caller's transaction; check `IsInTransaction`. |
| **20 · PreOperation** | Before the main operation, **inside** the transaction. Change fields on the incoming `Target` so that the original operation saves them. No second `Update` call is needed. |
| **30 · MainOperation** | Dataverse performs the built-in operation. It is not a stage where you can register a standard plug-in or replace the platform's Create or Update code. [Custom APIs](./20-custom-apis-and-business-operations.md#start-here) and custom virtual table data providers have separate main-operation extension points. |
| **40 · PostOperation, synchronous** | After the core change but **before commit**, inside the transaction. A failure can still roll back the write. Calling `Update` on the same row can start another pipeline. |
| **40 · PostOperation, asynchronous** | A queued job runs outside the original transaction. It can do later work, but cannot reject the original save after it commits. |

**Stage** tells you *where* the step runs. **Mode** tells you whether the caller waits for that step. Synchronous doesn't necessarily mean inside a transaction: initial PreValidation is the important exception.

## What is a transaction?

A **transaction** groups database changes so they are committed together or rolled back together. **MainOperation succeeded** is not the same as **the transaction committed**.

```flow-explorer
id: plugin-transaction
title: Which changes survive?
expanded: true
cases:
  - label: The synchronous pipeline succeeds
    steps:
      - { label: Main operation, detail: Dataverse applies the new Request Title. }
      - { label: Synchronous PostOperation, detail: Its in-transaction checks also succeed. }
      - { label: Commit, detail: The new title is persisted. }
    outcome: The caller can receive a success response for the saved write.
  - label: Synchronous PostOperation fails
    steps:
      - { label: Main operation, detail: The new title is applied but not committed. }
      - { label: Exception, detail: A synchronous step fails inside the transaction. }
      - { label: Rollback, detail: Dataverse undoes the changes in that transaction. }
    outcome: The write fails. The previous title remains stored.
  - label: A later asynchronous job fails
    steps:
      - { label: Commit, detail: The request change is already persisted. }
      - { label: Async step fails later, detail: Inspect the separate System Job result. }
    outcome: The failed job does not roll back the original write.
  - label: A nested request reaches PreValidation
    steps:
      - { label: Parent is in a transaction, detail: A synchronous step starts a nested Dataverse operation. }
      - { label: Child PreValidation, detail: It can share that transaction. Inspect IsInTransaction. }
    outcome: PreValidation does not always mean outside a transaction.
```

Keep synchronous handlers short. A rollback undoes participating database changes, not an external email or HTTP call already sent.

## Target and images

An **image** is a snapshot of selected column values supplied to a registered step, **not a screenshot or a new query**. On Update, `Target` carries only what the request supplies; it is not the whole stored row.

```flow-explorer
id: plugin-images
title: Follow one Update through Target and the snapshots
expanded: true
cases:
  - label: Target omits the summary
    steps:
      - { label: Before image, detail: Existing summary is Replaced the adapter. }
      - { label: Target, detail: Only the new Request Stage is supplied. }
      - { label: Effective summary, detail: Use the existing summary from Before. }
    outcome: An omitted value is not a request to clear it.
  - label: Target explicitly clears the summary
    steps:
      - { label: Before image, detail: Existing summary is Replaced the adapter. }
      - { label: Target, detail: The summary key is present with null. }
      - { label: Effective summary, detail: Null takes precedence over the old value. }
    outcome: Do not use the pre-image to undo an explicit clear.
  - label: Compare snapshots in PostOperation
    steps:
      - { label: Pre Image, detail: Before contains the previous registered values. }
      - { label: Main operation, detail: Dataverse processes the submitted change. }
      - { label: Post Image, detail: After shows the registered values after the main operation. }
    outcome: A Post Image in a synchronous step is not proof of commit.
  - label: An image cannot exist for this operation
    steps:
      - { label: Create, detail: No earlier row exists. There is no Pre Image. }
      - { label: Delete, detail: No remaining row exists. There is no Post Image. }
    outcome: Verify that the message and registered stage support the snapshot you need.
```

Configure images **on the step**. In the advanced Update example, the alias `Before` is the key used in `context.PreEntityImages["Before"]`. Select only the required columns. A Post Image is available only in supported **PostOperation** registrations. If a column is missing from an image, check its configured projection; null-valued columns can also be absent. Use the presence of the key on `Target`, not a null-coalescing fallback, to decide which value wins.

The [Pre Image and Post Image guide](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/entity-images) shows the exact timing, the differences by message, and how to read multiple registered images.

## Continue to the plug-in guides

1. [Pre Image and Post Image](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/entity-images). See when snapshots exist and how their availability changes per message.
2. [Set up a plug-in project](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-project-setup). Choose the solutions, framework, SDK version, signing, and output.
3. [Write your first plug-in](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/write-your-first-plugin). Build the `IPlugin` sample that trims a title on Create.
4. [The Target entity](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/target-entity). See which input arrives for Create, Update, and Delete.
5. [Get plug-in services](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-services). Find the context, tracing service, and organization service.
6. [Plug-in constructors](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-constructors). Separate constructor configuration from per-request code.
7. [Early-bound and late-bound C#](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/early-bound-and-late-bound). Compare attribute keys with generated properties.
8. [Use the Plug-in Registration Tool](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-registration). Load the assembly, register the step, and add an image where needed.
9. [Advanced resolution lab](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/resolution-lab). Validate effective values for Create and Update.
10. [Plug-in scenarios: choose the right stage](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-scenarios). Answer realistic questions, explain your stage choice, and test your understanding with a multi-stage case.

## Official references for this part

- [Dataverse event framework and stage order](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Transactions and locking](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/scalable-customization-design/database-transactions)
- [Plug-in exceptions and rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions)
- [Plug-in steps and entity images](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in)
- [Write an IPlugin implementation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in)
