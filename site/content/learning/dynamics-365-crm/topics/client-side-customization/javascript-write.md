---
title: "JavaScript write lab: draft, create, and update"
summary: Compare a form-only edit with two explicit Dataverse save commands, using an isolated practice table and synthetic records.
updated: "2026-12-11"
---

## Choose where the change should go

Casey needs to capture a short Wi-Fi handoff on a **separate practice table**. Pick a path to see when a row is saved.

```flow-explorer
id: write-path
title: What actually changes?
cases:
  - label: Fill a draft note
    steps:
      - { label: Check the form, detail: Continue only if Practice Note is blank. }
      - { label: setValue(), detail: Put the new text in the form. }
      - { label: Unsaved field, detail: The draft is visible for review. }
    outcome: This command sends no save. A later manual save or AutoSave can persist the value.
  - label: Confirm a new handoff
    steps:
      - { label: Prepare the payload, detail: Title and Practice Note for a new row. }
      - { label: Confirm, detail: Casey approves this Dataverse write. }
      - { label: createRecord(), detail: Save a new row and receive its ID. }
    outcome: The row is created without pressing Save on the form.
  - label: Confirm an update to one note
    steps:
      - { label: Capture the saved ID, detail: Require an existing row and a clean form. }
      - { label: Confirm, detail: Review the target and that only the note is being replaced. }
      - { label: updateRecord(), detail: "Send the ID and the note, not the other form fields." }
    outcome: On success, the same saved row has a new note and no title change from this command.
  - label: Cancel the confirmation
    steps:
      - { label: Confirmation opens, detail: No Web API call has been sent yet. }
      - { label: Cancel or close, detail: The command stops. }
    outcome: No create or update request is sent.
```

**Start with local mocks.** Live writes require explicit approval for the environment, table, commands, test rows, security roles, and cleanup. Use a disposable custom **Handoff Practice** table with a primary text **Title** and writable text **Practice Note**, both on its Main form. Verify the actual logical names, required columns, defaults, and any flows or plug-ins. The `REPLACE_...` strings intentionally stop the code from calling Dataverse until all mappings are set. Never replace them with a shared or production table to try the sample.

## Code for the three write commands

Save this separately as `handoffWriteLab.js`. The draft helper runs directly from a form command; `create` and `markReviewed` use the shared confirmation helper so the server calls always follow the same checks.

```javascript handoffWriteLab.js
var LearningHandoffWriteLab = (function () {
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

## Wire and verify the write commands

Upload as a [Script (JScript) web resource](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource) and use only explicit buttons in the approved online practice app. Do not register these commands on OnLoad, OnChange, or OnSave. For a routine user edit, prefer the existing form and its normal Save behavior.

| Practice button | Command location and parameter | Verify separately |
|---|---|---|
| Fill draft note | Handoff Practice **Main form**; `LearningHandoffWriteLab.fillDraft`; pass `PrimaryControl` | Text appears on a new form; no Web API write occurs. Existing meaningful text is kept. Discard rather than saving. |
| Create practice handoff | Handoff Practice **Main grid**; `LearningHandoffWriteLab.create`; no parameters | Cancel sends zero requests. On an approved confirmation, check the returned ID and the new row in the grid. A second confirmed create can make a duplicate; run it once. |
| Mark practice handoff reviewed | Handoff Practice **Main form**; `LearningHandoffWriteLab.markReviewed`; pass `PrimaryControl` | An unsaved or dirty form sends zero requests. Confirm on the clean row from the previous test and verify the **same ID**, changed note, and unchanged title. |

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

**Next part:** [Part 17 — Plug-ins and server-side logic](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic#start-here).
