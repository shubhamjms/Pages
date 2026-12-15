---
title: 12 - Business rules and validation
summary: Follow labeled Power Apps screenshots to make a summary required on a form, then learn how to reject a blank summary at the Dataverse table.
type: chapter
level: beginner
updated: "2026-12-15"
draft: false
topics:
  - action-gallery
  - scenarios
sequenceTopics: true
legacyAnchors:
  start-here-12: start-here
  step-1-choose-the-correct-mechanism: step-1-choose-the-correct-mechanism
  step-2-prepare-actual-fields-and-acceptance-criteria: step-2-prepare-actual-fields-and-acceptance-criteria
  step-3-design-conditions-branches-and-scope: step-3-design-conditions-branches-and-scope
  step-4-create-the-form-guidance-rule: step-4-create-the-form-guidance-rule
  step-5-add-supported-table-validation-when-required: step-5-add-supported-table-validation-when-required
  step-6-validate-save-activate-and-verify-lifecycle: step-6-validate-save-activate-and-verify-lifecycle
  step-7-test-normal-negative-and-alternate-entry-behavior: step-7-test-normal-negative-and-alternate-entry-behavior
  step-8-complete-the-eight-item-rule-evidence-pack: step-8-complete-the-eight-item-rule-evidence-pack
  official-references-for-this-part-12: official-references-for-this-part
---

## Start here

A **business rule** is an instruction you build without writing code: **IF** something is true, **THEN** do something. The question is the **condition**. What happens next is the **action**.

At Northstar, a technician should explain what they fixed before marking a **Service Request** as **Resolved**. Start with a rule on the Main form: make **Resolution Summary** required only when the request is resolved.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: When the Main form requires a resolution summary
    accDescr: If Request Stage is Resolved, make Resolution Summary required. Otherwise make it optional. Neither action clears the summary.
    Q{"Is Request Stage<br/>Resolved?"}
    Q -->|Yes| REQUIRED["Make the summary required"]
    Q -->|No| OPTIONAL["Make the summary optional<br/>Keep any text already entered"]
    classDef yes fill:#e4f4ed,stroke:#42917e,color:#185746;
    classDef no fill:#eef4fc,stroke:#527da7,color:#183d65;
    class REQUIRED yes
    class OPTIONAL no
```

**What you'll build:** first the form rule above, then a separate table rule if the same validation is needed outside the form. You can read both examples without signing in. To build them, use an approved practice environment, your project solution from Part 08, and the table and app from Parts 09–10. Use test records only.

**Quick reference:** [Designer tools](#/learn/dynamics-365-crm/business-rules-and-validation#business-rule-designer-tools) · [Types of actions](#/learn/dynamics-365-crm/business-rules-and-validation#types-of-business-rule-actions) · [When rules run](#/learn/dynamics-365-crm/business-rules-and-validation#when-business-rules-run-triggers)

**See and practice:** [Seven illustrated action panels](#/learn/dynamics-365-crm/business-rules-and-validation/action-gallery) · [Scenarios and limitations](#/learn/dynamics-365-crm/business-rules-and-validation/scenarios)

The screenshots are Microsoft Learn reference screens, not a deployed Northstar app. The diagrams show the exact Northstar choices and expected behavior.

## Step 1 - Choose the correct mechanism

| What should happen? | Use |
|---|---|
| Make a field required under a simple condition, or return a validation error | **Business rule** (this part) |
| Guide a person through Intake, Review, and Completion | **Business process flow** (Part 13) |
| Send a notification after something happens | **Cloud flow** (Part 14) |

A business rule can also set, clear, or default supported values. On a form it can do things like show or hide a field, make it read-only, or offer a recommendation. **Hiding or locking a field is not security**; use the permissions from Part 11 for that.

**Microsoft Learn:** [Dataverse business-rule capabilities](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule); [Form actions and scope](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form).

## Step 2 - Prepare actual fields and acceptance criteria

| Field on Service Request | Setup for this lab |
|---|---|
| **Request Stage** | A single Choice column: **Open**, **In Progress**, **Resolved**. This is a custom column, not system Status, a business process flow stage, or the standard Case resolution action. |
| **Resolution Summary** | A text column (single or multiple lines), normally **Optional**. For example: `Replaced the power cable and confirmed the device starts.` |

**Check:** Open the Main form and confirm both columns are on it. If you added them, save and publish the form before testing. Reuse suitable columns in your training table rather than creating duplicates.

**Microsoft Learn:** [Column definitions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal); [Form configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms); [Supported column types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Step 3 - Design conditions, branches, and scope

**Scope** means where the rule runs. Pick it before choosing the action:

| Scope in the designer | Where it applies | Use in this lab |
|---|---|---|
| **Specific form** | Only the selected form | Start here. Make the summary required on **Main**. |
| **All Forms** | The table's model-driven forms, not the server | Use only if you want the same form behavior everywhere and can test each form. |
| **Table / Entity** | Dataverse server and supported model-driven forms | Use **Show Error Message** to reject invalid saves. Form-only actions do not become server validation. |

**The difference:** A form rule puts a red asterisk next to **Resolution Summary** and stops a blank save on that form. A table rule can also reject a supported save that doesn't go through the form. A red asterisk isn't proof the server will reject the save.

### Business rule designer tools

| What you see | What it does |
|---|---|
| **Components** tab | The toolbox. Drag a **Condition** or an action tile from here onto the canvas. A new rule already starts with one Condition tile. |
| **Condition** tile | Asks a question about the row. In **Properties**, choose the field and operator: for example, **Request Stage Equals Resolved**. For a second check, use **+ New** under **Rules**: **AND** means both checks must match; **OR** means at least one must match. |
| **✓ Yes** and **× No** | The two paths out of a condition. Put each action on the path where it should run. Leave a path empty when nothing should happen there. |
| **Properties → Apply** | Select a condition or action, fill in its settings, then apply those settings to the tile. **Apply** does not activate the rule. |
| **Business Rule (Text View)** | A read-only preview of the IF/THEN logic. Read it before you validate and save. |

[See the labeled designer screenshot](#/learn/dynamics-365-crm/business-rules-and-validation#b-set-the-name-scope-and-condition).

### Types of business rule actions

These are the available action types and what you'd use each for. The extra Northstar fields are examples; you don't need to add them for the lab.

| Action in Components | Use it to… | Northstar example | Where the action can run |
|---|---|---|---|
| **Set Field Value** | Write or replace a value. You can also clear a value with this action where supported. | Set **Priority** to **High** for safety-related requests, even if it was **Normal**. | Form; also server with **Entity** scope |
| **Set Default Value** | Fill an empty field without replacing an existing value. | Default **Priority** to **Normal** only if no priority is set. | Form; also server with **Entity** scope |
| **Show Error Message** | Block a save and explain what needs fixing. | “Enter a resolution summary before resolving this request.” | Form; also server with **Entity** scope |
| **Lock/Unlock** | Make a field read-only or editable on the form, subject to the user's permissions. | Lock the assigned **Request Reference** so it isn't edited by mistake. | Model-driven form only |
| **Set Visibility** | Show or hide a field on the form. | Show **Escalation Reason** only when escalation applies. | Model-driven form only |
| **Set Business Required** | Make a field required or optional on the form. | Require **Resolution Summary** when the stage is **Resolved**. | Model-driven form only |
| **Recommendation** | Show a lightbulb suggestion. A suggested field change is applied only if the user accepts it. | Suggest **High** priority and let the technician decide. | Model-driven form only |

**Quick choice:** Use **Default** to fill a blank, **Set Field Value** to overwrite, **Recommendation** to suggest, and **Show Error Message** to block. Hiding or locking a field does not secure its data.

[See how to configure each action in the illustrated gallery](#/learn/dynamics-365-crm/business-rules-and-validation/action-gallery).

### When business rules run (triggers)

There is **no Trigger tile or event dropdown** like in Power Automate. **Activation** turns the rule on. **Scope** controls where it can run. When the platform evaluates the rule, the **condition** decides which branch to follow. `Request Stage Equals Resolved` checks the current value; it does not mean “the stage just changed to Resolved.”

```flow-explorer
id: part12-rule-evaluation
title: When an active business rule is evaluated
expanded: true
cases:
  - label: Form opens (form load)
    steps:
      - label: Open an already Resolved request
        detail: Main loads with both fields present.
      - label: Evaluate the current stage
        detail: The condition is already true, even though no one changed the stage.
    outcome: The form marks Resolution Summary required as it opens.
  - label: Relevant field changes (on the form)
    steps:
      - label: Change Request Stage to Resolved
        detail: The user makes the edit on Main but has not saved yet.
      - label: Recheck the condition
        detail: The form follows the Yes branch immediately.
    outcome: The required indicator appears before you select Save.
  - label: Row is saved (Dataverse server)
    steps:
      - label: Create or update a request
        detail: A supported write can come from a form or another caller.
      - label: Evaluate the Entity-scoped rule
        detail: Dataverse checks whether the stage is Resolved and the summary is missing.
    outcome: The table rule can reject the write and return the error to the caller.
```

For form behavior, include **all** fields used by the condition and actions on that form. For server behavior, test the actual create or update path you need; opening a form alone doesn't test the server. Activating a rule does not scan or fix existing rows in bulk, and business rules do not run on a timer.

**Microsoft Learn:** [Action and scope comparison](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Dataverse rule limitations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Step 4 - Create the form guidance rule

### A. Open the rule designer

1. Go to [Power Apps](https://make.powerapps.com/) and select the approved practice environment.
2. Select **Solutions**, open your solution, then open the **Service Request** table.
3. Select **Business rules → Add business rule**. If that entry isn't visible, use **New → Customizations → Business rule** from the solution and confirm you're using the correct table.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Click path from the solution to a new business rule
    accDescr: Open the practice solution, choose the Service Request table, then choose Business rules and Add business rule.
    SOL["1. Your solution"] --> TABLE["2. Service Request"] --> RULES["3. Business rules<br/>Add business rule"]
```

You can also inspect rules from the Main form designer. **Show only active business rules** hides drafts; clear that checkbox if you're looking for a rule you've saved but haven't activated.

```screenshot-callouts
image: ../images/part12-learn-form-rules.png
title: Find rules on a form
caption: Microsoft Learn reference. BR2 is an example rule with All Forms scope. Check the status, scope, and included columns for your own rule.
labelsExpanded: true
railSide: right
callouts:
  - y: 187
    title: New business rule
    detail: This opens the designer from the Business rules pane.
  - y: 251
    title: Active-only filter
    detail: Clear this box to see saved rules that aren't active yet.
  - y: 284
    title: Scope
    detail: BR2 covers All Forms. Your first rule should cover Main only.
  - y: 370
    title: Referenced columns
    detail: Check that all columns the rule uses are included on this form.
```

### B. Set the name, scope, and condition

1. Name the rule **Resolution Summary Required - Form**. At **Scope**, choose the actual Main form by name.
2. Select the **Condition** tile that is already on the canvas. In **Properties**, choose **Field: Request Stage**, **Operator: Equals**, **Type: Value**, and **Value: Resolved**.
3. Select **Apply** in the Properties pane.

```screenshot-callouts
image: ../images/part12-learn-rule-designer.png
title: Find Scope and the condition settings
caption: Microsoft Learn shows an Account rule with example actions already in place. Use the labels to find the controls, not to copy the Account settings or actions.
labelsExpanded: true
railSide: right
callouts:
  - y: 34
    title: Scope menu
    detail: Pick the actual Main form for the form rule.
  - y: 267
    title: Properties
    detail: Select the purple Condition tile to edit the question in Properties.
  - y: 1207
    title: Field
    detail: Use Request Stage here, not the Account Name shown in the example.
  - y: 1343
    title: Operator
    detail: Choose Equals. In the settings below it, choose the value Resolved.
```

### C. Add what happens on Yes and No

From **Components**, drag **Set Business Required** twice: once to the **✓** branch and once to the **×** branch. Select each action to set its **Properties**, then select **Apply**.

| Drop the action here | Field | Set the requirement to |
|---|---|---|
| **✓ Yes** — Request Stage is Resolved | Resolution Summary | **Business Required** |
| **× No** — Request Stage is not Resolved | Resolution Summary | **Not Business Required (Optional)** |

```screenshot-callouts
image: ../images/part12-learn-rule-branch.png
title: Find the Yes and No drop targets
caption: Microsoft Learn demonstrates dragging Set Field Value. For this lesson, drag Set Business Required instead.
labelsExpanded: true
railSide: right
callouts:
  - y: 48
    title: Yes branch
    detail: Use the plus beside the check mark when the condition is true.
  - y: 97
    title: No branch
    detail: Use the plus below the X when the condition is false.
```

**Why set the No branch?** If the technician changes back to **In Progress**, the field should become optional again. This changes whether the field is required, not what it contains. Don't add a Clear action or override a requirement another rule must keep.

**Check:** The designer's **Business Rule (Text View)** should show one IF condition and different requirement levels on the two branches. Save and activate in [Step 6](#/learn/dynamics-365-crm/business-rules-and-validation#step-6-validate-save-activate-and-verify-lifecycle).

**Microsoft Learn:** [Create a model-driven form business rule](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form).

## Step 5 - Add supported table validation when required

Now imagine an approved integration sets **Request Stage** to **Resolved** without opening Main. It never sees the form's red asterisk. If that write also needs validation, create a **separate** business rule, **Resolved Request Validation - Table**.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: When Dataverse rejects an invalid request
    accDescr: Only if Request Stage is Resolved and Resolution Summary has no value, show an error and reject the save. Otherwise this rule does not block the save.
    WRITE["A caller tries to save a request"] --> BOTH{"Resolved AND<br/>no summary?"}
    BOTH -->|Yes| ERROR["Show Error Message<br/>Reject this save"]
    BOTH -->|No| PASS["No action<br/>This rule does not block the save"]
    classDef stop fill:#fce7e4,stroke:#b34e43,color:#812c24;
    classDef pass fill:#e4f4ed,stroke:#42917e,color:#185746;
    class ERROR stop
    class PASS pass
```

1. Set **Scope** to **Entity** (the table).
2. In the condition's **Properties**, set **Request Stage equals Resolved**. Under **Rules**, use **+ New** to add **Resolution Summary does not contain data**. Set **Rule Logic** to **AND** and select **Apply**. Both checks must be true.
3. On **✓ Yes**, add **Show Error Message**. Choose **Resolution Summary** as the field and enter `Enter a resolution summary before resolving this request.` Select **Apply**. Leave **× No** empty.

```screenshot-callouts
image: ../images/part12-learn-add-condition-clause.png
title: Add the second condition clause
caption: Microsoft Learn shows the Rules section for Account. Add a second clause to your Service Request condition, not a new condition tile.
labelsExpanded: true
railSide: right
callouts:
  - y: 157
    title: Add a clause
    detail: Select plus New to add the summary check. Join it with AND.
  - y: 281
    title: Choose the field
    detail: In the new clause choose Resolution Summary and check for no data.
```

**Check:** Use **AND**, not **OR**. An open request with a blank summary is allowed by this rule. A resolved request with a summary is also allowed. The error can be returned to a supported server caller; the form-only **Set Business Required** action cannot provide that server check.

**Microsoft Learn:** [Server and form action behavior](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Table business rules](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Step 6 - Validate, save, activate, and verify lifecycle

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Validate and activate a business rule
    accDescr: Validate and save in the designer. From the Business rules list, select the saved rule and activate it. Then reopen the app and test.
    V["1. Validate<br/>Check the rule"] --> S["2. Save<br/>Keep the definition"] --> A["3. Activate<br/>Turn it on"] --> T["4. Test<br/>Reopen the app"]
```

1. In the designer, select **Validate** and fix any reported issues. Then select **Save**.
2. Return to the table's **Business rules** list in the solution. Select the saved rule, choose **Activate**, and confirm it is **Active**. Saving alone doesn't turn it on.
3. Reopen the app and test. For this lab, activate and test the **form rule first**, then activate the **table rule** and repeat the applicable checks. This makes it easier to tell what each rule does.

**If it doesn't run:** Check that the rule is **Active**, the scope matches the form you opened, and both columns are on the published form. Review competing rules before changing anything. To edit an active rule, deactivate it first in the approved practice environment, then validate, save, and reactivate after editing.

**Microsoft Learn:** [Rule designer and activation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Dataverse rule lifecycle](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Step 7 - Test normal, negative, and alternate-entry behavior

Start with a test request in **In Progress** with no summary. On the Main form, change **Request Stage** to **Resolved** and try saving. Then type a summary and try again.

```flow-explorer
id: part12-summary-save
title: Practice example — same request, two save attempts
expanded: true
cases:
  - label: First try — blank summary
    steps:
      - label: Change to Resolved
        detail: Main marks Resolution Summary as required.
      - label: Try Save with no summary
        detail: The form stops the save while the required field is blank.
    outcome: The request isn't saved as Resolved.
  - label: Second try — summary entered
    steps:
      - label: Enter a summary
        detail: Replaced the power cable and confirmed the device starts.
      - label: Select Save again
        detail: The summary is present, so these rules no longer block the save.
    outcome: An otherwise valid save stores the stage and summary.
```

| Try on the Main form | Expected result |
|---|---|
| **Open** or **In Progress**, summary blank | The summary is optional; neither rule blocks an otherwise valid save. |
| **Resolved**, summary blank | The summary is required and the save is blocked. |
| **Resolved**, summary filled | An otherwise valid save succeeds. Reopen the row and check both values. |
| Switch back to **In Progress** after entering a summary | The asterisk goes away. The text stays. |

**Test the table rule separately:** From an approved non-form caller, try an otherwise valid update that sets **Resolved** with no summary. Expect the configured error and verify the row is unchanged. Retry with text and verify the stored values. A form test alone doesn't prove import, API, or grid behavior. Record what you actually tried; leave untested paths marked **Not tested**.

**One limit to remember:** “Does not contain data” checks for a missing value. Don't assume it rejects text made of spaces; test that separately if your requirement needs it. Editable grids and subgrids also have support limits.

**Microsoft Learn:** [Type and control limitations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule); [Scope and validation behavior](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Import entry points](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export).

## Step 8 - Complete the eight-item rule evidence pack

Keep a short record of what you built and tested:

1. The requirement in one sentence.
2. The actual table, columns, and form.
3. Each rule's name and scope.
4. The conditions and the Yes/No actions.
5. Whether each rule validated, saved, and was activated.
6. The four Main form checks and what actually happened.
7. The non-form checks, including anything **Not tested**.
8. Any open issues and who will check them. A permission error isn't evidence that the validation rule worked.

**Microsoft Learn:** [Business-rule actions and scopes](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Dataverse business rules](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Official references for this part

- [Model-driven form rule walkthrough and screenshot source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form)
- [Dataverse table rules, supported columns, and troubleshooting](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule)

**Remember:** Use the form rule to guide people filling in Main. Use a supported table error rule to protect the save where server validation is needed. Test each where it actually runs.

**Next:** [See all seven action settings](#/learn/dynamics-365-crm/business-rules-and-validation/action-gallery), then [practice choosing the right tool](#/learn/dynamics-365-crm/business-rules-and-validation/scenarios).
