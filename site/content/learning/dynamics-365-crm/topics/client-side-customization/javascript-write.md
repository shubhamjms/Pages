---
title: "JavaScript write lab: draft, create, and update"
summary: Compare a form-only edit with two explicit Dataverse save commands, using an isolated practice table and synthetic records.
updated: "2026-12-11"
---

## Choose where the change should go

**Scenario:** Casey needs a training handoff for a Wi-Fi repair. Fill a note for review, create one practice row, then mark that same row reviewed. These are separate actions on a **practice table**, not on Account or Service Request.

**Step 1: choose where to put the change.** Compare the paths below and decide which ones change the form and which ones write to Dataverse.

```flow-explorer
id: write-path
title: What actually changes?
expanded: true
cases:
  - label: Fill a draft note
    steps:
      - { label: Check the form, detail: Continue only if Practice Note is blank. }
      - { label: HandoffWrite.fillDraft, detail: Use setValue() to put the new text in the form. }
      - { label: Unsaved field, detail: The draft is visible for review. }
    outcome: This command sends no save. A later manual save or AutoSave can persist the value.
  - label: Confirm a new handoff
    steps:
      - { label: Prepare the payload, detail: Title and Practice Note for a new row. }
      - { label: Confirm, detail: Casey approves this Dataverse write. }
      - { label: HandoffWrite.create, detail: Use createRecord() to save a new row and receive its ID. }
    outcome: The row is created without pressing Save on the form.
  - label: Confirm an update to one note
    steps:
      - { label: Capture the saved ID, detail: Require an existing row and a clean form. }
      - { label: Confirm, detail: Review the target and that only the note is being replaced. }
      - { label: HandoffWrite.markReviewed, detail: "Use updateRecord() with the ID and the note, not the other form fields." }
    outcome: On success, the same saved row has a new note and no title change from this command.
  - label: Cancel the confirmation
    steps:
      - { label: Confirmation opens, detail: No Web API call has been sent yet. }
      - { label: Cancel or close, detail: The command stops. }
    outcome: No create or update request is sent.
  - label: Try to update a form with pending edits
    steps:
      - { label: Check the form, detail: getIsDirty() reports unsaved changes. }
      - { label: Stop before confirmation, detail: Ask the learner to reopen a saved practice row with no unsaved changes. }
    outcome: No update is sent for an unsaved or dirty form.
```

**Start with local mocks.** Live writes require explicit approval for the environment, table, commands, test rows, security roles, and cleanup. Use a disposable custom **Handoff Practice** table with a primary text **Title** and writable text **Practice Note**, both on its Main form. Verify the logical names, required columns, defaults, and any flows or plug-ins. The `REPLACE_...` placeholders stop the example before it calls Dataverse. Do not configure the sample against a shared or production table.

## Code for the three write commands

**Step 2: build the three actions.** Save the suggested solution as `handoffWriteLab.js`. One module, `NorthstarTraining.HandoffWrite`, exposes `fillDraft`, `create`, and `markReviewed`. A private `confirmWrite` helper keeps the same confirmation and error-handling rules for both server writes.

Replace `table`, `titleColumn`, and `noteColumn` with the verified logical names before any approved live run. For example, a local mock can use `learn_handoffpractice`, `learn_title`, and `learn_practicenote`; those names are examples, not a claim about your environment.

```javascript handoffWriteLab.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.HandoffWrite = (function () {
  "use strict";
  const table = "REPLACE_PRACTICE_TABLE";
  const titleColumn = "REPLACE_TITLE_COLUMN";
  const noteColumn = "REPLACE_NOTE_COLUMN";
  let writeInProgress = false;

  function show(text) {
    return Xrm.Navigation.openAlertDialog({ title: "Handoff write lab", text });
  }

  function configured() {
    return [table, titleColumn, noteColumn].every(name => /^[a-z][a-z0-9_]*$/.test(name))
      && titleColumn !== noteColumn;
  }

  function isPracticeForm(form) {
    return form?.data?.entity?.getEntityName?.() === table;
  }

  function fillDraft(primaryControl) {
    if (!configured()) return show("Configure the practice table and columns first.");
    if (!isPracticeForm(primaryControl)) return show("Open the Handoff Practice main form.");
    const note = primaryControl.getAttribute(noteColumn);
    if (!note) return show("Practice Note is not available on this form.");
    const currentText = note.getValue();
    if (currentText?.trim()) return show("The note already has text. Nothing was changed.");
    note.setValue("Draft handoff: verify the Wi-Fi adapter replacement.");
    return show("Draft added to the form. This command did not save it.");
  }

  function create() {
    if (!configured()) return show("Configure the practice table and columns first.");
    const data = {
      [titleColumn]: "TRAINING - Wi-Fi handoff",
      [noteColumn]: "Training handoff created for review."
    };
    return confirmWrite("Create a new TRAINING - Wi-Fi handoff row?",
      () => Xrm.WebApi.online.createRecord(table, data));
  }

  function markReviewed(primaryControl) {
    if (!configured()) return show("Configure the practice table and columns first.");
    if (!isPracticeForm(primaryControl)) return show("Open the Handoff Practice main form.");
    const entity = primaryControl.data.entity;
    const id = entity.getId()?.replace(/[{}]/g, "");
    const isGuid = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id ?? "");
    if (!isGuid || entity.getIsDirty()) {
      return show("Open a saved practice row with no unsaved changes. Nothing was sent.");
    }
    const data = { [noteColumn]: "Training handoff reviewed." };
    return confirmWrite("Replace only Practice Note on row " + id + "?",
      () => Xrm.WebApi.online.updateRecord(table, id, data));
  }

  async function confirmWrite(text, send) {
    if (writeInProgress) return show("A practice write is already in progress in this tab.");
    writeInProgress = true;
    try {
      let answer;
      try {
        answer = await Xrm.Navigation.openConfirmDialog({
          title: "Confirm the Dataverse write", text
        });
      } catch (error) {
        console.error("LEARN-HANDOFF-CONFIRM", Number.isInteger(error?.errorCode) ? error.errorCode : "not supplied");
        return show("Could not open the confirmation. No write was sent.");
      }
      if (answer?.confirmed !== true) return;

      let saved;
      try {
        saved = await send();
      } catch (error) {
        console.error("LEARN-HANDOFF-WRITE", Number.isInteger(error?.errorCode) ? error.errorCode : "not supplied");
        return show("The write was not confirmed. Check the saved data before retrying.");
      }
      return show("Dataverse confirmed the write for row " + saved.id + ".");
    } finally {
      writeInProgress = false;
    }
  }

  return { fillDraft, create, markReviewed };
})();
```

### Read the write code in plain English

- **Draft:** `getValue()` checks for existing text first; `setValue()` fills only a blank note. It does not call `fireOnChange`, so it does not automatically invoke that event's handlers. Start on a new unsaved row and discard it after observing the text.
- **Create:** `data` says which values belong on the new row. `[titleColumn]` and `[noteColumn]` use the configured logical names as object keys. Add any required values from the actual practice schema before approving a live test. The GUID is assigned on successful create.
- **Update:** `id` says **which saved row** to change; the `data` object contains only the note. This example replaces that note intentionally. It copies the ID before the confirmation dialog, so a later form change does not retarget the call. It does not refresh, save, or overwrite the open form's other values. Reopen the row from the grid without saving stale edits.
- **Confirmation:** Cancel or close the dialog and no Dataverse call is made. The in-memory flag prevents a second submission from this loaded library while confirmation or the API call is pending. It is not a uniqueness check or cross-tab lock. The dirty-form check is not server-side concurrency control; the sample uses no version check and is only for isolated practice.

### Prove that Cancel sends no write

**Step 3: run a local confirmation test.** Keep a copy of the unconfigured `handoffWriteLab.js` and save this test beside it as `handoffWriteLab.test.cjs`. Run `node --test handoffWriteLab.test.cjs`. The test replaces the placeholders in memory and records calls instead of making them.

```javascript handoffWriteLab.test.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

test("Cancel makes no write; Confirm sends the exact create payload", async () => {
  const writes = [];
  let confirmed = false;
  const scope = {
    window: {},
    Xrm: {
      Navigation: {
        openConfirmDialog: async () => ({ confirmed }),
        openAlertDialog: async () => {}
      },
      WebApi: { online: {
        createRecord: async (table, data) => {
          writes.push([table, { ...data }]);
          return { id: "e72be0d4-39ad-4764-b9f9-5dc182cff331" };
        }
      } }
    }
  };
  const source = fs.readFileSync(path.join(__dirname, "handoffWriteLab.js"), "utf8");
  const configured = source
    .replace("REPLACE_PRACTICE_TABLE", "learn_handoffpractice")
    .replace("REPLACE_TITLE_COLUMN", "learn_title")
    .replace("REPLACE_NOTE_COLUMN", "learn_practicenote");
  vm.runInNewContext(configured, scope);
  const { create } = scope.window.NorthstarTraining.HandoffWrite;

  await create();
  assert.equal(writes.length, 0);

  confirmed = true;
  await create();
  assert.deepEqual(writes, [["learn_handoffpractice", {
    learn_title: "TRAINING - Wi-Fi handoff",
    learn_practicenote: "Training handoff created for review."
  }]]);
});
```

Expect one passing test and no saved rows: the test never connects to Dataverse. Only upload the `.js` library, not the `.cjs` test.

## Wire and verify the write commands

**Step 4: wire explicit buttons.** With approval, [upload](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource) the file as **Script (JScript)**. In each command's **Run JavaScript** action, select the library and enter its full dotted function name without `()`. If updating the lab, edit existing actions rather than registering duplicates. Never register these write commands on OnLoad, OnChange, or OnSave. Use the standard form Save for a routine user edit.

| Practice button | Command location and parameter | Verify separately |
|---|---|---|
| Fill draft note | Handoff Practice **Main form**; `NorthstarTraining.HandoffWrite.fillDraft`; pass `PrimaryControl` | Changes the form value only. Keeps an existing note. |
| Create practice handoff | Handoff Practice **Main grid**; `NorthstarTraining.HandoffWrite.create`; no parameters | Cancel sends zero requests. Confirming can create a new row. |
| Mark practice handoff reviewed | Handoff Practice **Main form**; `NorthstarTraining.HandoffWrite.markReviewed`; pass `PrimaryControl` | An unsaved or dirty form sends zero requests. A confirmed update targets one existing row. |

**Step 5: verify in this order.** Do these checks with mocks first. After separate live-write approval, verify the same outcomes on the practice table:

1. **Draft:** open a new unsaved row and fill the note. Verify the text, confirm the command didn't send a Web API write, then discard the form. Try it again with a note already entered and verify that the text is preserved.
2. **Create:** cancel once and check that no row is added. Then confirm once, record the returned ID, and identify the new **TRAINING - Wi-Fi handoff** row in the grid. A second confirmed create can make a duplicate.
3. **Update:** first simulate a dirty form and check that no request is sent. Then reopen the clean row with the ID from step 2 and confirm the update. Reopen it again without saving stale form edits. Verify the **same ID**, unchanged title, and **Training handoff reviewed.** in Practice Note.

For Create and Update, Dataverse still checks permissions and server-side validation. A confirmation dialog is not permission, and a local test is not a live save. If the response is lost, inspect the saved rows or reopen the known ID before retrying; **no confirmation does not prove no write**. A success dialog that fails to open does not undo a write either. Record those outcomes separately. No delete, bulk update, automatic retry, or production-ready concurrency design is part of this lab.

**Compare:** [JavaScript read lab](#/learn/dynamics-365-crm/client-side-customization/javascript-read) reads values or saved rows without changing them.

**API references:** [Set a form value](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/setvalue), [Create a row](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/createrecord), [Update a row](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord), [Confirm a command](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/openconfirmdialog).

## Complete the eight-item evidence pack

Use this checklist after the form, read, and write labs. For any live checks you didn't run, record **Not run**; if a required approval or dependency is missing, record **Blocked**.

1. Approved UX requirements and why configuration/quick views/Power Fx did or did not meet them.
2. Environment, solution, app/form scope, exact logical names/types, stored Resolved value, and test personas.
3. Reviewed local source/resource versions, namespaces, dependencies, and no credentials.
4. OnLoad wiring check and three reminder handler registrations, with library/function/context settings and publish evidence.
5. Notification behavior, null/whitespace/repeat cases, and distinction from blocking/table validation.
6. Command location and parameter, exact read or write scope, and which actions affect the form versus a saved row.
7. Local and live results recorded separately: normal, denied, blank, canceled, and delayed-response checks where applicable. For approved writes, verify the saved ID and intended field values.
8. Sanitized diagnostics, known limitations, owner-approved rollback, and Ready or Blocked status.

Rollback means reviewing/removing or disabling only the relevant registrations/command and restoring the approved resource/form version through the project's solution process. Do not delete shared resources with active dependencies or alter security/business rules as a shortcut.

Completion does not mean merely seeing the button or obtaining a green helper test. Without approved environment tests, this remains **locally verified only**, not a deployed/accepted form customization. No actual environment operations have been performed by writing this lesson.

**Expected result:** a reproducible client-customization record with correct scope, supported APIs, meaningful user feedback, and explicit deployment/testing gaps.

**Microsoft Learn:** [Event-handler configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy); [Command actions and publishing](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer); [Web-resource dependency limitations](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Supported customization boundaries](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/supported-customizations).

**Next:** [JavaScript BPF lab](#/learn/dynamics-365-crm/client-side-customization/javascript-bpf). Compare the form edits and writes above with a check that runs before a process moves stages.
