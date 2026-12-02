---
title: 09 - Dataverse data modeling
summary: model the approved customer/contact/request/category scenario, verify the selected schema and relationships, and complete the eight-item evidence pack with a reconciled five-candidate sample.
type: chapter
level: beginner
updated: "2026-12-01"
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

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Dataverse data components
    DATA["Dataverse"] --> TABLES["Tables"]
    DATA --> COLUMNS["Columns"]
    DATA --> RECORDS["Records"]
    DATA --> LINKS["Relationships"]
```

**Prerequisites:** Part 08 and the project's business scenario.

**Planned topics:**

- **Tables**
  - Standard/custom tables, ownership, primary columns, and identifiers.
  - Alternate keys, display/schema names, and duplicate prevention.
- **Columns**
  - Text, numbers, currency, yes/no, date/time, files, and images.
  - Required values, defaults, choices, and lookup columns.
  - Formula, calculated, and rollup columns, including their limitations.
  - Date/time behavior and time zones.
- **Records**
  - Rows, values, ownership, and status.
  - Map sample-data imports, resolve lookup references, and reconcile accepted/rejected records.
  - Correct invalid values and inspect duplicates without introducing advanced migration tooling.
- **Relationships**
  - One-to-many, many-to-one, and many-to-many.
  - Lookup references, related records, and cascading behavior.

## Start here

Part 08 established the approved project solution and publisher. This part turns the fictional customer/request requirements into a **reviewed Dataverse data model**, then guides approved table/column work and a small sample-data check.

Actual configuration/import needs the appropriate table-edit and business-data permissions in the approved learning environment. Maker access alone is not proof of every required privilege. If access is missing, retain a design worksheet and mark the practical work Blocked; do not create resources elsewhere or broaden permissions.

Use synthetic data only. The examples are a custom learning app, not a replacement for licensed Dynamics application tables or processes.

## Step 1 - Review requirements and reuse appropriate tables

| Information | Proposed starting point | Decision to record |
|---|---|---|
| Customer organization | Existing Account table where appropriate | Reuse the approved standard customer concept |
| Customer person | Existing Contact table where appropriate | Relate the person to the appropriate customer |
| Service request | Justified custom Service Request table | Use a licensed standard case/work table instead if that is the agreed product scope |
| Request category | Reference Request Category table for this example | Use a simple Choice instead if categories need no separate business data |

Write down the business questions: who reported the request, which customer it concerns, its category/priority, who owns the work, and what information must be valid.

Keep requirements separate from implementation assumptions. Do not copy an entire customer profile into each request or create duplicate Account/Contact tables merely to follow a tutorial.

**Expected result:** a four-item information inventory with justified standard/custom choices and a clear project scope.

**Microsoft Learn:** [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction); [Table types and creation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal).

## Step 2 - Create only the approved custom tables in the project solution

Open the Part 08 unmanaged solution in the correct environment and confirm its publisher. Use the supported **New > Table** experience and available advanced properties; designer labels and supported features can vary.

| Table | Teaching schema example | Ownership/design intent |
|---|---|---|
| Service Request | `learn_ServiceRequest` | User/team-owned work, with a readable primary name such as Request Title |
| Request Category | `learn_RequestCategory` | Organization-owned reference data with a readable category name |

1. Agree the actual table display/plural names, schema/logical names, ownership, and primary-name design before saving.
2. Confirm the generated names use the approved publisher prefix, not an unintended default.
3. Create the approved custom tables; reuse Account/Contact rather than recreating them.
4. Reopen the definitions and record the actual names and ownership behavior.
5. Verify inclusion in the project solution.

Choose ordinary tables for this example; virtual, elastic, and custom activity tables need their own justification. Schema names and other structural choices can be constrained after creation, so do not assume they can be freely renamed or switched later.

Organization-owned reference data is not automatically unrestricted, read-only, or visible to everyone. Its permissions still need testing in the security lessons.

**Expected result:** the approved table definitions exist in the intended solution, or the practical task remains Blocked with a documented cause.

**Microsoft Learn:** [Create/edit tables and prerequisites](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal); [Create and work in a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution).

## Step 3 - Define and verify the request columns

Prepare a dictionary before using the table's **Columns > New column** experience. Reuse an appropriate existing/primary column instead of adding a duplicate.

| Column purpose | Type | Intended rule or check |
|---|---|---|
| Request title | Text / primary name | A meaningful title is required by the learning scenario |
| External request number | Text | A nonblank stable business identifier for the sample key |
| Description | Multiline text | Optional explanatory detail |
| Customer | Lookup to Account in this example | Resolve the intended customer record |
| Contact | Lookup to Contact | Verify the relevant person/customer relationship |
| Category | Lookup to Request Category | Resolve an approved category record |
| Priority | Choice | Low, Normal, High; default Normal if appropriate |
| Number of devices | Whole number | A valid count, with an agreed minimum/range |
| Follow-up time | Date and time | An agreed date/time behavior, not just a display format |
| On-site visit needed | Yes/No | A defined yes/no answer |
| Estimated cost | Currency | Appropriate currency/precision and optional-value handling |

Review display/technical names, type, length/range, requirement level, defaults, and descriptions before saving. Types and names generally cannot be changed freely afterward; do not delete/recreate data-bearing columns as an assumed fix.

Business-required and form behavior do not guarantee identical validation through every API/import path. Record the enforcement required and test the entry points actually used. Files/images and further columns should be added only when the scenario needs them.

**Expected result:** a verified column dictionary and actual definitions, including explicit validation assumptions rather than guessed defaults or duplicate fields.

**Microsoft Learn:** [Create/edit columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal); [Column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields).

## Step 4 - Configure choices and related-record references

| Lookup on Service Request | Referenced table | Relationship perspective |
|---|---|---|
| Customer | Account | Many requests can reference one account |
| Contact | Contact | Many requests can reference one contact |
| Category | Request Category | Many requests can reference one category |

1. Confirm the target table and intended meaning for each lookup.
2. Use the supported column/relationship editor to create the approved references.
3. Verify the request-to-parent N:1 and parent-to-requests 1:N perspectives.
4. Review the configured cascade/referential behavior for assign, share, reparent, and delete actions; do not assume safe behavior from the relationship name alone.
5. Define Priority as a local Choice or reuse an approved shared/global choice when reuse is justified.

Status/Status Reason are not replacements for a custom Priority choice. A separate N:N relationship is appropriate only for a real many-to-many requirement; it is not the same as a multiselect Choices column.

Some visual designers do not support every relationship type or context. Use the documented appropriate editor rather than forcing the layout, modifying unrelated tables, or deleting parent records to test cascades.

**Expected result:** three justified lookup relationships and a verified priority choice, with documented cascade assumptions and no destructive relationship tests.

**Microsoft Learn:** [Table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships); [Choice and lookup column types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields).

## Step 5 - Distinguish alternate keys from duplicate-detection rules

| Control | Purpose | Limitation to verify |
|---|---|---|
| Alternate key | Enforce/reference a defined unique business-column combination | Index activation, supported column/value constraints, and null-value behavior |
| Duplicate detection | Identify likely duplicates according to enabled/published rules | It is not a universal unique constraint or a substitute for every integration key |

For the example, an approved key on External Request Number can identify `LEARN-001` and `LEARN-002`. Use the table's **Keys > New key** experience where available and inspect the resulting status.

An alternate key is not immediately ready when saved: its supporting index is created asynchronously. Verify that it becomes Active before relying on it. Existing duplicates or unsuitable values can prevent successful activation.

Null key values do not provide the same uniqueness guarantee as populated values; required-value validation remains a separate consideration. If the key will be used in API URLs, review the documented character constraints instead of choosing arbitrary identifiers.

Run only the approved duplicate test and record the actual result. Do not remove unrelated keys/rules, clean up real customer data, or claim that all similar display names are prevented.

**Expected result:** a documented identity/duplicate strategy, active key where implemented, and verified repeated-identifier behavior.

**Microsoft Learn:** [Define keys in a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-portal); [Key constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity); [Duplicate-detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean).

## Step 6 - Choose derived values and date/time behavior deliberately

| Column behavior | Appropriate introductory use | What to check |
|---|---|---|
| Simple stored value | A user/integration supplies the value | Type, validation, and ownership of updates |
| Formula | Supported Power Fx calculation | Available types/functions, references, and limitations |
| Calculated | Supported configured calculation | Expression/data-type and related-column constraints |
| Rollup | Aggregate related records | Filters, supported relationships, refresh timing, and permissions |

Do not build every derived-column type just to demonstrate it. A count/report or simple stored value may satisfy the current requirement. Rollups are not guaranteed to refresh immediately after every related-record update.

| Date/time behavior | Meaning to decide |
|---|---|
| User Local | Represent an instant with user-local display behavior |
| Date Only | Represent the intended calendar date without a business time-of-day |
| Time Zone Independent | Preserve a date/time value without user-local conversion |

Date/time **format** and **behavior** are separate choices. For Follow-up time, decide whether users should see the same instant in their local zones and test that meaning with approved contexts. Do not silently accept an ambiguous date such as "next Friday" in an import file.

**Expected result:** justified derived-value and date/time decisions, with explicit tests/limitations for the selected options, not unnecessary extra calculations.

**Microsoft Learn:** [Formula columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns); [Calculated columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-calculated-fields); [Rollup columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields); [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field).

## Step 7 - Validate five candidates, import the approved subset, and reconcile

Prepare the approved customer/contact and two category records first, using existing synthetic records where available. Map lookups through actual record identities or a verified matching strategy; a repeated display name is not enough.

| Candidate | External number | Title | Customer/category | Pre-import decision |
|---|---|---|---|---|
| A | LEARN-001 | Device startup issue | Approved Contoso / Device Support | Valid candidate |
| B | LEARN-002 | Delivery follow-up | Approved Contoso / Delivery | Valid candidate |
| C | LEARN-003 |  | Approved Contoso / Device Support | Hold: missing required title |
| D | LEARN-004 | Customer check | Unresolved customer / Device Support | Hold: lookup cannot be resolved |
| E | LEARN-001 | Repeated request | Approved Contoso / Delivery | Hold: repeated identifier in this candidate batch |

These are teaching labels, not Dataverse GUIDs. Include the remaining required columns and resolved references in the actual sample file.

1. Validate all five candidates before import: two are suitable, three are held for specific reasons.
2. Use the approved supported Excel/CSV import experience for the existing table; check permissions, file/column mapping, lookup resolution, and insert/update behavior.
3. Do not enable preview import features or export real customer data simply to get a template.
4. Inspect actual job inserts, updates, errors, and the resulting records; compare against the pre-import baseline and verify relationships/values.
5. Rehearse the approved missing-value, invalid-choice, unresolved-lookup, and duplicate tests through the actual entry points used. A field accepted despite the business requirement is a validation gap, not a passed test.
6. Repeat only within approved scope and verify no unintended duplicate rows; an intentional upsert/update must be documented instead of mislabeled a rejected insert.

| Planned candidate outcome | Count | Evidence distinction |
|---|---|---|
| Prepared for approved import | 2 | Check actual insert/update outcomes and saved records |
| Held before import | 3 | Record missing-title, unresolved-lookup, and repeated-identifier reasons |
| Source candidates accounted for | 5 | Two prepared plus three held; actual import errors are reported separately |

Do not claim held candidates were rejected by Dataverse if they were never submitted. If either prepared row fails, reconcile that failure explicitly rather than reporting two successful records. Advanced migration/cutover tooling belongs to the delivery stage.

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

**Readiness check:** verify actual schema, ownership/names, columns, relationships, key activation and validation behavior; distinguish held candidates from actual import failures and inserts from updates. Do not mark unresolved access, mapping, duplicates, or business-validation gaps as success.
