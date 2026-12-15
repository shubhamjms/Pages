---
title: Business rule action gallery
summary: See the settings and expected result for each of the seven business rule actions, using the same Northstar Service Request.
updated: "2026-12-15"
---

## How to use the gallery

In the Business Rule Designer, open **Components**, drag an action onto the **✓ Yes** or **× No** branch, select its tile, and edit **Properties**. Select **Apply** to keep the settings. **Apply** does not activate the rule.

The seven images below are **labeled teaching illustrations**, not live Power Apps captures. They highlight what to look for; the exact layout and labels may vary. For the real UI, see the [labeled designer screenshot](#/learn/dynamics-365-crm/business-rules-and-validation#b-set-the-name-scope-and-condition). The Northstar examples are independent; don't activate all of them on the same table and expect them to work together.

## Set Field Value

**Example:** If the request is safety-related, set **Priority** to **High**. On the Yes branch, select **Priority** as the field and **High** as the value.

![Set Field Value properties illustration: Field = Priority, Type = Value, Value = High, then Apply.](../../images/part12-action-set-field-value.svg)

**Check:** A request with **Normal** priority can change to **High**. This is a write, not just a suggestion; only use it if overwriting an existing value is intended. The [real branch screenshot](#/learn/dynamics-365-crm/business-rules-and-validation#c-add-what-happens-on-yes-and-no) shows a **Set Field Value** tile being dragged onto the Yes branch.

## Set Default Value

**Example:** If the request is a standard request, default **Priority** to **Normal**. On the Yes branch, select the field **Priority** and the default **Normal**.

![Set Default Value properties illustration: Field = Priority, Default = Normal, then Apply.](../../images/part12-action-set-default-value.svg)

**Check:** Try two standard requests. A blank **Priority** gets **Normal**; a request already marked **High** stays **High**. If every new request should start at **Normal** with no condition, use a [column default instead](#/learn/dynamics-365-crm/business-rules-and-validation/scenarios#scenario-3-no-condition-start-every-new-request-at-normal).

## Show Error Message

**Example:** If **Request Stage is Resolved AND Resolution Summary is missing**, point the message at **Resolution Summary** and tell the person what to fix.

![Show Error Message properties illustration: Choose Resolution Summary and enter the message telling the user to add a summary before resolving.](../../images/part12-action-show-error-message.svg)

**Check:** An otherwise valid **Resolved** save without a summary fails. On the form, the person sees the message. With **Entity** scope, a supported server write can also return the error to its caller. See the [table validation lab](#/learn/dynamics-365-crm/business-rules-and-validation#step-5-add-supported-table-validation-when-required).

## Lock or unlock a field

**Example:** Lock **Request Reference** when the request is **Resolved**. Configure **Unlock** on the No branch if you want users with write permission to edit it again when the request reopens.

![Lock/Unlock properties illustration: Field = Request Reference, select Lock for the Yes branch, then Apply.](../../images/part12-action-lock-unlock.svg)

**Check:** The reference is read-only on this form when resolved. Locking the control does not remove permission to edit the column through other entry points.

## Set Visibility

**Example:** Show **Escalation Reason** when **Escalated** is Yes. Add the opposite action on the No branch so the field hides again if the user switches back.

![Set Visibility properties illustration: Field = Escalation Reason, Visibility = Yes to show it or No to hide it, then Apply.](../../images/part12-action-set-visibility.svg)

**Check:** Type a reason, switch escalation off, then switch it back on. The original text should still be there. Hiding it did not delete it or secure it.

## Set Business Required

**Example:** Set **Resolution Summary** to **Business Required** on the Yes branch of `Request Stage Equals Resolved`. Select **Not Business Required (Optional)** on the No branch for this normally optional field.

![Set Business Required properties illustration: Field = Resolution Summary, Requirement = Business Required. The form displays an asterisk.](../../images/part12-action-set-business-required.svg)

**Check:** The asterisk appears on **Resolved** and goes away on **In Progress** without clearing the summary. This is form behavior, not server enforcement.

## Recommendation

**Example:** On a safety-related request, suggest **High** priority instead of assigning it automatically. Set the recommendation field to **Priority** and give it a title and message. Open the tile's **Details** and set up the proposed **Set Field Value** action.

![Recommendation properties illustration: Choose Priority, enter a title and message, then use Details to propose setting Priority to High.](../../images/part12-action-recommendation.svg)

**Check:** The model-driven form shows a lightbulb. Ignoring it leaves the priority unchanged; accepting the recommendation applies the configured change. See Microsoft's [example of the recommendation on a form](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form#frequently-asked-questions-faq).

[Compare when to use each action, and when to choose a different tool →](#/learn/dynamics-365-crm/business-rules-and-validation/scenarios)
