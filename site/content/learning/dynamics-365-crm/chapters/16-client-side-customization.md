---
title: 16 - Client-side customization
summary: locally test justified request-form guidance and the read-only Account snapshot; register/publish/test them only with explicit environment approval, then complete the eight evidence items.
type: chapter
level: intermediate
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-16: start-here
  step-1-decide-whether-configuration-can-meet-the-requirement: step-1-decide-whether-configuration-can-meet-the-requirement
  step-2-prepare-the-actual-schema-form-solution-and-test-scope: step-2-prepare-the-actual-schema-form-solution-and-test-scope
  step-3-understand-context-and-choose-the-right-event: step-3-understand-context-and-choose-the-right-event
  step-4-write-the-synchronous-nonblocking-reminder: step-4-write-the-synchronous-nonblocking-reminder
  step-5-register-only-the-intended-handlers-and-publish-deliberately: step-5-register-only-the-intended-handlers-and-publish-deliberately
  step-6-add-a-separate-read-only-account-snapshot-command: step-6-add-a-separate-read-only-account-snapshot-command
  step-7-wire-the-command-and-test-helper-form-and-identity-boundaries: step-7-wire-the-command-and-test-helper-form-and-identity-boundaries
  step-8-complete-the-eight-item-client-customization-evidence-pack: step-8-complete-the-eight-item-client-customization-evidence-pack
  official-references-for-this-part-16: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Supported client-side customization
    EVENT["Form event"] --> SCRIPT["JavaScript"]
    SCRIPT --> API["Client API"]
    API --> FORM["Form behavior"]
    API --> DATA["Dataverse data"]
```

**Prerequisites:** JavaScript foundations, app configuration, and security concepts.

**Planned topics:**

- **Form scripting:** JavaScript web resources, execution/form context, events, attributes, controls, and notifications.
- **On-demand behavior:** supported navigation and a permission-aware, read-only account snapshot command.
- **Safe verification:** configuration before code, explicit errors, asynchronous context limits, local tests, and actual non-admin form tests.

## Start here

Client-side JavaScript customizes the **model-driven app experience where it is registered**. It is not a security boundary or proof that a rule applies through imports, APIs, other forms, or background operations.

This part has two bounded examples:

- A synchronous reminder when the approved **Request Stage** is Resolved and **Resolution Summary** is blank. It changes no values and does not block saving.
- A separately invoked command that reads only the selected Account's name and shows an explicitly labeled snapshot. It does not update the request or account.

Reuse the actual custom Choice/text columns from Part 12; do not substitute the system Status, Status Reason, or a business-process-flow stage. All code/schema names here are teaching examples. Obtain approval before creating resources, registering handlers/commands, publishing, or reading even synthetic environment records. Without that approval, complete local mock tests and mark environment work Blocked.

## Step 1 - Decide whether configuration can meet the requirement

| Requirement | First option to investigate | Boundary |
|---|---|---|
| Show related account information continuously | Standard form/quick view configuration | May avoid a script and a custom command entirely |
| Show/hide or require a supported field conditionally | Business rule and form configuration | Review scope and existing Part 12 behavior |
| Show a small, deliberately nonblocking reminder | Documented form notification, if code is justified | Not table validation or authorization |
| Run a user-selected action | Standard command, Power Fx, or JavaScript action | Visibility is not data permission |
| Enforce a rule across entry points | Appropriate table/server mechanism | Not a browser-only handler |

For the learning exercise, agree that the first example is **advisory only**. Existing Part 12 requirements/table validation remain independent; do not disable them to make a demonstration save succeed.

Justify the second example only when an **on-demand snapshot** is useful and a quick view/standard command does not meet the approved interaction. If configuration suffices, record that decision rather than installing redundant production code. Power Fx is a supported modern-command option within its documented functions/limitations; do not add JavaScript merely because it is available.

Avoid unsupported access to the host app's DOM, private/internal APIs, browser storage containing credentials, or copied administrative scripts. Use documented Client APIs, not `Xrm.Page` in new form scripts.

**Expected result:** two precise learning behaviors, their configuration alternatives, and explicit limits on security, validation, writes, and deployment.

**Microsoft Learn:** [Supported customizations](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/supported-customizations); [Quick view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms); [Modern commanding](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview); [Power Fx commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/commanding-use-powerfx).

## Step 2 - Prepare the actual schema, form, solution, and test scope

Record the approved environment, Part 08 solution/publisher, app, request table, main form, and non-admin test persona. Use a user-owned local source folder and synthetic fixtures.

| Dependency | Inspect and record | Do not guess |
|---|---|---|
| Request Stage | Actual logical name and single-Choice type | A display label, system Status, or BPF stage is not the column contract |
| Resolved option | Actual stored numeric Choice value | Neither `"Resolved"` nor a tutorial's sample number is the stored value |
| Resolution Summary | Actual logical name and text/multiline type | A missing attribute is not the same as an empty value |
| Customer lookup for the command | Actual logical name, lookup type, and supported targets | The column may be custom; do not assume `customerid` exists |
| Account read | Approved synthetic Account row and Read access | Being able to see a lookup label does not prove the subsequent read succeeds |
| Form/app scope | All main forms where the handler/command can run | Quick create, grids, mobile, and offline behavior are not automatically covered |

Put required attributes on the intended form and review field access for the test persona. An attribute is the data value exposed on the form; a control is a UI instance displaying it. One attribute can have multiple controls, and another form may not include it at all.

Use the approved prefix for JavaScript web resources, for example `learn_/scripts/requestGuidance.js` and `learn_/scripts/accountSnapshot.js` only if `learn` is the actual prefix. Record source version, names, dependencies, and a rollback plan. A solution is not an isolated sandbox; publishing can affect other users of the same form.

The code deliberately contains `REPLACE_...` logical-name placeholders and a `null` Resolved mapping. Configure them from verified metadata **before environment registration**. Local mocks may use clearly labeled synthetic names/values; those are not deployable metadata.

**Expected result:** an approved dependency/mapping sheet and test boundary, or a clear Blocked status without guessed names, values, or privileges.

**Microsoft Learn:** [JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Attribute values and lookup shapes](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/getvalue); [Form context](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-form-context); [Create/edit web resources](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-web-resources).

## Step 3 - Understand context and choose the right event

For a **form event**, request the execution context and call `executionContext.getFormContext()` during that event. A **main-form command** configured with `PrimaryControl` receives the form context directly; it is not the same parameter contract.

| Surface | Relevant behavior | This exercise |
|---|---|---|
| Form OnLoad | Runs on initial load and after a new row is first saved | Refresh the synchronous reminder |
| Request Stage OnChange | Usually follows a value change and loss of focus | Refresh the reminder |
| Resolution Summary OnChange | Reevaluate when the entered text changes | Clear or show the same owned reminder |
| Form OnSave | Has its own event arguments and save-mode behavior | Not registered by these examples |
| Main-form command | User explicitly chooses the action | Snapshot the lookup, then perform a separate asynchronous read |

`setValue` does **not** automatically fire OnChange. If other approved code changes a dependent value, explicitly design the refresh or `fireOnChange` behavior without recursion; the examples here do not call `setValue`.

OnChange is synchronous. Do not put an awaited network-dependent decision or a synchronous network request into this reminder. OnLoad/OnSave have documented opt-in asynchronous support with returned-Promise/time-limit requirements; a promise or `async` keyword alone is not a save-cancellation strategy. `preventDefault` for OnSave must be called synchronously, and this lab does not introduce save cancellation.

Do not retain execution/form context and assume it is still valid after an event, an `await`, or navigation. The command below copies only the selected GUID before starting its read, never uses form context afterward, and labels the result as that original selection's snapshot rather than current form state.

**Expected result:** an event/parameter map distinguishing synchronous guidance, deliberate commands, asynchronous lifetime, and independent save behavior.

**Microsoft Learn:** [Execution context and asynchronous cautions](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context); [OnLoad](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onload); [OnChange](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/attribute-onchange); [OnSave](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave); [setValue](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/setvalue); [Command parameters](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions).

## Step 4 - Write the synchronous, nonblocking reminder

Create the local source for the request-guidance web resource. Replace the three configuration values only with the approved mappings. Keep the namespace distinct from existing libraries.

```javascript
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
    form.ui.clearFormNotification(notificationId);
    if (missing) {
      notify(form, "Add a resolution summary before completing this request. This is a reminder, not save validation.", "WARNING");
    }
  }

  return { needsSummary, refresh };
})();
```

The small helper is independently testable. It treats null, empty, and whitespace-only summary text as blank, but only shows the reminder for the actual Resolved option. An unset stage clears this reminder; existing required-field/business validation still applies separately.

The handler uses one stable notification ID, clears only its own previous message, and reports missing dependencies or invalid configuration explicitly. Repeated refreshes must not accumulate messages or alter other scripts' notifications.

`formContext.ui.setFormNotification` is form-level feedback. It is **not** the control-level `setNotification` method, which can block form saving. Do not substitute the latter and accidentally create a hidden/unfixable validation error. This handler neither sets required levels nor saves, changes values, calls data APIs, or cancels an event.

**Expected result:** an explainable, locally tested reminder whose configuration errors are visible and whose valid behavior is strictly advisory.

**Microsoft Learn:** [Form notifications](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/setformnotification); [Clear a form notification](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/clearformnotification); [Control notification/save-blocking distinction](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/controls/setnotification).

## Step 5 - Register only the intended handlers and publish deliberately

Perform these actions only in the approved learning environment:

1. In the project solution, create or update the JavaScript web resource from the reviewed local source; verify its actual name, type, content, and dependencies.
2. Save/publish that resource with approval, then add it to the intended request main form's libraries.
3. Configure the following enabled handlers with the function name **without parentheses**:

| Registration | Function | Required argument |
|---|---|---|
| Form OnLoad | `LearningRequestGuidance.refresh` | Pass execution context as first parameter |
| Actual Request Stage column OnChange | `LearningRequestGuidance.refresh` | Pass execution context as first parameter |
| Actual Resolution Summary column OnChange | `LearningRequestGuidance.refresh` | Pass execution context as first parameter |

4. Do not register this function on OnSave, grid events, or quick-create forms merely by copying the main-form configuration.
5. Use these designer registrations once; do not also add the same handlers dynamically on every load. Review ordering/dependencies against existing business rules and scripts.
6. Save/publish the intended form and any changed app components. Open the correct app/form as the non-admin test persona and verify the loaded library/version, parameters, and actual behavior.

Saving a local file, uploading a library, associating it with a form, and publishing are different steps. If an expected handler does not run, inspect scope, enabled state, exact function/library names, load/version, and context setting before adding duplicate registrations or broad privileges.

**Expected result:** three documented registrations in the approved form, with verified runtime invocation or an explicit unperformed/Blocked record.

**Microsoft Learn:** [Configure form event handlers](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy); [JavaScript resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Form events](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/events-forms-grids).

## Step 6 - Add a separate, read-only account snapshot command

Create the second local library with the actual customer-lookup logical name. This bounded command supports **Account only**; a Contact selection needs a separately designed table/column contract, not an Account query with the wrong GUID.

```javascript
var LearningAccountSnapshot = (function () {
  "use strict";
  const customerColumn = "REPLACE_CUSTOMER_LOOKUP_LOGICAL_NAME";

  function dialog(text) {
    return Xrm.Navigation.openAlertDialog({
      title: "Learning account read",
      text: text
    }).catch(function (error) {
      console.error("LEARN-ACCOUNT-DIALOG-FAILED");
      throw error;
    });
  }

  function blocked(text, code) {
    console.error(code);
    return dialog(text);
  }

  async function readAccount(accountId) {
    let account;
    try {
      account = await Xrm.WebApi.retrieveRecord("account", accountId, "?$select=name");
    } catch (error) {
      const code = error && Number.isInteger(error.errorCode)
        ? error.errorCode : "not supplied";
      console.error("LEARN-ACCOUNT-READ-FAILED", code);
      return dialog("The account read failed. Access may be denied, the row may be unavailable, or a request error may have occurred. No data was changed; ask the learning owner to review the error code.");
    }
    if (!account || typeof account.name !== "string" || account.name.trim() === "") {
      return blocked("The response did not contain a readable account name. No data was changed.", "LEARN-ACCOUNT-NAME-UNAVAILABLE");
    }
    return dialog("Account selected when the command started:\n" + accountId +
      "\nName: " + account.name +
      "\nRead-only snapshot. Changing the form does not retarget this request.");
  }

  function show(primaryControl) {
    if (!primaryControl || typeof primaryControl.getAttribute !== "function") {
      return blocked("Configure this main-form command with PrimaryControl.", "LEARN-ACCOUNT-CONTEXT-MISSING");
    }
    const attribute = primaryControl.getAttribute(customerColumn);
    if (!attribute) {
      return blocked("The configured customer lookup is missing from this form.", "LEARN-ACCOUNT-COLUMN-MISSING");
    }
    const values = attribute.getValue();
    if (values === null || (Array.isArray(values) && values.length === 0)) {
      return dialog("No customer is selected. Select an approved synthetic Account first. No data was read.");
    }
    if (!Array.isArray(values) || values.length !== 1 || !values[0]) {
      return blocked("The lookup is not a supported single-record selection.", "LEARN-ACCOUNT-LOOKUP-INVALID");
    }
    const selected = values[0];
    if (selected.entityType !== "account") {
      return dialog("This learning command supports Account selections only. No data was read.");
    }
    if (typeof selected.id !== "string") {
      return blocked("The selection has no usable record identifier.", "LEARN-ACCOUNT-ID-INVALID");
    }
    const id = selected.id.startsWith("{") && selected.id.endsWith("}")
      ? selected.id.slice(1, -1) : selected.id;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
      return blocked("The selection identifier is not a GUID.", "LEARN-ACCOUNT-ID-INVALID");
    }
    return readAccount(id);
  }

  return { show };
})();
```

`retrieveRecord` takes the table **logical name**, actual row GUID, and query options. The minimal `$select=name` avoids retrieving unrelated columns. It uses the supported client identity/data-access surface; there are no embedded credentials or attempts to bypass row/column permissions.

The command snapshots the selected Account's GUID synchronously and passes only that string to a separate asynchronous function. It never uses retained form context after the read and never writes an old result into a newly selected customer/form. A slow response is explicitly a snapshot for the original GUID, not a live panel or a claim that the current selection is unchanged. Test that interaction and label; a live-updating panel needs a separate lifecycle/cancellation design.

The read's failure boundary reports a sanitized platform error code, not customer payloads/tokens/raw exception messages. Do not assume every rejected request is access denied or that an error code is an HTTP status. Dialog failures are logged and rethrown, not reported as successful reads.

`Xrm.WebApi.updateRecord` performs a server write; `attribute.setValue` changes a form value. Neither appears in these examples. An update lab would require separate authorization, payload, dirty-form/stale-data handling, save/automation impact, and success/failure verification. Do not add a write or automatic retry to make this read exercise look useful.

**Expected result:** a permission-aware read-only command with explicit missing/unsupported/failed outcomes and no retained form context, fabricated name, or data changes.

**Microsoft Learn:** [retrieveRecord and select](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord); [Alert dialog](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/openalertdialog); [Lookup values](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/getvalue); [Context lifetime](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context); [updateRecord/write boundary](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord).

## Step 7 - Wire the command and test helper, form, and identity boundaries

After local tests and explicit publishing/read approval, add the second web resource to the approved solution. In the app designer, edit the request table's **Main form** command bar:

1. Create a clearly labeled action, for example **Show account snapshot**, with an accessible tooltip explaining that it is read-only/on-demand.
2. Choose the supported JavaScript action, select the second library, and use `LearningAccountSnapshot.show` without parentheses.
3. Pass **PrimaryControl** as the form-context parameter, not a form-event execution context or a grid selection.
4. Save/publish the command and affected app components; test that app and main-form location as the non-admin persona.
5. Verify behavior on every applicable main form. Do not assume an app-scoped command exists in all apps or that hiding it grants/revokes data access.

Use the project's existing test convention. Local mocks can verify function behavior and API calls, but cannot prove actual Dataverse access, loaded resources, or designer wiring. With Node.js, a local test fixture can evaluate each library with a mocked `Xrm` and form surface; do not paste a mocked `Xrm` object into a real app.

For a first local helper test, save the Step 4 source as `requestGuidance.js`. Beside it, create `requestGuidance.test.cjs` with the following code and run `node --test requestGuidance.test.cjs` from that folder. It needs no tenant connection or extra test package.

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

Expect **one passing test with seven checks**. `900000001` is only this helper test's synthetic option number; do not copy it into the environment mapping. This test passes explicit arguments to the pure helper, so it does not prove that the configured `refresh` handler works. Extend tests with form/API mocks for the following matrix, then run the separately approved real-form tests.

At minimum, test these cases:

| Case | Expected evidence |
|---|---|
| Non-Resolved or unset stage | No owned resolution reminder; other messages remain |
| Resolved with null, empty, or whitespace-only summary | One warning, no value changes |
| Resolved with meaningful summary, or stage changed back | Owned warning clears |
| Missing columns, unconfigured Choice mapping, wrong value shape | Visible setup error; no silent no-op |
| Repeated form load/change | No duplicate handlers/messages or unexpected writes |
| Blank customer | Explanatory dialog; zero read calls |
| Unsupported Contact selection or malformed GUID | No Account read; explicit explanation |
| Approved readable Account | One call for exact GUID with `?$select=name`; labeled name snapshot |
| Denied/deleted/unavailable row or network/API failure | Failure feedback and sanitized code; no invented success |
| Missing/unreadable account name | Explicit unavailable-name feedback |
| Selection changes A to B while A's read is pending | A's result is labeled A; no access to the later form context or overwrite |
| Dialog rejects | Explicit diagnostic/rejected operation, not a completed-read success label |

Also test the wrong/missing command parameter and a main form without the lookup. A restricted persona may be unable to select a denied account at all; use an approved fixture/access test arrangement, never temporarily grant broad rights to manufacture a pass.

For the reminder, distinguish its advisory behavior from existing business rules/control notifications/server validation when observing save results. Inspect manual save/autosave and form refresh only with approval; this lab does not install an OnSave handler or itself bypass/block the platform save.

Use browser breakpoints to verify the event parameter, mapped values, handler invocation count, exact read options, and failure path. Inspect only permitted synthetic data and sanitize diagnostic records. Online main-form results do not certify quick-create, grids, offline, mobile, or cross-entry-point validation; mark unsupported/unperformed targets explicitly.

**Expected result:** separate local, designer/runtime, and non-admin access evidence with normal, negative, repeat, and delayed-response cases.

**Microsoft Learn:** [Command designer and JavaScript actions](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer); [Main-form command parameters](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions); [Debug JavaScript resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/debug-javascript-webresources); [Dataverse security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

## Step 8 - Complete the eight-item client-customization evidence pack

1. Approved UX requirements and why configuration/quick views/Power Fx did or did not meet them.
2. Environment, solution, app/form scope, exact logical names/types, stored Resolved value, and test personas.
3. Reviewed local source/resource versions, namespaces, dependencies, and no credentials.
4. Three handler registrations, library/function/context settings, no duplicate/dynamic additions, and publish evidence.
5. Notification behavior, null/whitespace/repeat cases, and distinction from blocking/table validation.
6. Command definition, Main form/PrimaryControl wiring, exact read/selection contract, and context-lifetime explanation.
7. Local results plus actual form/access/failure/delayed-response results, with unperformed targets marked honestly.
8. Sanitized diagnostics, known limitations, owner-approved rollback, and Ready or Blocked status.

Rollback means reviewing/removing or disabling only the relevant registrations/command and restoring the approved resource/form version through the project's solution process. Do not delete shared resources with active dependencies or alter security/business rules as a shortcut.

Completion does not mean merely seeing the button or obtaining a green helper test. Without approved environment tests, this remains **locally verified only**, not a deployed/accepted form customization. No actual environment operations have been performed by writing this lesson.

**Expected result:** a reproducible client-customization record with correct scope, supported APIs, meaningful user feedback, and explicit deployment/testing gaps.

**Microsoft Learn:** [Event-handler configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy); [Command actions and publishing](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer); [Web-resource dependency limitations](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Supported customization boundaries](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/supported-customizations).

## Official references for this part

- [Supported customization boundaries](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/supported-customizations)
- [Quick view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms)
- [Modern commanding overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview)
- [Power Fx commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/commanding-use-powerfx)
- [JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources)
- [Create/edit web resources](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-web-resources)
- [Form context](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-form-context)
- [Execution context and asynchronous lifetime](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context)
- [Attribute values and lookup shapes](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/getvalue)
- [Attribute setValue and event behavior](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/setvalue)
- [Form OnLoad](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onload)
- [Column OnChange](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/attribute-onchange)
- [Form OnSave and asynchronous requirements](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave)
- [Form notifications](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/setformnotification)
- [Clearing owned form notifications](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/clearformnotification)
- [Control notifications and save blocking](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/controls/setnotification)
- [Configure form event handlers](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy)
- [Events in forms and grids](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/events-forms-grids)
- [Command parameters and PrimaryControl](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions)
- [Command designer/JavaScript actions](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer)
- [retrieveRecord, query options, and failures](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord)
- [updateRecord/write boundary](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord)
- [Alert dialogs](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/openalertdialog)
- [Debugging JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/debug-javascript-webresources)
- [Dataverse security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)

**Practice goal:** locally test justified request-form guidance and the read-only Account snapshot; register/publish/test them only with explicit environment approval, then complete the eight evidence items.

**Readiness check:** verify actual mappings, event/command parameters, notification ownership, non-admin access, failure feedback, and delayed-response behavior. No unsupported host DOM access, retained asynchronous form context, client-only security claims, or unapproved data writes. Keep local-only results separate from runtime acceptance.
