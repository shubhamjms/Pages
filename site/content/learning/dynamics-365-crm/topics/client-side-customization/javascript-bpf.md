---
title: "JavaScript BPF lab: routes and stage movement"
summary: Compare Standard and Specialist routes, then use an OnPreStageChange handler to enforce one form-level check before leaving Specialist Review.
updated: "2026-12-11"
---

## Scenario: Route and review a service request

Casey assesses a service request. **Standard** requests go straight to **Work**. **Specialist** requests go through **Specialist Review** first. When a specialist moves forward from review, the form must have a note containing text, not just spaces. Going back to Assessment should still be possible.

Use the [Part 13 branch setup](#/learn/dynamics-365-crm/business-process-flows#step-4-configure-required-steps-and-one-justified-branch) for route selection. Use JavaScript only for the whitespace-aware check if the supported BPF step alone does not meet it. Both routes use the same Service Request table in this lab.

```flow-explorer
id: bpf-stage-cases
title: Predict what Next Stage and Previous Stage will do
expanded: true
cases:
  - label: Standard route from Assessment
    steps:
      - { label: Assessment, detail: Service Route is Standard and required steps are complete. }
      - { label: Native BPF condition, detail: Follow the configured Standard branch. }
      - { label: Work, detail: The specialist-only JavaScript check does not apply. }
    outcome: The process skips Specialist Review.
  - label: Specialist route from Assessment
    steps:
      - { label: Assessment, detail: Service Route is Specialist and required steps are complete. }
      - { label: Native BPF condition, detail: Follow the configured Specialist branch. }
      - { label: Specialist Review, detail: Casey can now enter a review note. }
    outcome: JavaScript does not choose the branch or block entry into this stage.
  - label: Move forward with a spaces-only note
    steps:
      - { label: Specialist Review, detail: Select Next Stage with a blank or spaces-only note. }
      - { label: OnPreStageChange, detail: The handler checks the current stage and cancels this navigation. }
      - { label: Show the reason, detail: Add a Specialist Review Note before moving forward. }
    outcome: Stay in Specialist Review. This attempt does not save the form.
  - label: Move forward with a valid note
    steps:
      - { label: Specialist Review, detail: Enter Checked the adapter and reproduced the fault. }
      - { label: OnPreStageChange, detail: The check passes and the handler does not cancel. }
      - { label: Work, detail: The native BPF can continue if other requirements pass. }
    outcome: Moving stages does not set the separate Request Stage field to Resolved.
  - label: Move back to Assessment
    steps:
      - { label: Specialist Review, detail: Select Previous Stage with a blank note. }
      - { label: Direction check, detail: The handler does not apply a forward-only rule. }
    outcome: The lab does not block going back. The normal BPF rules still apply.
```

## Step 1: Verify the BPF and field

Start with a local mock. For a live run, get approval for the process, Main form, synthetic rows, and user permissions. Moving stages can save form and process data even if the script itself sends no write.

| What to map | How it is used |
|---|---|
| Approved active **BPF definition ID** | `getActiveProcess().getId()` scopes the check to the intended definition, not an individual instance. |
| **Specialist Review stage ID** within that definition | `getActiveStage().getId()` identifies the stage being **left**. Do not compare the label or the selected stage. |
| **Specialist Review Note** logical name | Use an approved text column available on the Main form. This is separate from the Resolution Summary. |

Use the GUIDs verified in the target environment from the approved definition or a developer inspection of the intended practice process. The placeholder IDs deliberately prevent registration. Apply and activate the Part 13 branch first; on the form, verify the Standard and Specialist paths and their merge into **Work**.

## Step 2: Write the suggested solution

Save this as `requestBpf.js`. `register` is public. The callback stays private and uses its **own** stage-change execution context. For this single-table example, the event's `getStage()` normally describes the destination. The code checks the current active stage instead, because it is guarding departure from Specialist Review.

```javascript requestBpf.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.RequestBpf = (function () {
  "use strict";
  const processId = "REPLACE_BPF_DEFINITION_ID";
  const reviewStageId = "REPLACE_SPECIALIST_REVIEW_STAGE_ID";
  const noteColumn = "REPLACE_REVIEW_NOTE_LOGICAL_NAME";
  const messageId = "northstar.bpf.review-note";

  function id(value) {
    return typeof value === "string" ? value.replace(/^\{|\}$/g, "").toLowerCase() : "";
  }

  function isGuid(value) {
    return /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id(value));
  }

  function notify(form, message, level) {
    if (!form.ui.setFormNotification(message, level, messageId)) {
      console.error("NORTHSTAR-BPF-NOTIFICATION-FAILED", level);
    }
  }

  function beforeStageChange(executionContext) {
    const form = executionContext.getFormContext();
    const process = form.data.process;
    const args = executionContext.getEventArgs();
    form.ui.clearFormNotification(messageId);

    if (args.getDirection() !== "Next") return;
    if (id(process.getActiveProcess()?.getId()) !== id(processId)) return;
    if (id(process.getActiveStage()?.getId()) !== id(reviewStageId)) return;

    const note = form.getAttribute(noteColumn);
    const text = note?.getValue();
    if (!note || (text !== null && typeof text !== "string")) {
      args.preventDefault();
      notify(form, "Specialist Review Note is missing or is not a text column on this form.", "ERROR");
    } else if (text === null || text.trim() === "") {
      args.preventDefault();
      notify(form, "Add a Specialist Review Note before moving forward.", "WARNING");
    }
  }

  function register(executionContext) {
    if (typeof executionContext?.getFormContext !== "function") {
      throw new Error("Enable Pass execution context as first parameter for the BPF OnLoad handler.");
    }
    const form = executionContext.getFormContext();
    const process = form.data?.process;
    if (!isGuid(processId) || !isGuid(reviewStageId) || !/^[a-z][a-z0-9_]*$/.test(noteColumn)) {
      notify(form, "Verify the BPF definition, review stage, and note mappings. No check was registered.", "ERROR");
      return;
    }
    if (typeof process?.addOnPreStageChange !== "function" ||
        typeof process.removeOnPreStageChange !== "function") {
      notify(form, "The stage-change API is not available on this form. No check was registered.", "ERROR");
      return;
    }
    process.removeOnPreStageChange(beforeStageChange);
    process.addOnPreStageChange(beforeStageChange);
  }

  return { register };
})();
```

The callback runs synchronously. When it calls `preventDefault()`, the original stage remains active, the related form save is canceled, and the post-change `OnStageChange` handler does not run. The user's unsaved edits may still be on screen. The script does not call `moveNext()`, `setActiveStage()`, Save, or a Web API operation. It is not a server-side validation rule or an authorization check.

## Step 3: Register and verify both routes

1. In the approved solution, [upload and publish](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource) `requestBpf.js` as **Script (JScript)**. Add it as a library on the intended **Service Request Main form** in the online model-driven app.
2. Register `NorthstarTraining.RequestBpf.register` once on form **OnLoad** and enable **Pass execution context as first parameter**. Do not register the private callback separately. The API passes it a new execution context each time stage navigation is attempted. Repeated OnLoad calls remove and re-add the same callback, not a new function on each load.
3. Save and publish the approved form. As an approved non-admin learner, test Standard, Specialist, blank/whitespace, valid note, and Previous Stage. For a missing column, expect the setup error only when leaving the scoped review stage. If you switch to another process, verify that this lab does not apply its gate there.
4. Record the active **process/stage**, the observed **form-save effect**, and the separate **Request Stage** value. A blocked move must not be reported as a successful save. When the check allows a move, other BPF or platform rules can still block it.

## Check the stage guard locally

Keep the unconfigured snippet as `requestBpf.js`, save this beside it as `requestBpf.test.cjs`, and run `node --test requestBpf.test.cjs`. This simulates the client callback; it does not simulate the BPF designer choosing branches or saving rows.

```javascript requestBpf.test.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

test("the guard only blocks forward movement out of Specialist Review", () => {
  const processId = "0e09311f-0b23-4f0e-9ef7-41ac49d6e4d1";
  const reviewId = "16df1dcc-07fe-4fdc-bd7d-98eaaa2d41ad";
  const source = fs.readFileSync(path.join(__dirname, "requestBpf.js"), "utf8")
    .replace("REPLACE_BPF_DEFINITION_ID", processId)
    .replace("REPLACE_SPECIALIST_REVIEW_STAGE_ID", reviewId)
    .replace("REPLACE_REVIEW_NOTE_LOGICAL_NAME", "learn_reviewnote");
  const scope = { window: {} };
  vm.runInNewContext(source, scope);
  const handlers = new Set();
  const messages = new Map();
  let activeStage = reviewId;
  let note = " \t ";
  const form = {
    data: { process: {
      addOnPreStageChange: fn => handlers.add(fn),
      removeOnPreStageChange: fn => handlers.delete(fn),
      getActiveProcess: () => ({ getId: () => processId }),
      getActiveStage: () => ({ getId: () => activeStage })
    } },
    getAttribute: () => ({ getValue: () => note }),
    ui: {
      clearFormNotification: key => messages.delete(key),
      setFormNotification: (text, level, key) => {
        messages.set(key, level);
        return true;
      }
    }
  };
  const context = { getFormContext: () => form };
  const { register } = scope.window.NorthstarTraining.RequestBpf;
  register(context);
  register(context);
  assert.equal(handlers.size, 1);
  const [handler] = handlers;
  function canceled(direction) {
    let blocked = false;
    handler({
      ...context,
      getEventArgs: () => ({ getDirection: () => direction, preventDefault: () => { blocked = true; } })
    });
    return blocked;
  }
  assert.equal(canceled("Next"), true);
  assert.equal(messages.get("northstar.bpf.review-note"), "WARNING");
  assert.equal(canceled("Previous"), false);
  activeStage = "another-stage";
  assert.equal(canceled("Next"), false);
  activeStage = reviewId;
  note = "Checked the adapter and reproduced the fault.";
  assert.equal(canceled("Next"), false);
});
```

**References:** [BPF branching](https://learn.microsoft.com/en-us/power-automate/enhance-business-process-flows-branching), [OnPreStageChange](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/onprestagechange), and [register the callback](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-data-process/eventhandlers/addonprestagechange).

**Next:** [Call the Resolve Request action](#/learn/dynamics-365-crm/client-side-customization/javascript-custom-action) to see a server operation that is deliberately separate from BPF navigation.
