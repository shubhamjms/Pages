---
title: 09 - Dataverse data modeling
summary: design Northstar's Service Request table, follow two requests to one Account, choose column settings and identifiers, and check five sample rows before import.
type: chapter
level: beginner
updated: "2026-12-07"
draft: false
legacyAnchors:
  start-here-9: start-here
  step-1-review-requirements-and-reuse-appropriate-tables: step-1-review-requirements-and-reuse-appropriate-tables
  step-2-create-only-the-approved-custom-tables-in-the-project-solution: step-2-create-only-the-approved-custom-tables-in-the-project-solution
  step-3-define-and-verify-the-request-columns: step-3-define-and-verify-the-request-columns
  step-4-configure-choices-and-related-record-references: step-4-configure-choices-and-related-record-references
  step-5-distinguish-alternate-keys-from-duplicate-detection-rules: step-5-distinguish-alternate-keys-from-duplicate-detection-rules
  step-6-choose-derived-values-and-datetime-behavior-deliberately: step-6-choose-derived-values-and-datetime-behavior-deliberately
  step-7-validate-five-candidates-import-the-approved-subset-and-reconcile: step-7-validate-five-candidates-import-the-approved-subset-and-reconcile
  step-8-produce-the-eight-item-data-model-evidence-pack: step-8-produce-the-eight-item-data-model-evidence-pack
  official-references-for-this-part-9: official-references-for-this-part
---

## Start here

Northstar has two separate requests for **Contoso Ltd**. Casey still owns **SR-001**, the laptop Wi-Fi issue. The call is complete, but the request is still **In progress**: non-sensitive error details are due at **11:00 on Day 5**. **SR-002**, the delivery follow-up, is **New**. How can we give the two requests their own owners, status, and history without copying the customer into each one?

**What you'll build on paper first:** a [column dictionary](./09-dataverse-data-modeling.md#service-request-column-dictionary), a [relationship diagram](./09-dataverse-data-modeling.md#follow-two-requests-to-one-account), a rule for [identifying each request](./09-dataverse-data-modeling.md#step-5-distinguish-alternate-keys-from-duplicate-detection-rules), and a [five-row validation check](./09-dataverse-data-modeling.md#check-the-five-candidates). Step 6 also shows how to [calculate a value for one request](./09-dataverse-data-modeling.md#calculated-estimated-minutes-on-one-request) and [count related requests on an Account](./09-dataverse-data-modeling.md#rollup-count-open-requests-on-an-account).

**Design walkthrough:** use the fictional records below and mark creation, key activation, and import **Not run**. The Part 07 tables in TEST ENV are separate training examples, not the Northstar project.

**Approved hands-on practice:** first confirm the environment, project solution, and publisher using the [Part 08 foundation record](./08-solutions-and-customization-foundations.md#step-8-complete-the-solution-foundation-record). The solution in the course is a proposal, not proof that one exists. Configuration and synthetic data import require their own permissions. If you intend to do the lab but lack approval or access, mark that work **Blocked** instead of trying it in a different environment.

## Step 1 - Review requirements and reuse appropriate tables

| Information | Proposed starting point | Decision to record |
|---|---|---|
| Customer organization | Reuse **Account** | Contoso Ltd is one customer record shared by both requests. |
| Customer person | Reuse **Contact** | Alex Taylor is the relevant person for SR-001. A person is not the same record as their organization. |
| Support work | Create **Service Request** for this custom learning app | Each request needs its own owner, status, and follow-up. In a real Dynamics 365 Customer Service project, check whether the standard **Case** table meets the need before building a custom one. |
| Request classification | Create **Request Category** for this example | Connectivity and Delivery can have their own handling notes. If all you need are fixed labels, use a **Choice** instead of a table. |

Write down the business questions: who reported the request, which customer it concerns, its category/priority, who owns the work, and what information must be valid.

Keep requirements separate from implementation assumptions. Do not copy an entire customer profile into each request or create duplicate Account/Contact tables merely to follow a tutorial.

**Expected result:** a four-item information inventory with justified standard/custom choices and a clear project scope.

**Microsoft Learn:** [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction); [Table types and creation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal).

## Step 2 - Create only the approved custom tables in the project solution

For approved hands-on work, open the Part 08 unmanaged project solution in the correct environment and confirm its publisher. Use **New > Table** and the available advanced properties; designer labels can vary.

| Table | Teaching schema example | Ownership/design intent |
|---|---|---|
| Service Request | `learn_ServiceRequest` | User/team-owned work, with a readable primary name such as Request Title |
| Request Category | `learn_RequestCategory` | Organization-owned reference data with a readable category name |

**Ownership answers “who owns this row?”** A Service Request can belong to a user like Casey or to an owner team. In this design, categories are shared reference data, not assigned work. Organization-owned does **not** mean everyone can read or edit those rows.

1. Agree the actual table display/plural names, schema/logical names, ownership, and primary-name design before saving.
2. Confirm the generated names use the approved publisher prefix, not an unintended default.
3. Create the approved custom tables; reuse Account/Contact rather than recreating them.
4. Reopen the definitions and record the actual names and ownership behavior.
5. Verify inclusion in the project solution.

Choose ordinary tables for this example; virtual, elastic, and custom activity tables need their own justification. Schema names and other structural choices can be constrained after creation, so do not assume they can be freely renamed or switched later.

**Expected result:** the approved table definitions exist in the intended solution, or the practical task remains Blocked with a documented cause.

**Microsoft Learn:** [Create/edit tables and prerequisites](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal); [Create and work in a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution).

## Step 3 - Define and verify the request columns

Prepare a dictionary before using **Columns > New column**. A dictionary records what each column means, its type, what's required, and an example. Configure the table's existing primary name as **Request Title** rather than adding a second title field.

### Service Request column dictionary

These are **proposed Northstar settings**, not Dataverse platform limits or values read from TEST ENV. For the maker property panes and the actual format limits, use the [Part 07 Columns reference](#/learn/dynamics-365-crm/application-components/columns#column-types-and-formats).

| Column | Dataverse type | Required in this design? | Proposed setting or rule | Example |
|---|---|---|---|---|
| Request Title | Text (primary name) | Yes | Maximum **100 characters**; use a readable title. Titles need not be unique. | Laptop Wi-Fi issue |
| External Request Number | Text | Yes | Maximum **30 characters**; stable, supplied by the source. Use it for the alternate key in Step 5. | `SR-001` |
| Description | Multiline text | No | Maximum **2,000 characters**; include only useful, non-sensitive details. | One laptop loses Wi-Fi |
| Customer | Lookup → Account | Yes | Select the Account row; this is not text or the polymorphic **Customer** data type. | Contoso Ltd |
| Contact | Lookup → Contact | No | When filled, confirm the person belongs with the selected customer. The lookup alone doesn't check that. | Alex Taylor |
| Category | Lookup → Request Category | Yes | Select an existing category row. | Connectivity |
| Priority | Single-select Choice | Yes | Local choice: Low, Normal, High. Proposed default: **Normal**; test each entry path. | High |
| Number of Devices | Whole number | No | Minimum **1**, maximum **1,000** when supplied. Leave it blank if unknown. | 1 |
| Follow-up Time | Date and time | No | **User Local** behavior: the same deadline appears in each viewer's time zone. | Day 5, 11:00 in the team's time zone |
| On-site Visit Needed | Yes/No | No manual entry required | Proposed default: **No** (no visit planned yet). | No |
| Estimated Cost | Currency | No | Use the row's transaction currency and **2 decimal places** for this exercise. Blank means not estimated; zero is an estimate. | Blank for SR-001 |

**Reuse the built-in columns.** Keep Owner, Status, and Status Reason rather than adding text fields for them. The learning app's labels **New** and **In progress** describe work state; if needed and approved, plan them as Status Reasons under **Active**. **Priority** is separate: a request can be both **High** priority and **In progress**.

Review display/technical names, type, length/range, requirement level, defaults, and descriptions before saving. Types and names generally cannot be changed freely afterward; do not delete/recreate data-bearing columns as an assumed fix.

**Required on a form doesn't prove required everywhere.** Test the import or API path as well as the model-driven form. For example, the import worksheet must catch a blank Request Title even if the form normally prevents a user from saving one. Files/images and further columns should be added only when the scenario needs them.

**Expected result:** a verified column dictionary and actual definitions, including explicit validation assumptions rather than guessed defaults or duplicate fields.

**Microsoft Learn:** [Create/edit columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal); [Column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields).

## Step 4 - Configure choices and related-record references

### Follow two requests to one Account

![SR-001 and SR-002 each have their own Customer lookup. Both lookups point to the same Contoso Ltd Account row.](../images/part09-account-request-relationship.svg)\
*Fictional Northstar model, not a maker portal screenshot. Select the diagram to zoom in.*

**Read the diagram:**

- **SR-001 (Laptop Wi-Fi issue):** its Customer lookup points to the Contoso Ltd Account.
- **SR-002 (Delivery follow-up):** its Customer lookup points to that **same Account row**, not a second row named Contoso Ltd.
- On a request, you follow **one** Customer lookup. From the Account, you can find **many** related requests. These are two ways of reading the same relationship, not two relationships to create.

**Why not type “Contoso Ltd” into both requests?** A lookup refers to a specific row, not its display label. If the Account is renamed, both requests still point to the same row. They keep their own titles, priorities, and work history.

| Lookup on Service Request | Referenced table | Relationship perspective |
|---|---|---|
| Customer | Account | Many requests can reference one account. Both sample requests point to Contoso Ltd. |
| Contact | Contact | Many requests can reference one contact. SR-001 points to Alex Taylor. |
| Category | Request Category | Many requests can reference one category. SR-001 uses Connectivity; SR-002 uses Delivery. |

1. Confirm the target table and intended meaning for each lookup.
2. Use the supported column/relationship editor to create the approved references.
3. Verify the request-to-parent **N:1** (many-to-one) and parent-to-requests **1:N** (one-to-many) views.
4. Review how assign, share, reparent, and delete behavior can affect related records. For example, the proposed Customer relationship should **restrict Account deletion while requests still reference it**, not delete support history along with the Account. Verify the setting without deleting rows.
5. Define Priority as a local Choice or reuse an approved shared/global choice when reuse is justified.

One Customer lookup can't hold two Accounts for the same request. If a different requirement really needs multiple related rows on **both** sides, consider an N:N relationship or an explicit link table; a multiselect **Choices** column stores selections, not links to rows. See [Part 07: Records and relationships](#/learn/dynamics-365-crm/application-components/records-and-relationships#worked-settings-example).

Some visual designers do not support every relationship type or context. Use the documented appropriate editor rather than forcing the layout, modifying unrelated tables, or deleting parent records to test cascades.

**Expected result:** three justified lookup relationships and a verified priority choice, with documented cascade assumptions and no destructive relationship tests.

**Microsoft Learn:** [Table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships); [Choice and lookup column types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields).

## Step 5 - Distinguish alternate keys from duplicate-detection rules

| What you're looking at | SR-001 example | What it does |
|---|---|---|
| Dataverse row ID (primary key) | A GUID on the saved Service Request row | Identifies the actual Dataverse row. SR-002 has a different GUID. |
| Primary name (Request Title) | Laptop Wi-Fi issue | Helps a person recognize the request. Another request could have the same title. |
| External Request Number | `SR-001` | The readable business reference supplied by the source. Text alone doesn't make it unique. |
| Alternate key on External Request Number | A key definition using that text column | Once **Active**, enforces uniqueness for populated values and lets a supported integration find a row by that value. It adds a second way to identify a row, not a second copy of it. |
| Duplicate-detection rule | A rule that might flag similar requests | Flags possible matches where the rule and entry path support detection. It does not give `SR-001` a unique constraint. |

For approved hands-on work, open the table's **Keys > New key**, select **External Request Number**, and check the key status after saving.

An alternate key is not immediately ready when saved: its supporting index is created asynchronously. Verify that it becomes Active before relying on it. Existing duplicates or unsuitable values can prevent successful activation.

Null key values do not provide the same uniqueness guarantee as populated values; required-value validation remains a separate consideration. If the key will be used in API URLs, review the documented character constraints instead of choosing arbitrary identifiers.

Run only the approved duplicate test and record the actual result. Do not remove unrelated keys/rules, clean up real customer data, or claim that all similar display names are prevented.

**Expected result:** a documented identity/duplicate strategy, active key where implemented, and verified repeated-identifier behavior.

**Microsoft Learn:** [Define keys in a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-portal); [Key constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity); [Duplicate-detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean).

## Step 6 - Choose derived values and date/time behavior deliberately

| Column | Use it when | When the value changes |
|---|---|---|
| Simple | Someone enters a value, such as Number of Devices. | When a user or integration saves the input. |
| Formula (Power Fx) | A new rule needs a computed value and the Formula column supports the types and functions involved. | When Dataverse retrieves the value. |
| Calculated | An existing app uses the **Condition / Action** editor, or a supported rule needs **Calculated** behavior. | When Dataverse retrieves the value; it doesn't wait for a rollup job. |
| Rollup | A parent row needs a summary of multiple related rows, such as a count. | When a background job recalculates it or an authorized user recalculates it online. |

These are optional **paper examples**, not new requirements for the Step 3 dictionary or Step 7 import. Neither output was created in TEST ENV. If a view or report already answers the question, you may not need another column.

```column-formats
id: request-calculated-and-rollup
title: One request vs. many related requests
examples:
  - name: "Calculated: Service Request"
    setting: "SR-001: 1 device × 30 minutes"
    value: "Estimated Work Minutes: 30"
    note: "Calculate from the inputs on SR-001."
    kind: result
  - name: "Rollup: Account"
    setting: "Contoso Ltd: count active related requests"
    value: "Open Request Count: 2"
    note: "Count SR-001 and SR-002 after recalculation."
    kind: result
```

### Calculated: estimated minutes on one request

Suppose Northstar uses **30 minutes per device** as a rough estimate. On **SR-001**, **Number of Devices = 1**, so **Estimated Work Minutes = 30**. This is not actual time spent or the follow-up deadline.

1. In an approved solution, open **Service Request → Columns → New column**. Select **Whole Number**, set **Behavior → Calculated**, and use **Save and edit**. Open the saved column's **Edit** link if the rule editor doesn't open. Don't change the existing input column.
2. In **Condition**, check that **Number of Devices** contains a value. In **Action**, multiply that input by `30`. Select the actual column from the editor rather than pasting the display label as code. Leave the result unset when the input is missing, then **Save and Close**.
3. Verify the result by retrieving the saved row again. Don't expect it to update as a user types unsaved values into the form.

| Input to test | Expected Estimated Work Minutes | Why |
|---|---:|---|
| 1 device on SR-001 | 30 | `1 × 30` |
| 3 devices in a separate test | 90 | `3 × 30` |
| Device count unknown | Blank | Unknown is not zero minutes. |

**Calculated isn't the same as Formula.** Formula uses a Power Fx expression, not this Condition / Action editor. Check Formula first for new derivations, but check types and blank handling before copying a rule: Power Fx Formula can treat a blank numeric input as zero in intermediate arithmetic. Test the blank case explicitly. A classic calculated column can use a supported parent lookup, but it can't loop through and count child rows. See [column limits in Part 07](#/learn/dynamics-365-crm/application-components/columns#calculated-and-generated-values).

### Rollup: count open requests on an Account

Create **Open Request Count** on **Account**, not on Service Request. In this example, “open” means the request's built-in **Status is Active**. **New** and **In progress** are Status Reasons under Active, so both count. Priority and the completed phone call don't affect this filter.

| Editor setting | Northstar example |
|---|---|
| Data type and behavior | **Whole Number → Rollup**. Open the rollup definition after saving the column. |
| Source table | **Account**; no account hierarchy. |
| Related table | **Service Request** via its **Customer** lookup to Account. Select that specific 1:N relationship. |
| Related-row filter | **Status = Active**. Do not filter to just the In progress Status Reason. |
| Aggregation | **COUNT** matching request rows. **SUM** would add up a numeric column instead, such as Number of Devices. |

**Expected after recalculation:** Contoso Ltd shows **2** because SR-001 and SR-002 are both linked and active. If SR-002 were closed in a separate test, Contoso could still show **2** immediately after saving. After a successful recalculation it should show **1**. A request for a different Account doesn't count. The Northstar story itself still has both requests open.

#### When a rollup looks wrong

- **Check the last calculated time.** The initial bulk job is scheduled for **12 hours** after creating or updating the rollup by default. The incremental job has a default minimum recurrence of **one hour**. These are job settings, not guarantees that a just-saved change appears by a particular time.
- **Compare the filter and relationship.** The rollup uses its configured relationship and conditions, not the view or subgrid you're looking at. This example counts a direct **1:N** relationship; native rollups don't aggregate through an **N:N** relationship.
- **Recalculate only when allowed.** On a supported online form, the rollup's calculator control offers **Recalculate**. You need Write privileges on the parent table and Write access to that parent row. Developers can check the rollup's companion `_date` and `_state` columns to distinguish “not yet calculated” from a stale value or calculation error.
- **Check who can see the result.** Rollups run in the system user context. A user who can see the rollup may see a count that includes requests they can't open. Review access to the output. Don't use a possibly stale rollup to block a save or enforce a real-time limit.

### Pick the right date and time behavior

| Date/time behavior | Meaning to decide |
|---|---|
| User Local | Represent an instant with user-local display behavior |
| Date Only | Represent the intended calendar date without a business time-of-day |
| Time Zone Independent | Preserve a date/time value without user-local conversion |

Date/time **format** and **behavior** are separate choices. For Follow-up time, decide whether users should see the same instant in their local zones and test that meaning with approved contexts. Do not silently accept an ambiguous date such as "next Friday" in an import file.

**Northstar's choice:** store Follow-up Time as a simple **User Local** value because Casey is setting a real deadline. If the team's Day 5 clock is **UTC+05:30**, **11:00** and **05:30 UTC** on that date represent the same instant. Use an actual date and the time zone/format required by your import path; “Day 5” is only a story label.

**Expected result:** justified derived-value and date/time decisions, with explicit tests/limitations for the selected options, not unnecessary extra calculations.

**Microsoft Learn:** [Formula columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns); [Calculated columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-calculated-fields); [Rollup columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields); [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field).

## Step 7 - Validate five candidates, import the approved subset, and reconcile

### Check the five candidates

For this paper check, assume the synthetic Contoso Ltd Account, Alex Taylor Contact, and Connectivity and Delivery categories each have one verified match. A display name alone is not proof of a match. Treat A as the intended SR-001 and E as a duplicate only because that is known for this exercise. With real data, confirm the intended row with the source owner instead of keeping whichever row came first.

| Candidate | External number | Title | Customer / Category | Priority | Pre-import decision |
|---|---|---|---|---|---|
| A | `SR-001` | Laptop Wi-Fi issue | Contoso Ltd / Connectivity | High | Prepare for import |
| B | `SR-002` | Delivery follow-up | Contoso Ltd / Delivery | Normal | Prepare for import |
| C | `SR-003` | Blank | Contoso Ltd / Connectivity | Normal | Hold: missing required title |
| D | `SR-004` | Customer check | No verified Account / Connectivity | Normal | Hold: Customer lookup cannot be resolved |
| E | `SR-001` | Repeated request | Contoso Ltd / Delivery | Normal | Hold: repeated external number in this batch |

Map Alex Taylor to A's optional Contact lookup. Leave B's Contact blank for this exercise.

### Verify the rows after an approved import

1. Before sending A and B, check the destination for those external numbers and record whether you intend **inserts** or **updates**. Map lookups to verified row identities using the matching method supported by the chosen Excel/CSV import tool. Do not export real customer data to get a template.
2. Check the actual job counts for inserts, updates, and errors. Open SR-001 and SR-002: verify they have **different request row IDs but the same Customer row ID**. Check that their categories differ and that SR-001's Contact points to Alex while SR-002's is blank.
3. Test the required-value, invalid-choice, unresolved-lookup, and duplicate cases separately through the approved entry paths. A row that bypasses a rule is a validation gap. If an approved integration uses upsert (create or update), a repeated key can intentionally update the same row; don't report that as a rejected insert.

| Planned candidate outcome | Count | Evidence distinction |
|---|---|---|
| Prepared for approved import | 2 | Check actual insert/update outcomes and saved records |
| Held before import | 3 | Record missing-title, unresolved-lookup, and repeated-identifier reasons |
| Source candidates accounted for | 5 | Two prepared plus three held; actual import errors are reported separately |

**Paper walkthrough result:** two prepared, three held, **import Not run**. Held rows were never submitted and aren't Dataverse errors. If a prepared row fails in an approved run, record that real error separately instead of reporting two successful records.

**Expected result:** every candidate is accounted for, actual job results and saved data are reconciled, and invalid/repeated inputs have documented behavior without silent failure or duplicate work.

**Microsoft Learn:** [Excel/CSV import and mapping](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Roles and data privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

## Step 8 - Produce the eight-item data-model evidence pack

Record **eight items**:

1. Approved environment, solution, publisher, and actual customization/data-access scope.
2. Standard/custom table decisions and actual names, ownership, and primary-name definitions.
3. Verified column dictionary, including types, requirement/default choices, and actual technical names.
4. Lookup/choice definitions, relationship perspectives, and reviewed cascade behavior.
5. Key status, duplicate strategy, and nonblank repeated-identifier test results.
6. Selected derived/date-time decisions and tests or explicitly deferred optional features.
7. Five-candidate accounting, actual import inserts/updates/errors, and saved-value/relationship reconciliation.
8. Expected/actual validation results, unresolved issues/owners, and Ready or Blocked status.

Concept-only designs must be labeled as proposals, not created schemas or completed imports. Missing access, failed key activation, unresolved mappings, or unmet required validation stays explicitly Blocked or an open acceptance issue.

**Expected result:** a reviewed, verified learning data model and evidence pack ready for app configuration, without production work, destructive cleanup, broad publishing, or invented success.

**Microsoft Learn:** [Create and review tables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal); [Relationship guidance](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships); [Import verification](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export).

## Questions and answers

#### Can two requests have the same title?

Yes. The title is a label. Dataverse gives each saved row a distinct GUID. In this design, the active alternate key prevents two rows from using the same populated External Request Number.

#### Why does the Customer lookup show a name if it stores a reference?

The person using the form sees **Contoso Ltd** as a readable label. The lookup refers to the specific Account row behind the label. Two Accounts with identical names still have different row IDs.

#### Did Dataverse reject the three held candidates?

No. The worksheet held those rows before submission. Only an attempted import can produce an import error.

## Official references for this part

- [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction)
- [Create/edit Dataverse tables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal)
- [Create and work in a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution)
- [Create/edit columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal)
- [Column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)
- [Table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Alternate-key creation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-portal)
- [Alternate-key constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity)
- [Duplicate detection](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean)
- [Formula columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns)
- [Calculated columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-calculated-fields)
- [Rollup columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields)
- [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field)
- [Excel/CSV import](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export)
- [Dataverse privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)

**Practice goal:** model the approved customer/contact/request/category scenario, verify the selected schema and relationships, and complete the eight-item evidence pack with a reconciled five-candidate sample.

**Readiness check:** explain why two requests need two row IDs but can share one Customer lookup target. Before a hands-on app build, verify the actual schema, key status, and any outstanding import or validation issues. Carry the model into [Part 10 — Model-driven application configuration](./10-model-driven-application-configuration.md#start-here).
