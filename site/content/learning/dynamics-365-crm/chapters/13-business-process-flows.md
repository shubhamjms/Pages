---
title: 13 - Business process flows
summary: implement/test the approved four-stage request process with required assessment information and a justified category-informed route, then verify the eight evidence items.
type: chapter
level: beginner
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-13: start-here
  step-1-define-the-process-and-its-boundaries: step-1-define-the-process-and-its-boundaries
  step-2-prepare-supported-table-and-field-context: step-2-prepare-supported-table-and-field-context
  step-3-create-the-definition-and-stage-sequence-inside-the-solution: step-3-create-the-definition-and-stage-sequence-inside-the-solution
  step-4-configure-required-steps-and-one-justified-branch: step-4-configure-required-steps-and-one-justified-branch
  step-5-validate-activate-and-configure-actual-process-access: step-5-validate-activate-and-configure-actual-process-access
  step-6-run-the-same-sample-record-through-the-guided-experience: step-6-run-the-same-sample-record-through-the-guided-experience
  step-7-test-both-paths-gates-and-permission-boundaries: step-7-test-both-paths-gates-and-permission-boundaries
  step-8-complete-the-eight-item-process-evidence-record: step-8-complete-the-eight-item-process-evidence-record
  official-references-for-this-part-13: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Guided service-request stages
    INTAKE["Intake"] --> ASSESS["Assessment"]
    ASSESS --> WORK["Work"]
    WORK --> RESOLVE["Resolution"]
    ASSESS --> REQUIRED["Required information"]
    ASSESS -. Category .-> BRANCH["Optional branch"]
```

**Prerequisites:** Parts 08-11, agreed process requirements, and appropriate process-design permissions.

**Planned topics:**

- **Purpose:** guide users through a consistent process; distinguish a process instance and active stage from the request's status.
- **Design:** stages, categories, steps, required information, supported tables, and branching conditions.
- **Application experience:** add the process to the app, validate/activate it, and inspect it on a request.
- **Access:** process availability, security-role access, process-table privileges, and underlying record permissions.
- **User actions:** move forward/backward, complete required steps, follow branches, and resume a saved process.
- **Boundaries:** a required process step controls stage progression, not universal data validation. A process diagram does not by itself perform every approval or background action; use Part 14 for cloud-flow automation.

## Start here

A business process flow provides **guided stages and steps on a record**. It is not the same as a cloud flow, a record's system Status, or the custom Request Stage field used in Part 12.

Use the approved learning solution/table, process-use rights, and administrator-supported permissions. Creating/activating a process changes available behavior; do not enable it on a shared or production table merely to follow an example.

## Step 1 - Define the process and its boundaries

Agree the business path: receive a request, assess it, perform the work, and document resolution.

| Concept | Meaning |
|---|---|
| Process definition | The configured stages, steps, branching, and properties |
| Process instance | One run of that process associated with business record(s) |
| Active stage | Where that instance currently is |
| Record status/business state | Separate table data or lifecycle behavior |

Process completion does not automatically approve an external request, resolve a case, or set Request Stage to Resolved. Define any required data changes or automation separately.

**Expected result:** a written process goal and clear separation between guided progress, record state, validation, and background work.

**Microsoft Learn:** [Business process flow overview](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview); [Create a process and prerequisites](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow).

## Step 2 - Prepare supported table and field context

Use the actual approved Service Request table or the agreed product's supported equivalent. Verify process support before enabling table capabilities; some enabling choices cannot be undone.

| Field | Source/design intent | Process use |
|---|---|---|
| Request Title | Existing request primary/text value | Identify the work |
| Customer | Existing approved lookup | Confirm context |
| Assessment Summary | Approved text field where needed | Required assessment information |
| Service Route | Approved single Choice: Standard/Specialist | A supported branch driver |
| Resolution Summary | Reuse the Part 12 field or an approved equivalent | Resolution information |

In this example, the assessor chooses Service Route based on the actual request/category. That is not a claim that a lookup display name or stage category automatically creates routing logic.

Include required/business-required fields on the relevant form and verify data permissions. Avoid making a Yes/No step required when No is a valid answer: a required two-option BPF step expects Yes/true for progression.

**Expected result:** actual supported fields and a branch driver, with missing setup/access explicitly Blocked.

**Microsoft Learn:** [Process table/field support](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview); [Create/edit columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal); [Form context](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms).

## Step 3 - Create the definition and stage sequence inside the solution

1. Open the approved solution through the supported Power Apps/Power Automate solution experience.
2. Select **New > Automation > Process > Business process flow**.
3. Enter the approved display/unique names, choose the actual table, and select **Create**.
4. Add stages, configure their properties, and apply the changes.

| Stage | Purpose | Example steps |
|---|---|---|
| Intake | Establish the request and customer context | Title, customer |
| Assessment | Understand and classify the work | Assessment Summary, Service Route |
| Specialist Review (optional) | Handle the justified specialist path | Approved assessment/review information |
| Work | Perform and track the agreed task | Relevant supported work information |
| Resolution | Document the outcome | Resolution Summary |

The four main stages remain Intake, Assessment, Work, and Resolution; the specialist review is the optional branch. Stage categories such as Qualify/Develop are process metadata, not the request's category record.

Do not use obsolete standalone process-creation instructions outside the solution context or assume a saved draft is active.

**Expected result:** a saved process design with real fields, understood stage metadata, and the approved main/optional paths.

**Microsoft Learn:** [Solution-contained process creation](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow); [Stages and steps](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview).

## Step 4 - Configure required steps and one justified branch

Mark the agreed assessment/resolution information required where appropriate. This controls supported stage progression; it does not replace all table/API validation.

| Route | Intended path |
|---|---|
| Standard | Assessment -> Work -> Resolution |
| Specialist | Assessment -> Specialist Review -> Work -> Resolution |

Use a supported condition such as **Service Route equals Specialist** after Assessment, and include that driver as a step in the immediately preceding stage. Apply the condition and inspect both branches.

Merge peer branches into the same agreed Work stage. Do not leave one peer ending while another merges, invent unsupported lookup/string comparisons, or assume every combined AND/OR expression is supported.

**Expected result:** required-step behavior and two understandable paths with a verified supported branch condition.

**Microsoft Learn:** [Branching rules and merge constraints](https://learn.microsoft.com/en-us/power-automate/enhance-business-process-flows-branching); [Required-step behavior](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow).

## Step 5 - Validate, activate, and configure actual process access

Validate the definition, save it, and activate only within approved scope. Ensure the intended active process is available in the configured app/table experience.

| Access layer | What to verify |
|---|---|
| Application | The persona can open the intended model-driven app |
| Process definition/availability | Appropriate roles can use the intended active process |
| Process-instance table | Actual Create/Read/Write and other necessary process privileges |
| Underlying business record | Required record/column operations are permitted |

Inspect the process's actual table/ownership and security requirements rather than copying the request table's access levels blindly. Use the supported process security-role commands with authorized administrator help.

System Administrator/System Customizer visibility is not proof an ordinary persona can use the process. Missing instance-table rights or inactive definitions must remain a reported issue.

**Expected result:** active/app-available process and tested access for the approved personas, not merely a successful designer save.

**Microsoft Learn:** [Activation and process security](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow); [Process privileges](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview); [Model-driven app access](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app).

## Step 6 - Run the same sample record through the guided experience

1. Open the approved synthetic request and identify its process instance and active stage.
2. Inspect Intake information and move forward through the supported stage controls.
3. Attempt the agreed incomplete assessment step and verify the actual gate behavior.
4. Complete the approved fields and follow Standard or Specialist routing.
5. Move backward/reopen where supported and confirm saved process progress.
6. Inspect Resolution information and verify business record state separately.

Required, disabled, hidden, and two-option step behavior can differ; test the actual configured form/process. Mobile does not expose every desktop flyout/side-pane behavior identically.

Do not add a stage-exit workflow or assume finishing the final stage automatically fires every desired action. Any such integration needs an explicitly designed/tested trigger.

**Expected result:** observable guided progression and resumed state, without confusing process completion with business resolution or approvals.

**Microsoft Learn:** [User process experience and limits](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview); [Model-driven navigation](https://learn.microsoft.com/en-us/power-apps/user/navigation).

## Step 7 - Test both paths, gates, and permission boundaries

| Test | Expected evidence |
|---|---|
| Required assessment information missing | Actual stage-gate behavior observed, not assumed |
| Valid Standard route | Expected main path and saved steps |
| Valid Specialist route | Specialist review followed by the common Work stage |
| Backward navigation/reopening | Supported progression and stored instance verified |
| Approved editing persona | Can perform the agreed process/record actions |
| Review-only or denied persona | No unauthorized progression or data modification |
| Completion versus record state | Status/Request Stage and automation outcomes verified separately |

Record the actual definition/instance, field values, user, path, and expected/actual result. A denied operation is not proof that required steps were validated; an editable process is not proof that all business data is permitted.

**Expected result:** evidence for both branches, incomplete steps, resuming, and allowed/denied process use.

**Microsoft Learn:** [Branching behavior](https://learn.microsoft.com/en-us/power-automate/enhance-business-process-flows-branching); [Process security and gates](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow).

## Step 8 - Complete the eight-item process evidence record

1. Approved process purpose, environment/solution/table, and use/configuration rights.
2. Actual fields, form context, and required-step decisions.
3. Process display/unique names, main stages, and optional stage/category metadata.
4. Branch driver, preceding-stage placement, and merge design.
5. Actual validate/save/activate state and app availability.
6. Definition/instance-table/business-record permission results.
7. Both paths, gates, backward/reopen/mobile observations and instance identity.
8. Separate business-state/automation checks, issues/owners, and Ready/Blocked status.

**Expected result:** a verified guided process and evidence pack, without invented universal validation or implied automatic business completion.

**Microsoft Learn:** [Create and secure a business process flow](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow); [Process concepts](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview).

## Official references for this part

- [Process overview, supported tables, gates and privileges](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview)
- [Create, validate, activate and secure a process](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow)
- [Branching and merge constraints](https://learn.microsoft.com/en-us/power-automate/enhance-business-process-flows-branching)
- [Column configuration](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal)
- [Form configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms)
- [App sharing/access](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app)
- [User navigation](https://learn.microsoft.com/en-us/power-apps/user/navigation)

**Practice goal:** implement/test the approved four-stage request process with required assessment information and a justified category-informed route, then verify the eight evidence items.

**Readiness check:** verify both paths, actual gate behavior, saved process progress and non-admin access; distinguish process availability/instance permissions from record status, table validation and background automation.

**Later JavaScript practice:** [Part 16 BPF lab](#/learn/dynamics-365-crm/client-side-customization/javascript-bpf) reuses these paths and adds a scoped Specialist Review note check without replacing the native branch.
