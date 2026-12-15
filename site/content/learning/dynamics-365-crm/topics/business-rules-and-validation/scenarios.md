---
title: Business rule scenarios and limitations
summary: Eight Northstar scenarios show when a business rule fits, when to configure a default without a condition, and when a different tool is needed.
updated: "2026-12-15"
---

## Choose the simplest tool that meets the requirement

Ask two questions: **What is the actual IF?** and **Where must the result happen?** The designer starts every business rule with a **Condition** tile. No condition usually means you want a plain column or form setting, not a business rule. There is also no timer or background automation tile.

```flow-explorer
id: part12-choose-a-rule
title: Three ways to choose the right tool
expanded: true
cases:
  - label: A real IF on the same row
    steps:
      - label: Check supported fields
        detail: Is this request Resolved and missing a summary?
      - label: Pick the right scope
        detail: Guide the form or reject the save with a supported table error.
    outcome: A business rule can fit.
  - label: No IF at all
    steps:
      - label: Identify the fixed setting
        detail: Every new request starts with Normal priority.
      - label: Configure it directly
        detail: Set the default choice on the Priority column.
    outcome: No business rule is needed.
  - label: The rule cannot see or do it
    steps:
      - label: Find what is missing
        detail: A timer, a related row, a prior value, or actual security.
      - label: Match the alternative to the need
        detail: Choose scheduled automation, a server validator, or Dataverse permissions.
    outcome: Don't force the requirement into a business rule.
```

The checks below describe **expected** results for fictional Northstar rows. They aren't test results from a live environment.

## Scenario 1 - Require a summary only on resolved requests

**Problem:** The technician should see that **Resolution Summary** is required. A supported integration save must not silently accept a resolved request with no summary.

**Answer:** Use **Set Business Required** on Main for the visible reminder, and a separate **Entity** rule with **Show Error Message** for the invalid save. The error condition is **Resolved AND no summary**. The form asterisk is not server validation.

**Try it:** Compare **In Progress + blank**, **Resolved + blank**, and **Resolved + text**. Test the supported non-form write separately.

## Scenario 2 - Set, default, or suggest a priority

**Problem:** A safety-related request may already have a **Normal** priority. Should Northstar overwrite it, fill only a blank, or ask?

**Answer:** Choose [Set Field Value](#/learn/dynamics-365-crm/business-rules-and-validation/action-gallery#set-field-value) if the policy really mandates **High**. Choose [Set Default Value](#/learn/dynamics-365-crm/business-rules-and-validation/action-gallery#set-default-value) if you must preserve an existing choice. Choose [Recommendation](#/learn/dynamics-365-crm/business-rules-and-validation/action-gallery#recommendation) if the technician decides.

**Try it:** Start with one blank priority and one set to **Normal**. For the recommendation, compare ignoring it with accepting it.

## Scenario 3 - No condition: start every new request at Normal

**Problem:** Every new request should start at **Normal** priority regardless of its category. There is no real **IF**.

**Answer:** Use the **Priority** Choice column's **Default choice** setting when configuring the column. Don't invent a dummy condition or put the same action on both branches. If a field should simply be read-only on Main all the time, configure the form control rather than using a rule.

**Try it:** Open a new row and check the default. Open an existing **High** row and confirm it is unchanged. A default is a starting value, not a bulk update or a rule that forces every save to **Normal**.

## Scenario 4 - Send an overdue reminder without a save

**Problem:** A request becomes overdue at 9 a.m., but nobody opens or edits it. Northstar still needs to send an email.

**Answer:** Use a **scheduled Power Automate cloud flow** to find overdue rows and send the reminder. A business rule does not wake up at a time or send mail.

**Try it:** Leave a past-due request untouched and run the schedule. Check that a closed request is skipped and repeated runs don't send the same reminder twice.

## Scenario 5 - Check a related row before accepting a save

**Problem:** When saving a request, Northstar must look up the linked customer's **current Contract Status** and reject the save if the contract is inactive.

**Answer:** Use a **synchronous Dataverse plug-in** for this cross-row save validation. A business rule can check the **Account lookup** on the request, such as whether it has a value. That is not the same as reading the latest **Contract Status** from the linked Account.

**Try it:** Open the request, change the linked account's contract to inactive in a separate session, and try saving the request. The validator must check the current account data, not what was visible when the form opened.

## Scenario 6 - Protect a sensitive field

**Problem:** Only supervisors should be able to read **Internal Cost**. Someone suggests using **Set Visibility** to hide it.

**Answer:** Use **Dataverse column-level security** for an eligible column, with appropriate table and row permissions. Hiding or locking a form control does not change data permissions.

**Try it:** Check with a supervisor and a standard technician using approved access paths. A hidden control alone is not a passing test.

## Scenario 7 - Use an unsupported condition column

**Problem:** **Services Requested** is a multi-select Choices column. If it contains **Electrical**, the maker wants a business rule to require **Site Notes**.

**Answer:** A business rule cannot use a **multi-select Choices** column as that condition. It's different from the **single Choice** column used in the lab. If the business genuinely tracks one yes/no flag, model that explicitly. If the requirement must check the actual selections without changing the data model, use form logic for guidance or a synchronous plug-in if it must block the save on the server.

**Try it:** Test no selections, **Electrical** alone, and **Electrical** together with another service.

## Scenario 8 - Check a transition, not just a current value

**Problem:** Require supervisor confirmation only when a request moves from **In Progress** to **Resolved**. Editing the phone number on an already resolved request must not ask for confirmation again.

**Answer:** If this is a server requirement, use a **synchronous Update plug-in** comparing the old stage with the effective new stage. A business rule condition of `Request Stage Equals Resolved` checks the current value; it does not mean the value **just changed**.

**Try it:** Compare an **In Progress → Resolved** save without confirmation with an edit that leaves an already **Resolved** row at **Resolved**. Only the transition should be blocked by this check.

## When a suitable form rule still does not run

Check that the rule is **Active**, that its scope includes that form, and that all referenced fields are on the published form. A working Main form is not proof that the same behavior works in a grid or an import. Editable subgrids don't support business rules; editable grid support varies. Test the actual entry point and record what you didn't test.

**References:** [Microsoft Learn: business-rule scope, column types, and grid limits](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule) · [Microsoft Learn: Choice defaults](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/custom-picklists) · [Course: column security](#/learn/dynamics-365-crm/security-and-administration) · [Course: scheduled automation](#/learn/dynamics-365-crm/power-automate-cloud-flows) · [Course: reading the old value](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/entity-images)
