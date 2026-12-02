---
title: 21 - Canvas apps and custom pages
summary: choose and implement the justified Canvas screen or read-only custom-page review, then verify the exact record/context/data/error behavior and eight evidence items under separate environment approval.
type: chapter
level: intermediate
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-21: start-here
  step-1-choose-the-surface-and-define-a-measurable-task: step-1-choose-the-surface-and-define-a-measurable-task
  step-2-prepare-the-approved-solution-schema-connection-and-controls: step-2-prepare-the-approved-solution-schema-connection-and-controls
  step-3-learn-power-fx-values-behavior-scope-and-delegation: step-3-learn-power-fx-values-behavior-scope-and-delegation
  step-4-canvas-lane-select-and-load-an-existing-record-deliberately: step-4-canvas-lane-select-and-load-an-existing-record-deliberately
  step-5-custom-page-lane-validate-host-context-before-any-lookup: step-5-custom-page-lane-validate-host-context-before-any-lookup
  step-6-canvas-lane-save-only-through-the-forms-completion-events: step-6-canvas-lane-save-only-through-the-forms-completion-events
  step-7-test-formula-semantics-data-scope-host-behavior-and-accessibility: step-7-test-formula-semantics-data-scope-host-behavior-and-accessibility
  step-8-publish-the-selected-surface-and-complete-the-eight-item-evidence-pack: step-8-publish-the-selected-surface-and-complete-the-eight-item-evidence-pack
  official-references-for-this-part-21: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart LR
    accTitle: Choosing an additional app surface
    NEED["User task"] --> CANVAS["Canvas app"]
    NEED --> PAGE["Custom page"]
    CANVAS --> DATA["Permitted data"]
    PAGE --> DATA
```

**Prerequisites:** Parts 08-11, appropriate Power Apps access/connections, a defined user task, and the model-driven app for a custom-page exercise. Introduce Power Fx here; PCF or C# completion is not required.

**Planned topics:**

- **Choose one surface:** standard model-driven UX, a standalone Canvas screen, or a task-focused custom page.
- **Build safely:** Power Fx, typed Dataverse records, delegation, validated context, and correct read/save/error behavior.
- **Verify the real host:** permissions, unsaved work, accessibility, responsive layout, publication and solution dependencies.

## Start here

A **Canvas app** is a separately designed app experience. A **custom page** uses Canvas capabilities as a solution component inside a model-driven app; it is not the same thing as an embedded Canvas app, PCF control, or external website.

Choose **one** bounded learning path:

- **Canvas lane:** one screen to browse permitted synthetic requests and edit an existing request's approved text fields using an Edit form.
- **Custom-page lane:** a read-only review dialog for the saved request supplied by the host. Return to the standard model-driven form for changes.

Do not build both merely to finish the roadmap. Keep the standard app when its forms/views already meet the task. This part does not change system Status, bypass the Part 17 rule, implement a second Resolve operation, or make client formulas an authorization boundary.

App/page creation, connections, sharing, commands, publication, record reads/writes and tenant features all require their own approval. Local formula/navigation tests are not evidence that an app has been created or a tenant operation performed.

## Step 1 - Choose the surface and define a measurable task

| Surface | Appropriate reason | Learning boundary |
|---|---|---|
| Standard form/view/dashboard | Existing supported UX already meets the need | No new app required |
| Standalone Canvas app | A justified task-led layout outside the model-driven shell | Separate sharing/navigation/app lifecycle |
| Custom page | A task inside the model-driven app, inline/dialog/pane as supported | Host parameters, limitations and publication apply |
| Embedded Canvas/PCF | A different supported extension with its own contract | Not interchangeable with a custom page |

For Canvas, agree the selected existing-row fields and save/discard behavior. The example uses Request Title and Resolution Summary only; Request Stage remains read-only. Server validation still decides whether a summary change is allowed.

For the custom page, agree that it reviews **exactly the supplied saved request**, not the first row in a table. Missing/malformed/wrong-table context and unavailable data must produce explicit feedback and no guessed record.

Record target devices, roles, data scope, allowed operations, expected request IDs and the reason a standard form is insufficient. Neither an attractive screen nor a successful launch proves the correct row or permission was used.

**Expected result:** one selected surface and an exact task/record/behavior agreement, without unnecessary UI technologies.

**Microsoft Learn:** [Canvas app foundations](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started); [Custom-page overview and embedded-app distinction](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-overview); [Custom-page supported controls/layout](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-page-for-model-app).

## Step 2 - Prepare the approved solution, schema, connection and controls

Create only the selected app/page in the reviewed learning solution/environment. For a custom page, create it through the supported solution/model-driven app designer and add it to the intended host app.

These are **teaching aliases**, not instructions to rename actual components:

| Example name | Verify/substitute the actual value |
|---|---|
| `'Service Requests'` | Dataverse data-source/table display name in the formula editor |
| `'Request Id'` | GUID primary-key column, not the primary-name text |
| `'Request Title'` / `'Resolution Summary'` | Actual text columns and their permissions/constraints |
| `learn_servicerequest` | Actual request table logical name for navigation/context validation |
| `galRequests`, `txtSearch`, `frmRequest` | Controls created for the Canvas lane |
| `varRequest`, `varLoadState`, `varBusy` | Deliberate app variables, not Dataverse columns |

Use the formula editor's typed names/IntelliSense. Display names, logical names, Choice values, GUIDs and lookup records are different contracts. Do not compare a Choice to an English string or paste a numeric OptionSet value into an unrelated Canvas formula.

Verify actual connection/environment identity, roles, row/column permissions, policies, licenses and intended read/write scope. Canvas app sharing does **not** grant Dataverse permissions. A custom page's host-app availability is not proof of data access, and other connector/flow connections can have their own execution identities.

For the Canvas examples, use a classic text input (`txtSearch.Text`) and classic Edit form properties. Modern controls can have different property names; do not copy a `.Text` formula onto a control that expects another property. Custom pages also support only their documented control/API set.

Use containers, explicit labels and a visible status/error area. For the Canvas lane, keep the gallery/form on the first screen in this small example; this also avoids assuming cross-screen exit-confirmation references work under delayed-loading settings.

**Expected result:** a verified data/control naming sheet and least-privilege app setup, or explicit Blocked status without guessed bindings or new privileges.

**Microsoft Learn:** [Native Dataverse connection/types/delegation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-common-data-service); [Canvas sharing and data permissions](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app); [Add a custom page](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-page-to-model-app); [Edit form properties](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail).

## Step 3 - Learn Power Fx values, behavior, scope and delegation

| Concept | Meaning/example |
|---|---|
| Property formula | Calculates a value such as Text, Items, Visible or DisplayMode |
| Behavior formula | Runs an action such as Set, Navigate or SubmitForm from an appropriate event |
| Record/table | One typed row versus a set of typed rows |
| With | Names values within the formula's local scope |
| Set / UpdateContext | App-wide variable versus screen-context variable |
| Blank / Error | Missing value versus a failed computation/operation; do not merge them into fake success |
| IfError | Handles a failure explicitly; replacement/result types still need to be compatible |

Examples use English-style commas for function arguments and semicolons for behavior chaining. Authoring locales can use different separators. Do not "fix" a locale/type error by changing GUID columns to text or disabling formula-level error handling.

For the Canvas lane, use this **galRequests.Items** formula after mapping the aliases:

```powerfx
Filter(
    'Service Requests',
    StartsWith('Request Title', txtSearch.Text)
)
```

Check delegation for the exact Dataverse data source, functions, types and operators. Convert a supplied identifier to a GUID **outside** the row predicate, then compare the GUID key directly; avoid a conversion of every key to text.

Do not use `ClearCollect` over the entire remote table as a delegation fix. A collection/literal fixture is local data; its correct Filter/LookUp result says nothing about a remote query's completeness. Raising the app's row limit is not a substitute for delegable formulas.

Inspect warnings and Live Monitor queries. In an approved test, temporarily use a low data-row limit such as 1, select/search for a known fixture outside the first locally returned row, and compare the exact expected GUIDs with the server-backed result. Restore settings afterward; no warning or five visible rows alone proves completeness.

**Expected result:** understood formula/property/behavior scope and a typed, deliberately tested query rather than a silently truncated client-side copy.

**Microsoft Learn:** [Power Fx overview](https://learn.microsoft.com/en-us/power-platform/power-fx/overview); [Behavior formulas](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/working-with-formulas-in-depth); [With](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-with); [Filter/LookUp](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-filter-lookup); [Delegation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview); [IfError and type compatibility](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror).

## Step 4 - Canvas lane: select and load an existing record deliberately

Skip this lane when building only the custom page. Configure the Canvas form:

- **DataSource:** `'Service Requests'`; **Item:** `varRequest`; **DefaultMode:** `FormMode.Edit`.
- Include only the reviewed text fields/cards. Preserve generated data-field/update/type/validation bindings; do not substitute defaults or expose a New/Defaults path.
- Show the form for Ready or ReviewRequired state; allow editing only when Ready, not busy, and without an unhandled app error.
- Set a visible error banner from `varLoadState` / `varAppError`, not from a guessed interpretation of a blank gallery.

For example, set **frmRequest.Visible** to `varLoadState = "Ready" || varLoadState = "ReviewRequired"`. For each intended editable data card, set its **DisplayMode** to `If(varBusy || varAppError || varLoadState <> "Ready", DisplayMode.Disabled, Parent.DisplayMode)` and preserve the inner controls' generated inheritance. A form's DisplayMode is derived from Mode and cannot be set independently. Disable Save for the same guards and when the form is invalid or has no changes; its OnSelect still rechecks them below.

Initialize the app's learning state in **App.OnStart**:

```powerfx
Set(varBusy, false);
Set(varAppError, false);
Set(varReadFailed, false);
Set(varRequest, Blank());
Set(varLoadState, "NoSelection")
```

The other typed assignments below establish varRequest's actual Dataverse record type. A blank selection is not permission to insert or display the first row.

Use this **gallery row OnSelect** pattern:

```powerfx
If(
    varBusy || frmRequest.Unsaved || varAppError,
    Notify("Finish or explicitly discard existing work and review any app error first.", NotificationType.Warning),
    Set(varTargetId, ThisItem.'Request Id');
    Set(varLoadState, "Loading");
    Set(varRequest, Blank());
    Set(varReadFailed, false);
    Set(
        varRequest,
        IfError(
            LookUp('Service Requests', 'Request Id' = varTargetId),
            Set(varReadFailed, true);
            Blank()
        )
    );
    Set(
        varLoadState,
        If(varReadFailed, "ReadError", IsBlank(varRequest), "Unavailable", "Ready")
    );
    If(varLoadState = "Ready", EditForm(frmRequest))
)
```

The error replacement ends in Blank so the record-valued result remains compatible, **and** sets a separate failure flag. An unavailable row is not automatically "not found": access filtering, deletion, consent or data availability can also matter. Do not fall back to ThisItem, First, a previous record, or fabricated default data after a failed read.

For unexpected runtime errors, configure **App.OnError**:

```powerfx
Set(varAppError, true);
Notify("The app encountered an error. Review the data connection and permitted diagnostics before continuing.", NotificationType.Error)
```

Inspect sanitized diagnostics in Live Monitor. Hide/disable the list and save controls while that flag is set; keep a clear error banner. Do not clear the flag merely to obtain a success state or discard a draft automatically.

**Expected result:** a deliberately selected, freshly queried typed existing row, with loading/read-error/unavailable states and preserved unsaved-work boundaries.

**Microsoft Learn:** [Form control/item/mode](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail); [Set](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-set); [Error handling](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror); [App lifecycle/error/exit properties](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app).

## Step 5 - Custom-page lane: validate host context before any lookup

Skip this lane when building only the standalone Canvas screen. This branch is **read-only**, avoiding custom-page unsaved-edit/close limitations.

The selected route is **Xrm.Navigation.navigateTo** with `pageType: "custom"`, the actual custom-page **logical name**, `entityName` and `recordId`. This route exposes `Param("entityName")` and `Param("recordId")`. Other navigation routes can use different parameter contracts; do not mix the `id`/`etn` examples with this route without a separate verified adaptation.

Create a named formula **TriageContext** in App.Formulas: enter `TriageContext =`, the following expression, and the final formula separator required by the authoring locale. Substitute the actual expected table logical name:

```powerfx
With(
    {
        rawId: Param("recordId"),
        rawEntity: Param("entityName"),
        expectedEntity: "learn_servicerequest"
    },
    With(
        { candidate: IfError(GUID(rawId), Blank()) },
        If(
            IsBlank(rawId),
            { State: "MissingContext", RequestId: Blank() },
            rawEntity <> expectedEntity,
            { State: "WrongTable", RequestId: Blank() },
            IsBlank(candidate) || candidate = GUID("00000000-0000-0000-0000-000000000000"),
            { State: "InvalidContext", RequestId: Blank() },
            { State: "Ready", RequestId: candidate }
        )
    )
)
```

Param values are untrusted context, not authorization. The data source stays the explicitly configured request table; never select a dynamic table or connection from URL input.

On the review screen's **OnVisible**, clear old data and query only validated context:

```powerfx
Set(varRequest, Blank());
Set(varReadFailed, false);
Set(varLoadState, TriageContext.State);
If(
    varLoadState = "Ready",
    Set(varLoadState, "Loading");
    Set(
        varRequest,
        IfError(
            LookUp('Service Requests', 'Request Id' = TriageContext.RequestId),
            Set(varReadFailed, true);
            Blank()
        )
    );
    Set(
        varLoadState,
        If(varReadFailed, "ReadError", IsBlank(varRequest), "Unavailable", "Ready")
    )
)
```

Bind review labels/display content only when `varLoadState = "Ready"`; otherwise show a specific context/read/unavailable message. Ready means a row was returned, not that every secured field is readable or the user may edit it. Provide an actual-host Back/close action and use the standard model-driven form for approved changes.

Do not capture the record only once in App.OnStart. Test A, close, B, blank context, denied row and reopen using the same published page/session. If the actual host's parameter/lifecycle behavior does not update correctly, keep the lane Blocked rather than displaying A for B or using private host APIs.

For a form-command launcher after Part 16, add this reviewed library and pass **PrimaryControl**. It snapshots strings synchronously; it never reuses form context after the dialog promise:

```javascript
var LearningTriageNavigation = (function () {
  "use strict";
  const tableName = "REPLACE_REQUEST_TABLE_LOGICAL_NAME";
  const pageName = "REPLACE_CUSTOM_PAGE_LOGICAL_NAME";

  class TriageContextError extends Error {}

  function buildInput(entityName, recordId) {
    if (tableName.startsWith("REPLACE_") || pageName.startsWith("REPLACE_")) {
      throw new TriageContextError("Configure the actual request table and custom-page logical names.");
    }
    if (entityName !== tableName || typeof recordId !== "string") {
      throw new TriageContextError("Open review from the intended saved request form.");
    }
    const id = recordId.startsWith("{") && recordId.endsWith("}")
      ? recordId.slice(1, -1) : recordId;
    if (id.length !== 36 ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) ||
        id === "00000000-0000-0000-0000-000000000000") {
      throw new TriageContextError("A saved request GUID is required.");
    }
    return { pageType: "custom", name: pageName, entityName: tableName, recordId: id.toLowerCase() };
  }

  function stop(text, code) {
    console.error(code);
    return Xrm.Navigation.openAlertDialog({ title: "Request review unavailable", text: text }).then(
      function () { throw new Error(code); },
      function (error) {
        console.error("LEARN-TRIAGE-ALERT-FAILED");
        throw error;
      }
    );
  }

  function open(primaryControl) {
    const entity = primaryControl?.data?.entity;
    if (!entity || typeof entity.getId !== "function" ||
        typeof entity.getEntityName !== "function" || typeof entity.getIsDirty !== "function") {
      return stop("Configure this main-form command with PrimaryControl.", "LEARN-TRIAGE-CONTEXT");
    }
    if (entity.getIsDirty()) {
      return stop("Save or cancel parent-form edits before opening request review.", "LEARN-TRIAGE-DIRTY");
    }
    const entityName = entity.getEntityName();
    const recordId = entity.getId();
    let input;
    try {
      input = buildInput(entityName, recordId);
    } catch (error) {
      if (!(error instanceof TriageContextError)) throw error;
      return stop(error.message, "LEARN-TRIAGE-CONTEXT");
    }
    return Xrm.Navigation.navigateTo(input, {
      target: 2,
      width: { value: 70, unit: "%" },
      height: { value: 80, unit: "%" },
      position: 1,
      title: "Request review"
    }).catch(function () {
      return stop("The review dialog could not be opened. Ask the learning owner to inspect the navigation configuration.", "LEARN-TRIAGE-NAV");
    });
  }

  return { buildInput, open };
})();
```

Configure both placeholders before publishing; do not use a page's display name, another table's GUID or an unsaved parent row. An inline page, centered dialog, side dialog and persistent app side pane are different UX/API choices. This launcher uses a centered dialog only.

A custom-dialog promise resolves when the dialog **closes**, not when a record saves; it returns no custom-page save receipt. Do not attach a success toast, automatic retry or stale parent-form refresh to that promise.

**Expected result:** validated route/context and a cleared, permission-aware single-row review, with explicit missing/invalid/denied/navigation failures and no first-row fallback.

**Microsoft Learn:** [navigateTo inputs/results](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto); [Custom-page navigation examples](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/navigate-to-custom-page-examples); [Param](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-param); [GUID](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-guid); [Custom-page Power Fx navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/page-powerfx-in-model-app).

## Step 6 - Canvas lane: save only through the form's completion events

Skip this write lane for the read-only custom page. Obtain explicit synthetic-record write approval before testing it.

Allow the Canvas save action only when the row is Ready, the form is valid/unsaved, there is no app error and no submit is already pending. Recheck on **Save.OnSelect**, not only in the button's appearance:

```powerfx
If(
    varBusy || varLoadState <> "Ready" || varAppError,
    Notify("The request is not ready to save.", NotificationType.Warning),
    !frmRequest.Valid,
    Notify("Review the required fields and validation messages.", NotificationType.Warning),
    !frmRequest.Unsaved,
    Notify("There are no changes to save.", NotificationType.Information),
    Set(varBusy, true);
    SubmitForm(frmRequest)
)
```

Use **frmRequest.OnSuccess**:

```powerfx
Set(varBusy, false);
If(
    frmRequest.LastSubmit.'Request Id' = varRequest.'Request Id',
    Set(varRequest, frmRequest.LastSubmit);
    Notify("The selected request was saved.", NotificationType.Success),
    Set(varLoadState, "ReviewRequired");
    Notify("The save result requires review. Verify the stored row before trying again.", NotificationType.Error)
)
```

Use **frmRequest.OnFailure**:

```powerfx
Set(varBusy, false);
Set(varLoadState, "ReviewRequired");
Notify("Save failed or could not be confirmed. Keep the draft and review form diagnostics and stored state before retrying.", NotificationType.Error)
```

Keep the form/draft visible but disable further saving in ReviewRequired. Include the form's user-facing **Error** message in the intended feedback area and use ErrorKind/Monitor for diagnosis; do not dump full connector payloads or raw error collections into logs. Do not ResetForm, navigate away, fabricate LastSubmit or display success immediately after SubmitForm. A rejected operation and a network-unknown outcome are different; use the actual error/Monitor and permitted stored-row evidence rather than assuming either committed or rolled back.

Provide a clearly labeled **Discard edits and refresh** action, not an automatic failure handler:

```powerfx
If(
    varBusy,
    Notify("Wait for the pending operation or have its outcome reviewed first.", NotificationType.Warning),
    ResetForm(frmRequest);
    Set(varRequest, Blank());
    Set(varLoadState, "NoSelection");
    Refresh('Service Requests')
)
```

That action intentionally discards the local draft; explain it in the UX. After root-cause review, the user selects/reloads the intended row again before another save. If refresh itself fails, surface the app error and do not claim a fresh successful state.

For the standalone Canvas lane, review App.ConfirmExit / ConfirmExitMessage for unsaved/busy work and test the published player. Do not assume the dialog appears in Studio or every host. **ConfirmExit is not supported in custom pages**, one reason this custom-page example is read-only.

SubmitForm is not a general expected-version/concurrency contract, a multi-record transaction, or a replacement for Part 18. Do not add a second Patch/flow call after it and assume the two actions are atomic. Choices/lookups/required fields and all server-side rules/permissions still need actual tests.

**Expected result:** one explicit existing-row submit, callback-only success/failure feedback, preserved failed drafts and reviewed discard/recovery behavior without duplicate writes or false success.

**Microsoft Learn:** [SubmitForm/EditForm/ResetForm semantics](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-form); [LastSubmit/Error/Unsaved properties](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail); [App exit/error properties](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app); [Custom-page limitations](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues); [Refresh](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-refresh).

## Step 7 - Test formula semantics, data scope, host behavior and accessibility

Start without a connection using permitted literal fixtures in a scratch Studio expression/control. For the context gate, replace only the two Param calls with quoted fixture values and inspect the resulting **State and RequestId**, not a generic "formula ran" indicator. Do not publish the fixture substitution.

| Gate input | Expected result |
|---|---|
| Correct table and valid nonzero GUID | Ready and that typed GUID |
| Blank/missing record ID | MissingContext and no usable target |
| Another entity logical name | WrongTable and no lookup |
| Invalid/zero GUID | InvalidContext and no lookup |

A local Power Fx engine can test portable With/GUID/IfError/Filter/LookUp semantics using literal tables or mocked host parameters. A JavaScript mock can test the launcher contract, dirty/new/wrong-form guards and navigation failures. Neither certifies Power Apps controls, parameter caching, Dataverse delegation/security, asynchronous SubmitForm callbacks or real record persistence.

In the actual selected app/page with approval, record:

| Case | Expected evidence |
|---|---|
| Correct saved request | Exact requested GUID and permitted fields, not another row with the same title |
| Missing/wrong/invalid context | Clear state, no old record, no fallback query |
| Denied/deleted/unavailable row or read failure | No previous record or blank-as-success claim |
| Search/lookup beyond a low client-row limit | Expected server-backed GUIDs plus delegation/Monitor evidence |
| Canvas valid/invalid/server-rejected submit | Correct callback and stored result, no duplicate attempt |
| Canvas unknown save outcome | Preserved draft/ReviewRequired; reconcile before retry/discard |
| Record A then B / close and reopen / same page session | Correct new context and cleared old data |
| Read-only/secured fields and different non-admin users | Actual permissions respected; UI visibility is not the test |
| Navigation failure or dialog close | Failure surfaced; close is not reported as a save |

Use responsive containers, readable labels, meaningful AccessibleLabel values and sensible focus order. Check keyboard operation, screen-reader status/error feedback, 200% zoom, narrow windows and the **actual supported** devices/hosts. Do not assume a desktop preview proves mobile/offline support.

Use App checker, formula diagnostics and Live Monitor with sanitized event/status/correlation evidence. Avoid logging tokens, raw connector payloads or real personal data. Confirm that local fixture queries and record counts are not being presented as tenant or delegation tests.

**Expected result:** distinct local formula/navigation evidence and approved app/host/data/accessibility results, with unperformed targets explicitly marked.

**Microsoft Learn:** [App checker/testing tools](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/monitoring-testing); [Live Monitor](https://learn.microsoft.com/en-us/power-apps/maker/monitor-overview); [Delegation guidance](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview); [Responsive layouts](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/create-responsive-layout); [Canvas accessibility](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps).

## Step 8 - Publish the selected surface and complete the eight-item evidence pack

Do not publish/share or change host navigation without approval. Save and publish the selected app/page, include its actual dependencies in the solution and test the version the non-admin user actually opens.

For a custom page, publishing the page alone does **not** update the version consumed by an already-published model-driven app: republish the host app through the supported process. Do not silently use cross-environment references, unsupported controls or a different navigation route to work around a limitation.

Current custom-page guidance lists mobile behavior as preview/limited and offline/device capabilities as unsupported; App for Outlook and other host restrictions also matter. Verify the current host/product release rather than advertising universal support or changing browser/device policy to force a pass.

Finish these eight evidence items:

1. Selected surface/task/standard-form alternative and exact read/write scope.
2. Actual solution/app/page/table/column/connection/environment identities and permitted users/roles.
3. Controls/properties/types, formula locale/error behavior, context route and allowed record IDs.
4. Read/query/delegation behavior, loading/error/unavailable states and no stale/first-row fallback.
5. Canvas save/validation/callback/draft/discard results, or the custom page's deliberate read-only boundary.
6. Local formula/navigation tests plus actual non-admin/record-switching/failure/stored-result evidence.
7. App checker/Monitor/accessibility/responsive/device/host tests, known limitations and owners.
8. Published app/page/host versions, sharing/security/dependencies, rollback plan and Ready or Blocked status.

Rollback must consider the actual page/app/command/solution references and already-completed record changes. Restoring an app version does not undo a successful data write. Keep actual host/security/persistence tests separate from successful local formula parsing or mocked navigation.

**Expected result:** a published and verified selected surface only when approved, or an accurate locally verified/Blocked record with all dependencies and acceptance gaps visible.

**Microsoft Learn:** [Save/publish Canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/save-publish-app); [Custom-page app association](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-page-to-model-app); [Custom-page publishing/host limitations](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues); [App sharing/data boundary](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app).

## Official references for this part

- [Canvas app foundations](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started)
- [Custom-page overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-overview)
- [Custom-page controls/layout](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-page-for-model-app)
- [Add a custom page](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-page-to-model-app)
- [Custom-page known limitations/publication](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues)
- [Native Dataverse connection/types/delegation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-common-data-service)
- [Canvas sharing/data permissions](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app)
- [Power Fx overview](https://learn.microsoft.com/en-us/power-platform/power-fx/overview)
- [Behavior formulas](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/working-with-formulas-in-depth)
- [With](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-with)
- [Set](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-set)
- [Filter/LookUp](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-filter-lookup)
- [IfError/types](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror)
- [GUID](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-guid)
- [Param/launch parameters](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-param)
- [Form behavior functions](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-form)
- [Form control/LastSubmit/Error/Unsaved](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail)
- [App properties/OnError/ConfirmExit/Formulas](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app)
- [Refresh](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-refresh)
- [Delegation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
- [navigateTo contract](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto)
- [Navigate to custom pages](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/navigate-to-custom-page-examples)
- [Custom-page Power Fx navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/page-powerfx-in-model-app)
- [App checker/testing tools](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/monitoring-testing)
- [Live Monitor](https://learn.microsoft.com/en-us/power-apps/maker/monitor-overview)
- [Responsive layout](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/create-responsive-layout)
- [Accessible apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps)
- [Save/publish](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/save-publish-app)

**Practice goal:** choose and implement the justified Canvas screen or read-only custom-page review, then verify the exact record/context/data/error behavior and eight evidence items under separate environment approval.

**Readiness check:** explain the UI choice, Power Fx types/delegation, connection/user access, context and stored outcomes. Prove the selected host's save/navigation/publishing/accessibility behavior rather than treating a hidden button, closed dialog, local engine test or success toast as security or persistence evidence.
