---
title: "JavaScript form lab: first handler and reminder"
summary: Connect a JavaScript web resource to OnLoad and OnChange, then verify the reminder without any record write.
updated: "2026-12-11"
---

## Before the lab

Start here after the [namespace guide](#/learn/dynamics-365-crm/client-side-customization/javascript-web-resources) and [Form events and handler registration](#/learn/dynamics-365-crm/client-side-customization/form-events). Read and test the code locally first. Upload, register, publish and open an approved practice form only with the appropriate environment approval.

```flow-explorer
id: reminder-path
title: Predict the notification before running the lab
cases:
  - label: Open the form with the first handler
    steps:
      - { label: Form opens, detail: OnLoad calls LearningClientHello.onLoad. }
      - { label: Handler, detail: Get the form and show its INFO notification. }
    outcome: The message proves the wiring worked. No custom columns are needed.
  - label: Choose Resolved with a blank summary
    steps:
      - { label: Stage changes, detail: OnChange calls refresh. }
      - { label: Check both fields, detail: Resolved plus blank summary requires a reminder. }
      - { label: Form UI, detail: Show one owned warning. }
    outcome: The warning guides Casey. The handler neither saves nor blocks Save.
  - label: Type a summary and leave the field
    steps:
      - { label: Summary changes, detail: Its OnChange calls the same refresh function. }
      - { label: Clear your warning, detail: Recheck the two current values. }
    outcome: The summary is no longer blank, so no new warning is shown.
```

## First JavaScript web resource

Start with one question: **did my function actually run when the form opened?** Save this as a plain `clientHello.js` file. It uses no lookup, custom schema, or Web API call.

```javascript clientHello.js
var LearningClientHello = {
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

Read it in order: **`LearningClientHello`** groups the functions under a recognizable name. **`onLoad`** is the function the designer will call. **`executionContext`** is what the form passes in, and the two **`form.ui`** calls replace this script's message without touching other notifications.

On an approved practice Main form, [upload and publish it as Script (JScript)](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource). Use **Form libraries → Add library**. On the form's **Events** tab, set **OnLoad** to `LearningClientHello.onLoad`, enable it, and check **Pass execution context as first parameter**. Save and publish the form, then open it from the actual app. Expect the info message. Reload: it should still appear only once. Remove the practice handler and republish the form before moving on; this message is a wiring check, not part of the final app.

## Write the resolution reminder

Create `requestGuidance.js` for the next web resource. Reuse the actual custom **Request Stage** Choice and **Resolution Summary** text column from Part 12, not system Status, Status Reason, or a business process flow stage. Replace the three configuration values only with approved logical names and the verified numeric Resolved option. Keep the namespace distinct from existing libraries.

```javascript requestGuidance.js
var LearningRequestGuidance = (function () {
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

  return { needsSummary, refresh };
})();
```

The small helper is independently testable. It treats null, empty, and whitespace-only summary text as blank, but only shows the reminder for the actual Resolved option. An unset stage clears this reminder; existing required-field/business validation still applies separately.

**Follow one edit:** selecting Resolved triggers the stage's OnChange. `refresh` reads both fields and gives them to `needsSummary`. The helper returns `true` if the selected stage matches the verified Resolved number **and** the trimmed summary is empty. If the user types a summary and leaves the field, its OnChange runs the same logic again. The previous message is cleared; the helper now returns `false`, so no new warning is displayed.

The handler uses one stable notification ID, clears only its own previous message, and reports missing dependencies or invalid configuration explicitly. Repeated refreshes must not accumulate messages or alter other scripts' notifications.

`formContext.ui.setFormNotification` is form-level feedback. It is **not** the control-level `setNotification` method, which can block form saving. Do not substitute the latter and accidentally create a hidden/unfixable validation error. This handler neither sets required levels nor saves, changes values, calls data APIs, or cancels an event.

**Expected result:** an explainable, locally tested reminder whose configuration errors are visible and whose valid behavior is strictly advisory.

**Microsoft Learn:** [Form notifications](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/setformnotification); [Clear a form notification](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/clearformnotification); [Control notification/save-blocking distinction](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/controls/setnotification).

## Register the form handlers

Perform these actions only in the approved learning environment:

1. In the project solution, create or update the JavaScript web resource from the reviewed local source; verify its actual name, type, content, and dependencies.
2. Save/publish that resource with approval. In the solution, open **Tables → Service Request → Forms**, choose the intended **Main** form, then open **Form libraries → Add library**. Search for the uploaded resource, verify the full Name, select its row, and select **Add**. Use the [library screenshot in the web-resource guide](#/learn/dynamics-365-crm/client-side-customization/web-resources#javascript-used-by-a-form-or-command) to locate these controls.

3. For OnLoad, select the form and open the **Events** tab; for each OnChange, select that column on the form and open its **Events** tab. Add an enabled handler, select the library, and enter the function name **without parentheses**:

| Registration | Function | Required argument |
|---|---|---|
| Form OnLoad | `LearningRequestGuidance.refresh` | Pass execution context as first parameter |
| Actual Request Stage column OnChange | `LearningRequestGuidance.refresh` | Pass execution context as first parameter |
| Actual Resolution Summary column OnChange | `LearningRequestGuidance.refresh` | Pass execution context as first parameter |

4. Do not register this function on OnSave, grid events, or quick-create forms merely by copying the main-form configuration.
5. Use these designer registrations once; do not also add the same handlers dynamically on every load. Review ordering/dependencies against existing business rules and scripts.
6. Save/publish the intended form and any changed app components. Open the correct app/form as the non-admin test persona and verify the loaded library/version, parameters, and actual behavior.

Saving a local file, uploading a library, associating it with a form, and publishing are different steps. If an expected handler does not run, inspect scope, enabled state, exact function/library names, load/version, and context setting before adding duplicate registrations or broad privileges.

### Test the reminder in the running app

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
| Form says the web resource method does not exist. | Compare the selected library and the exact, case-sensitive `LearningRequestGuidance.refresh` name; don't include `()`. Open browser Developer Tools and check for an earlier JavaScript syntax error. |
| `getFormContext` cannot be called. | Confirm **Pass execution context as first parameter** on that specific handler. A command passes `PrimaryControl`; it is not the same input. |
| OnLoad works, but changing a field does nothing. | Inspect the field's OnChange handler, enabled state, and whether focus actually left the control. If another script used `setValue`, that call alone did not trigger OnChange. |
| Resolved is selected, but no warning appears. | Set a breakpoint on `refresh`, inspect `stage.getValue()` and `summary.getValue()`, and compare the number with the actual Resolved option. Confirm the two attributes are available on this form. |
| Old content or duplicate warnings appear. | Confirm the resource and form were both published and open the intended app/form again. Check for multiple registrations and other libraries before changing caching or access settings. |

**Expected result:** three documented registrations in the approved form, with verified runtime invocation or an explicit unperformed/Blocked record.

**Microsoft Learn:** [Configure form event handlers](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy); [JavaScript resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Form events](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/events-forms-grids).

## Run the reminder locally

Save the reminder source above as `requestGuidance.js`. Beside it, create `requestGuidance.test.cjs` with the following code and run `node --test requestGuidance.test.cjs` from that folder. It needs no tenant connection or extra test package.

```javascript
const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const scope = vm.createContext({});
vm.runInContext(fs.readFileSync("requestGuidance.js", "utf8"), scope);

test("resolution reminder helper", () => {
  const resolved = 900000001;
  const needs = scope.LearningRequestGuidance.needsSummary;
  assert.equal(needs(resolved, null, resolved), true);
  assert.equal(needs(resolved, " ", resolved), true);
  assert.equal(needs(resolved, "Synthetic issue explained", resolved), false);
  assert.equal(needs(null, null, resolved), false);
  assert.throws(() => needs(resolved, null, null), /numeric Resolved/);
  assert.throws(() => needs("Resolved", null, resolved), /single Choice/);
  assert.throws(() => needs(resolved, 42, resolved), /must be text/);
});
```

Expect **one passing test with seven checks**. `900000001` is only this helper test's synthetic option number; do not copy it into the environment mapping. This test passes explicit arguments to the pure helper, so it does not prove that the configured `refresh` handler works. Extend tests with a simulated form for the cases below. Run the separate live form checks only with approval.

| Case | Expected evidence |
|---|---|
| Non-Resolved or unset stage | No owned resolution reminder; other messages remain |
| Resolved with null, empty, or whitespace-only summary | One warning, no value changes |
| Resolved with meaningful summary, or stage changed back | Owned warning clears |
| Missing columns, unconfigured Choice mapping, wrong value shape | Visible setup error; no silent no-op |
| Repeated form load/change | No duplicate handlers/messages or unexpected writes |

For the reminder, distinguish its advisory behavior from existing business rules/control notifications/server validation when observing save results. Inspect manual save/autosave and form refresh only with approval; this lab does not install an OnSave handler or itself bypass/block the platform save.

**Next:** [JavaScript read lab](#/learn/dynamics-365-crm/client-side-customization/javascript-read). Learn how a command reads a form value or makes a separate Dataverse request.
