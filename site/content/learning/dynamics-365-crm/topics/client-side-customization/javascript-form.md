---
title: "JavaScript form lab: first handler and reminder"
summary: Connect a JavaScript web resource to OnLoad and OnChange, then verify the reminder without any record write.
updated: "2026-12-11"
---

## Before the lab

Start here after the [namespace guide](#/learn/dynamics-365-crm/client-side-customization/javascript-web-resources) and [Form events and handler registration](#/learn/dynamics-365-crm/client-side-customization/form-events). Read and test the code locally first. Upload, register, publish and open an approved practice form only with the appropriate environment approval.

**Scenario:** Casey should see a reminder when setting a Service Request to **Resolved** without a **Resolution Summary**. First prove that the form can call your JavaScript. Then add the reminder and check both when it appears and when it clears.

All three labs use `NorthstarTraining.<Module>.<Handler>`. `clientHello.js` owns `FormHello`; `requestGuidance.js` owns `RequestGuidance`. Each file reuses the `NorthstarTraining` parent, so loading one does not erase the other. Register only the public handler, not a private helper.

```flow-explorer
id: reminder-path
title: Predict the notification before running the lab
expanded: true
cases:
  - label: Open the form with the first handler
    steps:
      - { label: Form opens, detail: OnLoad calls NorthstarTraining.FormHello.onLoad. }
      - { label: Handler, detail: Get the form and show its INFO notification. }
    outcome: The message proves the wiring worked. No custom columns are needed.
  - label: Choose Resolved with a blank summary
    steps:
      - { label: Stage changes, detail: OnChange calls NorthstarTraining.RequestGuidance.refresh. }
      - { label: Check both fields, detail: Resolved plus blank summary requires a reminder. }
      - { label: Form UI, detail: Show one owned warning. }
    outcome: The warning guides Casey. The handler neither saves nor blocks Save.
  - label: Type a summary and leave the field
    steps:
      - { label: Summary changes, detail: Its OnChange calls the same refresh function. }
      - { label: Clear your warning, detail: Recheck the two current values. }
    outcome: The summary is no longer blank, so no new warning is shown.
  - label: Run on a form missing a required column
    steps:
      - { label: Handler runs, detail: Look up Request Stage and Resolution Summary by logical name. }
      - { label: Stop the rule, detail: Show a setup error instead of treating the missing column as blank. }
    outcome: Check the form and its mappings. A setup error is not a resolution warning.
```

## First JavaScript web resource

**Step 1: prove the wiring.** Save this as `clientHello.js`. It uses no lookup, custom schema, or Web API call.

```javascript clientHello.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.FormHello = {
  onLoad: function (executionContext) {
    if (!executionContext || typeof executionContext.getFormContext !== "function") {
      throw new Error("Enable Pass execution context as first parameter.");
    }
    const form = executionContext.getFormContext();
    const id = "learning.client.hello";
    form.ui.clearFormNotification(id);
    const shown = form.ui.setFormNotification(
      "My JavaScript ran when this form opened.", "INFO", id);
    if (!shown) throw new Error("The learning message could not be displayed.");
  }
};
```

1. [Upload and publish](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource) `clientHello.js` as **Script (JScript)**. On the approved practice Main form, use **Form libraries → Add library**.
2. Under **Events → On Load**, register `NorthstarTraining.FormHello.onLoad` without `()`. Select **Pass execution context as first parameter**. The handler uses that argument to get the current form.
3. Save and publish the form, then open it from the actual app. Expect **My JavaScript ran when this form opened.** Repeat the test; the same notification ID keeps the message from accumulating.
4. Remove the practice handler and republish the form before adding the reminder. The message proves the wiring; it is not part of the final app.

If the message is missing, check the library, exact dotted function name, and context checkbox before adding business logic.

## Write the resolution reminder

**Step 2: turn the requirement into code.** Save the suggested solution as `requestGuidance.js`. Reuse the custom **Request Stage** Choice and **Resolution Summary** text column from Part 12, not system Status, Status Reason, or a business process flow stage.

1. **Map the inputs.** Replace the two logical-name placeholders and `resolvedValue` with verified values from the practice solution. A Choice returns its stored number, not the word `Resolved`.
2. **Make one decision.** `needsSummary` returns `true` only when the stage is Resolved **and** the summary is null, empty, or spaces only. Keep this helper private.
3. **Apply the result.** `refresh` reads both fields, clears only its own previous message, and shows a warning if needed. A missing column or bad mapping gets a setup error instead.

```javascript requestGuidance.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.RequestGuidance = (function () {
  "use strict";
  const stageColumn = "REPLACE_REQUEST_STAGE_LOGICAL_NAME";
  const summaryColumn = "REPLACE_RESOLUTION_SUMMARY_LOGICAL_NAME";
  const resolvedValue = null;
  const notificationId = "learning.request.resolution";

  function needsSummary(stage, summary, resolved) {
    if (!Number.isInteger(resolved)) {
      throw new TypeError("Configure the numeric Resolved option.");
    }
    if (stage !== null && !Number.isInteger(stage)) {
      throw new TypeError("Request Stage must be a single Choice value.");
    }
    if (summary !== null && typeof summary !== "string") {
      throw new TypeError("Resolution Summary must be text.");
    }
    return stage === resolved && (summary === null || summary.trim() === "");
  }

  function notify(form, text, level) {
    if (level === "ERROR") console.error("LEARN-GUIDANCE: " + text);
    if (!form.ui.setFormNotification(text, level, notificationId)) {
      throw new Error("The learning form notification could not be displayed.");
    }
  }

  function refresh(executionContext) {
    if (!executionContext ||
        typeof executionContext.getFormContext !== "function") {
      throw new Error("Register refresh with execution context as first parameter.");
    }
    const form = executionContext.getFormContext();
    form.ui.clearFormNotification(notificationId);
    const stage = form.getAttribute(stageColumn);
    const summary = form.getAttribute(summaryColumn);
    if (!stage || !summary) {
      notify(form, "Learning guidance setup is incomplete: verify both form columns.", "ERROR");
      return;
    }
    const stageValue = stage.getValue();
    const summaryValue = summary.getValue();
    let missing;
    try {
      missing = needsSummary(stageValue, summaryValue, resolvedValue);
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      notify(form, error.message, "ERROR");
      return;
    }
    if (missing) {
      notify(form, "Add a resolution summary before completing this request. This is a reminder, not save validation.", "WARNING");
    }
  }

  return { refresh };
})();
```

The IIFE returns only `refresh`, so `needsSummary` and `notify` are not exposed as event handlers. Once Casey types a summary and leaves the field, the same `refresh` handler runs again and clears its warning.

`formContext.ui.setFormNotification` is form-level feedback. It is **not** the control-level `setNotification` method, which can block form saving. Do not substitute the latter and accidentally create a hidden/unfixable validation error. This handler neither sets required levels nor saves, changes values, calls data APIs, or cancels an event.

**Expected result:** an explainable, locally tested reminder whose configuration errors are visible and whose valid behavior is strictly advisory.

**Microsoft Learn:** [Form notifications](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/setformnotification); [Clear a form notification](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/clearformnotification); [Control notification/save-blocking distinction](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/controls/setnotification).

## Register the form handlers

**Step 3: wire one handler to three events.** Perform these actions only in the approved learning environment:

1. In the project solution, create or update the JavaScript web resource from the reviewed local source; verify its actual name, type, content, and dependencies.
2. Save/publish that resource with approval. In the solution, open **Tables → Service Request → Forms**, choose the intended **Main** form, then open **Form libraries → Add library**. Search for the uploaded resource, verify the full Name, select its row, and select **Add**. Use the [library screenshot in the web-resource guide](#/learn/dynamics-365-crm/client-side-customization/web-resources#javascript-used-by-a-form-or-command) to locate these controls.
3. For OnLoad, select the form and open the **Events** tab; for each OnChange, select that column on the form and open its **Events** tab. Use the three registrations below. Enable each one and enter the function name **without parentheses**.
4. Save and publish the intended form and any affected app components. Verify the behavior in the correct app and form as the approved non-admin learner.

| Registration | Function | Required argument |
|---|---|---|
| Form OnLoad | `NorthstarTraining.RequestGuidance.refresh` | Pass execution context as first parameter |
| Actual Request Stage column OnChange | `NorthstarTraining.RequestGuidance.refresh` | Pass execution context as first parameter |
| Actual Resolution Summary column OnChange | `NorthstarTraining.RequestGuidance.refresh` | Pass execution context as first parameter |

Use only these three registrations; do not add the same handlers in code or register the reminder on OnSave. If you already installed an earlier version of the lab, update its existing registrations to the new dotted name rather than adding duplicates.

### Test the reminder in the running app

**Step 4: verify both sides of the rule.** Check the warning appears **and** clears when either field no longer meets the condition.

| Try this on the approved test form | Expect |
|---|---|
| Open a Resolved practice row with a blank summary, if such an approved fixture exists. | OnLoad shows the warning. A fixture is not required if you can reproduce using unsaved edits. |
| Set the stage to Resolved with the summary empty, then leave the changed control. | One warning. Neither form value is changed by the code. |
| Type `Replaced the Wi-Fi adapter.` and leave the summary control. | The warning clears without saving the record. |
| Remove the test text while still Resolved, then change the stage back. | The warning reappears when the text is removed and clears when the stage is no longer Resolved. |

Use a **new, unsaved request** for the field-change checks. Do not select Save; if prompted on leaving, discard the changes. On an existing row, AutoSave or leaving the form can persist edits. Use that row only for read-only OnLoad inspection unless a write test is separately approved. A mock test does not prove that the selected app is using this Main form.

### If the JavaScript does not run

| Symptom | Check first |
|---|---|
| The library is missing from **Add library**. | Verify environment, solution, resource type **Script (JScript)** and publication. Reopen the selector after creating a new resource. |
| Form says the web resource method does not exist. | Compare the selected library and the exact, case-sensitive `NorthstarTraining.RequestGuidance.refresh` name; don't include `()`. Open browser Developer Tools and check for an earlier JavaScript syntax error. |
| `getFormContext` cannot be called. | Confirm **Pass execution context as first parameter** on that specific handler. A command passes `PrimaryControl`; it is not the same input. |
| OnLoad works, but changing a field does nothing. | Inspect the field's OnChange handler, enabled state, and whether focus actually left the control. If another script used `setValue`, that call alone did not trigger OnChange. |
| Resolved is selected, but no warning appears. | Set a breakpoint on `refresh`, inspect `stage.getValue()` and `summary.getValue()`, and compare the number with the actual Resolved option. Confirm the two attributes are available on this form. |
| Old content or duplicate warnings appear. | Confirm the resource and form were both published and open the intended app/form again. Check for multiple registrations and other libraries before changing caching or access settings. |

**Expected result:** three documented registrations in the approved form, with verified runtime invocation or an explicit unperformed/Blocked record.

**Microsoft Learn:** [Configure form event handlers](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy); [JavaScript resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Form events](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/events-forms-grids).

## Run the reminder locally

For a local check, keep an unconfigured copy of the published lesson snippet as `requestGuidance.js`. Save the test below beside it as `requestGuidance.test.cjs` and run `node --test requestGuidance.test.cjs` from that folder. The test replaces the placeholders **in memory** and supplies a fake form. Do not upload the `.cjs` test file to Power Apps.

```javascript requestGuidance.test.cjs
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { test } = require("node:test");

test("Resolved with a blank summary shows and clears a warning", () => {
  const source = fs.readFileSync(path.join(__dirname, "requestGuidance.js"), "utf8");
  const configured = source
    .replace("REPLACE_REQUEST_STAGE_LOGICAL_NAME", "stage")
    .replace("REPLACE_RESOLUTION_SUMMARY_LOGICAL_NAME", "summary")
    .replace("const resolvedValue = null;", "const resolvedValue = 900000001;");
  const scope = { window: {} };
  vm.runInNewContext(configured, scope);
  const { refresh } = scope.window.NorthstarTraining.RequestGuidance;
  const values = { stage: 900000001, summary: " " };
  const messages = new Map();
  const form = {
    getAttribute: name => ({ getValue: () => values[name] }),
    ui: {
      clearFormNotification: id => messages.delete(id),
      setFormNotification: (_text, level, id) => {
        messages.set(id, level);
        return true;
      }
    }
  };
  const context = { getFormContext: () => form };
  refresh(context);
  assert.equal(messages.get("learning.request.resolution"), "WARNING");

  values.summary = "Replaced the Wi-Fi adapter.";
  refresh(context);
  assert.equal(messages.size, 0);
});
```

Expect **one passing test**. The synthetic `900000001` teaches the decision; it is not your Resolved value. The test calls the same public handler as the app, but cannot prove that the designer is wired to it. Use the cases below to extend the local test or verify the separately approved live form.

| Case | Expected evidence |
|---|---|
| Non-Resolved or unset stage | No owned resolution reminder; other messages remain |
| Resolved with null, empty, or whitespace-only summary | One warning, no value changes |
| Resolved with meaningful summary, or stage changed back | Owned warning clears |
| Missing columns, unconfigured Choice mapping, wrong value shape | Visible setup error; no silent no-op |
| Repeated form load/change | No duplicate handlers/messages or unexpected writes |

For the reminder, distinguish its advisory behavior from existing business rules/control notifications/server validation when observing save results. Inspect manual save/autosave and form refresh only with approval; this lab does not install an OnSave handler or itself bypass/block the platform save.

**Next:** [JavaScript read lab](#/learn/dynamics-365-crm/client-side-customization/javascript-read). Learn how a command reads a form value or makes a separate Dataverse request.
