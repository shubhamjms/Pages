---
title: 12 - Business rules and validation
summary: implement/test the approved form-guidance and table-error examples using actual supported fields, then complete the eight-item evidence pack with explicit coverage limitations.
type: chapter
level: beginner
updated: "2026-12-01"
draft: false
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

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Business rule conditions and supported actions
    RULE["Business rule"] --> CONDITION["Condition"]
    CONDITION -- Yes --> ACTION["Supported action"]
    CONDITION -- No --> ELSE["Else behavior"]
    ACTION --> RESULT["Values or validation"]
    ELSE --> RESULT
```

**Prerequisites:** Parts 09-11 and the project solution from Part 08.

**Planned topics:**

- **Mechanism choice:** business rules apply supported conditions and validation; Part 13 guides users through process stages; Part 14 automates background operations. Reserve code for requirements these mechanisms cannot satisfy.
- **Conditions and actions:** comparisons, multiple conditions, set/clear values, defaults, and validation messages.
- **Form behavior:** supported requirement-level changes, show/hide, enable/disable, and recommendations.
- **Scope and limitations:** table, all-form, and specific-form scope; client/server behavior, supported column types, and grid/control limitations. Do not assume every action runs through every entry point.
- **Lifecycle:** create inside the solution, validate, activate/deactivate, and test both condition branches.
- **Safety and troubleshooting:** hiding a column is not security; inspect missing form columns, inactive rules, scope mismatches, and conflicting logic.

## Start here

Business rules apply supported conditions and actions without requiring a script. This part separates **form guidance** from **table-level validation** so the visible form is not mistaken for a universal enforcement boundary.

Work only in the approved solution/table/form scope. Rule activation can affect real operations; test with synthetic records and approved personas, and review existing rules before changing anything.

## Step 1 - Choose the correct mechanism

| Need | Mechanism to consider | Boundary |
|---|---|---|
| Supported conditions, values, or validation | Business rule | Check action, scope, column, and control support |
| Guide users through stages | Business process flow, Part 13 | Stage guidance is not every background operation |
| Notifications, approvals, connected actions | Cloud flow, Part 14 | Flow execution is not form layout |
| Requirements beyond supported configuration | Justified supported code in later development parts | Do not add code before checking simpler mechanisms |

Authorization belongs to the Part 11 security model; a rule hiding/locking a control is not a replacement for row or column security.

**Expected result:** a justified business-rule requirement that fits supported actions and keeps process/automation/security concerns separate.

**Microsoft Learn:** [Dataverse business-rule capabilities](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule); [Form actions and scope](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form).

## Step 2 - Prepare actual fields and acceptance criteria

Do not assume the custom request table's system Status has a Resolved value. Inspect the actual schema/product lifecycle first.

For this **custom learning** example, reuse suitable existing fields or obtain approval to add:

| Field | Example definition | Role in the rule |
|---|---|---|
| Request Stage | Single Choice: Open, In Progress, Resolved | The example business state, not a business-process-flow stage |
| Resolution Summary | Supported text/multiline text, optional in the agreed base design | Required/validated when Request Stage is Resolved |

Include the referenced columns on the intended form and in the solution. If using a licensed standard case process instead, follow its actual supported state/field semantics rather than replacing it with this example.

Agree the rule: **a resolved request must have a summary; other states must not erase an existing summary**. Decide whether whitespace-only text is acceptable; a basic no-value check is not automatically a meaningful-text policy.

**Expected result:** actual supported columns, intended form, approved scope, and testable criteria—not invented status labels.

**Microsoft Learn:** [Column definitions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal); [Form configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms); [Supported rule types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Step 3 - Design conditions, branches, and scope

| Input | Intended rule behavior |
|---|---|
| Resolved and summary absent | Form requires the summary; validation rule returns an error |
| Resolved with a valid summary | These rules do not block the otherwise permitted valid save |
| Open/In Progress | Restore only the agreed form requirement level; preserve existing summary data |

| Scope | Meaning |
|---|---|
| Specific form | Apply supported client form behavior only to that form |
| All Forms | Apply supported form behavior across the table's forms |
| Table / Entity | Apply table-level and relevant form execution; client-only actions are not server-side enforcement |

Set/clear/default values, error messages, show/hide, enable/disable, requirement levels, and recommendations have different support. Do not use a form-only action as proof of API/import validation.

**Expected result:** explicit true/false branches and action scopes with no unintended clearing or weakening of existing requirements.

**Microsoft Learn:** [Action/scope comparison](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Dataverse rule limitations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Step 4 - Create the form-guidance rule

1. Open the approved solution/table's business-rule experience and create a meaningfully named rule, such as Resolution Summary Required - Form.
2. Set the scope to the intended main form, unless a wider tested scope is explicitly required.
3. Configure the condition **Request Stage equals Resolved**.
4. On the true branch, set Resolution Summary to the supported Business Required form requirement.
5. On the false branch, restore the agreed base requirement only if appropriate; do not downgrade a separately required field or clear entered text.
6. Apply properties and inspect the generated condition/action logic.

All referenced columns must be available in the intended form context. A rule that is inactive, scoped elsewhere, or missing fields does not become correct by hiding the failing control.

**Expected result:** a prepared form-guidance definition with explicit scope and safe branches, ready for Step 6 saving/activation, not a claim of universal validation.

**Microsoft Learn:** [Create a model-driven form business rule](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form).

## Step 5 - Add supported table validation when required

For the approved cross-entry-point requirement, create a separate clearly named rule, such as Resolved Request Validation - Table.

1. Set the intended Table/Entity scope.
2. Build the condition **Request Stage equals Resolved AND Resolution Summary does not contain data** using supported operators.
3. Add **Show Error Message**, associated with the appropriate field, with clear guidance such as "Enter a resolution summary before resolving this request."
4. Leave valid/nonmatching paths unchanged; do not fill an artificial summary just to make the save succeed.
5. Verify action/type support and actual enforcement through each required entry point.

The supported error action can return validation to server callers; form-only requirement/visibility actions are ignored server-side. Table scope affects the table across applications/callers, not just one named app.

Do not assume a null check rejects whitespace-only summaries, unsupported controls behave identically, or every business policy can be implemented by this rule. Record gaps and choose supported additional enforcement where required.

**Expected result:** a justified table-validation definition and a clear distinction between its error action and form-only guidance.

**Microsoft Learn:** [Server/form action behavior](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Table business rules](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Step 6 - Validate, save, activate, and verify lifecycle

Use **Validate** to check the definition, then **Save**. Activate the approved saved rule using the supported table/solution command; the current designer may require activation outside its editing window.

Refresh/reopen the actual intended app/form after the appropriate component changes are saved/published. Do not run environment-wide Publish all or deactivate unrelated rules as a blanket troubleshooting step.

Existing active rules must be deactivated before approved edits where required. Review conflicts and impact before reactivation; deactivation can remove validation for other users.

**Expected result:** actual saved/active state for the intended rules and form, with scope, conflicts, and deployment context documented.

**Microsoft Learn:** [Rule designer and activation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Dataverse rule lifecycle](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Step 7 - Test normal, negative, and alternate-entry behavior

| Test | Expected evidence |
|---|---|
| Open with no summary | These rules do not add a resolved-state error; other requirements still apply |
| Resolved with no summary | Save blocked with the expected guidance/error |
| Resolved with valid summary | Otherwise authorized/valid save succeeds and stored values match |
| Resolved changed back to another state | Agreed form requirement restored without erasing summary |
| Whitespace-only summary | Explicit policy tested; basic no-value logic is not assumed to reject it |
| Another form, import, or authorized API operation | Actual supported scope/enforcement verified per entry point |
| Grid/subgrid or unsupported column/control | Support limitations and real result recorded, not assumed equivalent |

Use genuine approved user access and synthetic data. A permission denial is not proof the business rule validated the input; a rule error is not proof the security model is correct.

Business rules do not support every type/control; for example, multiselect Choices and File columns are not suitable substitutes for this single-Choice/text example. Editable subgrids and dataset experiences have limitations.

Unavailable API/import tests stay unverified/Blocked as appropriate; do not claim all entry points are enforced based only on a form test. Keep sanitized expected/actual evidence and a clear owner for unresolved gaps.

**Expected result:** verified supported paths and explicit gaps, including both condition branches, blank/valid input, preserved data, and actual required entry points.

**Microsoft Learn:** [Type/control limitations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule); [Scope and validation behavior](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Import entry points](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export).

## Step 8 - Complete the eight-item rule evidence pack

1. Approved business requirement and configuration-versus-other-mechanism choice.
2. Actual table/columns/options and the intended form context.
3. Rule names, conditions, true/false actions, and scope.
4. Form-guidance versus table-validation responsibilities.
5. Actual validate/save/activate state and reviewed conflicts.
6. Normal/negative/reversal/whitespace results with expected and actual outcomes.
7. Form/import/API/grid coverage, limitations, and explicitly unverified tests.
8. Permissions distinction, sanitized evidence, open gaps/owners, and Ready/Blocked status.

**Expected result:** tested, appropriately scoped business behavior with no invented universal enforcement, data-clearing shortcut, or security claim based on a hidden control.

**Microsoft Learn:** [Business-rule actions/scopes](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Dataverse business rules](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

## Official references for this part

- [Dataverse table business rules](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule)
- [Model-driven form actions, scope, validation and activation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form)
- [Column creation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal)
- [Form configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms)
- [Import behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export)

**Practice goal:** implement/test the approved form-guidance and table-error examples using actual supported fields, then complete the eight-item evidence pack with explicit coverage limitations.

**Readiness check:** verify conditions/branches, blank/valid/reversal behavior and supported entry points as an approved user; separate field presentation, table validation and authorization. Preserve user data and report unsupported/unverified behavior instead of claiming universal enforcement.
