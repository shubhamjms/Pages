---
title: "JavaScript action lab: Resolve Request"
summary: Call an existing row-bound Dataverse action from a Main-form button and distinguish cancellation, resolution, repeat handling, and uncertain results.
updated: "2026-12-11"
---

## Scenario: Resolve one saved service request

Casey has saved a meaningful **Resolution Summary** and uses a **Resolve request** button. Instead of setting Request Stage with `updateRecord()`, the button invokes the [Part 20 Resolve Request action](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-2-write-the-exact-request-response-and-repeat-contract). The **server** decides whether the caller is allowed to perform the transition, whether the version is current, and whether the same request was already resolved.

This lab calls a **Custom API defined as an Action**, not a classic Custom Process Action, a read-only Function, or the built-in Case resolution operation. It does not move the Business Process Flow. Practice with the local mock before Part 20. A live call is **Blocked** until the correct action is deployed, the metadata mapping is verified, and writes to synthetic requests are approved.

```flow-explorer
id: resolve-action-path
title: Trace the Resolve request button
expanded: true
cases:
  - label: Confirm a valid saved request
    steps:
      - { label: Read the saved request, detail: Copy the row ID and retrieve the summary with its version. }
      - { label: Confirm, detail: Verify the synthetic summary and the target before sending it. }
      - { label: Execute the action, detail: The server checks rights and the required transition. }
      - { label: Read the result, detail: Matching RequestId and Outcome Resolved. }
    outcome: Verify the saved stage and summary by reopening the same row.
  - label: Cancel the confirmation
    steps:
      - { label: Snapshot was read, detail: The action has not been called yet. }
      - { label: Cancel, detail: Stop before execute. }
    outcome: A read occurred but no Resolve Request action was sent.
  - label: Row is already resolved with the same summary
    steps:
      - { label: Confirm the same request, detail: Send the verified action inputs. }
      - { label: Server repeat branch, detail: Recheck access and compare the stored summary. }
    outcome: AlreadyResolved means the server did not need a second update.
  - label: The version is stale or access is denied
    steps:
      - { label: Server refuses the request, detail: The client must not bypass access or send a corrective update. }
      - { label: Report the failed call, detail: Reload the row and investigate before deciding what to do next. }
    outcome: No automatic retry or refresh-and-resubmit.
  - label: No usable outcome comes back
    steps:
      - { label: Request may have reached the server, detail: A lost response or unexpected body does not prove rollback. }
      - { label: Inspect the saved row, detail: Do not claim success or send the action again blindly. }
    outcome: Treat the result as unconfirmed until the stored state can be checked.
```

## Step 1: Map the published action

| Contract item | What the client supplies |
|---|---|
| Operation | Actual action **unique name** from Part 20, such as `learn_ResolveRequest` in a mock. `operationType: 0` tells the Client API this is an Action. |
| Row binding | `boundParameter: "entity"` with the actual `mscrm.<table logical name>` type. `entity` is the Client API binding input; the server's SDK receives the implicit `Target`. Do not send an extra `Target` body property. |
| `ResolutionSummary` | Required `Edm.String` from the saved snapshot, trimmed for review. A dirty form must be saved or discarded by the learner first, not by this command. |
| `ExpectedRowVersion` | Required `Edm.String` from the **same snapshot**. This client follows Part 20's `W/"digits"` contract; it passes only the observed digits without numeric conversion. Verify equivalence with the approved SDK token before live use. If no compatible token is returned, stop before invoking. |
| Response | `RequestId` matching the requested row and `Outcome` equal to `Resolved` or `AlreadyResolved`. Missing JSON or an unfamiliar result is not success. |

## Step 2: Write the suggested solution

Save this as `requestAction.js`. Verify the table, action name, and summary column before approving a live run. The only public function is `NorthstarTraining.RequestAction.resolve`. The private request constructor carries the values; its prototype tells `Xrm.WebApi.online.execute` how to bind and serialize them.

```javascript requestAction.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.RequestAction = (function () {
  "use strict";
  const table = "REPLACE_REQUEST_TABLE";
  const operation = "REPLACE_RESOLVE_ACTION";
  const summaryColumn = "REPLACE_SUMMARY_COLUMN";
  let pending = false;

  function guid(value) {
    const normalized = typeof value === "string" ? value.replace(/^\{|\}$/g, "").toLowerCase() : "";
    return /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(normalized) ? normalized : "";
  }

  function show(text) {
    return Xrm.Navigation.openAlertDialog({ title: "Resolve request", text });
  }

  function diagnostic(code, error) {
    console.error(code, Number.isInteger(error?.errorCode) ? error.errorCode : "not supplied");
  }

  function ResolveRequest(id, summary, version) {
    this.entity = { entityType: table, id };
    this.ResolutionSummary = summary;
    this.ExpectedRowVersion = version;
  }

  ResolveRequest.prototype.getMetadata = function () {
    return {
      boundParameter: "entity",
      operationName: operation,
      operationType: 0,
      parameterTypes: {
        entity: { typeName: "mscrm." + table, structuralProperty: 5 },
        ResolutionSummary: { typeName: "Edm.String", structuralProperty: 1 },
        ExpectedRowVersion: { typeName: "Edm.String", structuralProperty: 1 }
      }
    };
  };

  async function resolve(primaryControl) {
    if (!/^[a-z][a-z0-9_]*$/.test(table) || !/^[a-z][a-z0-9_]*$/.test(summaryColumn) ||
        !/^[a-z][a-z0-9]*_[a-zA-Z0-9_]+$/.test(operation)) {
      return show("Configure the approved table, action, and summary column first.");
    }
    if (pending) return show("A Resolve request call is already pending in this library.");

    const entity = primaryControl?.data?.entity;
    if (entity?.getEntityName?.() !== table) return show("Open the approved Service Request main form.");
    const id = guid(entity.getId());
    if (!id || entity.getIsDirty()) return show("Open a saved request without unsaved changes. Nothing was sent.");

    pending = true;
    try {
      let snapshot;
      try {
        snapshot = await Xrm.WebApi.online.retrieveRecord(table, id, "?$select=" + summaryColumn);
      } catch (error) {
        diagnostic("NORTHSTAR-RESOLVE-READ", error);
        return show("The saved request could not be read. The action was not sent.");
      }
      const savedSummary = snapshot?.[summaryColumn];
      const summary = typeof savedSummary === "string" ? savedSummary.trim() : "";
      const etag = snapshot?.["@odata.etag"];
      const version = typeof etag === "string" ? /^W\/"([0-9]+)"$/.exec(etag)?.[1] : undefined;
      if (!summary || !version) {
        return show("The saved summary or compatible version is missing. The action was not sent.");
      }

      let answer;
      try {
        answer = await Xrm.Navigation.openConfirmDialog({
          title: "Confirm the Resolve Request action",
          text: "Resolve the request " + id + " using this saved summary?\n\n" + summary
        });
      } catch (error) {
        diagnostic("NORTHSTAR-RESOLVE-CONFIRM", error);
        return show("The confirmation could not be opened. The action was not sent.");
      }
      if (answer?.confirmed !== true) return;

      let result;
      try {
        const response = await Xrm.WebApi.online.execute(new ResolveRequest(id, summary, version));
        if (!response.ok) {
          console.error("NORTHSTAR-RESOLVE-RESPONSE", response.status);
          return show("The action was not confirmed. Inspect the saved request before retrying.");
        }
        result = await response.json();
      } catch (error) {
        diagnostic("NORTHSTAR-RESOLVE-EXECUTE", error);
        return show("The action was not confirmed. Inspect the saved request before retrying.");
      }

      if (guid(result?.RequestId) !== id ||
          (result?.Outcome !== "Resolved" && result?.Outcome !== "AlreadyResolved")) {
        return show("The action returned an unexpected result. Verify the saved request before retrying.");
      }
      return show(result.Outcome === "Resolved"
        ? "Resolved. Reopen this request to verify its saved stage and summary."
        : "Already resolved with the same summary. No second update was needed.");
    } finally {
      pending = false;
    }
  }

  return { resolve };
})();
```

The command captures the ID before its first `await` and does not reuse form context afterward. Confirm shows the saved summary associated with the version being sent. The in-memory flag stops simultaneous submissions from this loaded library; it is not a cross-tab lock. The plug-in must still enforce access, allowed stages, summary limits, and concurrency. The command does not refresh, save, or change the form after the response. A success dialog that fails to open does not undo a server write.

## Step 3: Wire the command and verify the outcomes

1. Run the local mock first. For an approved live run, [upload and publish](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource) `requestAction.js` as **Script (JScript)** in the learning solution.
2. In the app designer, edit the **Service Request Main form** command bar. Add **Resolve request → Run JavaScript**, select the library, use `NorthstarTraining.RequestAction.resolve` without `()`, and pass `PrimaryControl` first. Do not register this as OnSave, OnChange, or a BPF handler.
3. On an approved synthetic **In Progress** request, cancel once and verify no action was sent. Confirm once and compare `RequestId`, `Outcome`, and the saved fields by reopening the row without submitting stale form values.
4. Test the same summary on an already resolved row, a denied request, and a stale version with separate fixtures or mocks. Verify failure and uncertain response paths do not issue another action. Never synthesize a fresh version and silently retry a conflicting business decision.

## Check the call locally

Keep the unconfigured `requestAction.js`. Save this beside it as `requestAction.test.cjs` and run `node --test requestAction.test.cjs`. The fake client captures the actual bound request and never contacts Dataverse.

```javascript requestAction.test.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

test("Cancel sends no action; Confirm sends the bound request and observed version", async () => {
  const id = "e72be0d4-39ad-4764-b9f9-5dc182cff331";
  const calls = [];
  const dialogs = [];
  let confirmed = false;
  const scope = { window: {}, Xrm: {
    Navigation: {
      openConfirmDialog: async () => ({ confirmed }),
      openAlertDialog: async ({ text }) => dialogs.push(text)
    },
    WebApi: { online: {
      retrieveRecord: async () => ({ learn_resolutionsummary: " Adapter replaced. ", "@odata.etag": 'W/"919823"' }),
      execute: async request => {
        calls.push(request);
        return { ok: true, json: async () => ({ RequestId: id, Outcome: "Resolved" }) };
      }
    } }
  } };
  const source = fs.readFileSync(path.join(__dirname, "requestAction.js"), "utf8")
    .replace("REPLACE_REQUEST_TABLE", "learn_servicerequest")
    .replace("REPLACE_RESOLVE_ACTION", "learn_ResolveRequest")
    .replace("REPLACE_SUMMARY_COLUMN", "learn_resolutionsummary");
  vm.runInNewContext(source, scope);
  const form = { data: { entity: {
    getEntityName: () => "learn_servicerequest",
    getId: () => `{${id}}`,
    getIsDirty: () => false
  } } };
  const { resolve } = scope.window.NorthstarTraining.RequestAction;
  await resolve(form);
  assert.equal(calls.length, 0);

  confirmed = true;
  await resolve(form);
  assert.equal(calls.length, 1);
  assert.deepEqual({ ...calls[0].entity }, { entityType: "learn_servicerequest", id });
  assert.equal(calls[0].ResolutionSummary, "Adapter replaced.");
  assert.equal(calls[0].ExpectedRowVersion, "919823");
  assert.equal(calls[0].getMetadata().boundParameter, "entity");
  assert.equal(calls[0].getMetadata().operationName, "learn_ResolveRequest");
  assert.match(dialogs.at(-1), /^Resolved\./);
});
```

**References:** [Execute an action with the Client API](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/online/execute), [bound actions and metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions), and [the Part 20 server contract](#/learn/dynamics-365-crm/custom-apis-and-business-operations#start-here).

**Next part:** [Part 18 — Plug-ins and server-side logic](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic#start-here).
