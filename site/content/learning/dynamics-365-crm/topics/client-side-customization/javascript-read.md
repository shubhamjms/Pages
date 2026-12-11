---
title: "JavaScript read lab: form and Dataverse"
summary: Read an unsaved form value, retrieve one saved Account, or show the first page of a Dataverse query without updating a row.
updated: "2026-12-11"
---

## Choose what you are reading

Casey edits **Contoso Training** without saving. Pick a command to see where its answer comes from.

```flow-explorer
id: read-path
title: Where does the value come from?
cases:
  - label: Read the form draft
    steps:
      - { label: Current form, detail: Casey types Contoso Training - draft. }
      - { label: getValue(), detail: Read the Name attribute without contacting Dataverse. }
      - { label: Display, detail: Contoso Training - draft }
    outcome: The edited value is visible even though nothing was saved.
  - label: Read one saved Account
    steps:
      - { label: Copy the saved ID, detail: Identify the record open when Casey clicked. }
      - { label: retrieveRecord(), detail: Ask Dataverse for its saved name. }
      - { label: Display, detail: Contoso Training }
    outcome: An unsaved edit does not change what Dataverse returns.
  - label: Read a page of active Accounts
    steps:
      - { label: Prepare a query, detail: Filter to active Accounts and sort by name and ID. }
      - { label: retrieveMultipleRecords(), detail: Read up to three permitted rows. }
      - { label: Check nextLink, detail: Indicate whether there is another page. }
    outcome: This is only the first page, not all Accounts or a related-record list.
```

Use the standard form, a view, or a Quick View if it already answers the user's question. These commands are separate, on-demand practice examples. They do not save or change rows. If you haven't wired an event handler before, start with the [JavaScript form lab](#/learn/dynamics-365-crm/client-side-customization/javascript-form).

## Code for the three read commands

Save this as `accountReadLab.js`. The examples use the standard Account table (`account`) and Account Name column (`name`). Local tests use fictional data. Only point the commands at an approved training environment with synthetic Accounts.

```javascript accountReadLab.js
var LearningAccountReadLab = (function () {
  "use strict";

  function show(text) {
    return Xrm.Navigation.openAlertDialog({ title: "Account read lab", text });
  }

  function isAccountForm(form) {
    return form?.data?.entity?.getEntityName?.() === "account";
  }

  function showFormName(primaryControl) {
    if (!isAccountForm(primaryControl)) return show("Open an Account main form.");
    const column = primaryControl.getAttribute("name");
    if (!column) return show("Account Name is not available on this form.");
    const name = column.getValue();
    return show(name?.trim() ? "Name on the form: " + name : "Account Name is blank.");
  }

  async function showSavedName(primaryControl) {
    if (!isAccountForm(primaryControl)) return show("Open an Account main form.");
    const id = primaryControl.data.entity.getId()?.replace(/[{}]/g, "");
    if (!id) return show("Open a saved Account first. No read was sent.");

    let account;
    try {
      account = await Xrm.WebApi.online.retrieveRecord("account", id, "?$select=name");
    } catch (error) {
      return readFailed(error);
    }
    return show(account.name?.trim()
      ? "Saved name for the Account opened when you clicked: " + account.name
      : "This read did not return a usable Account Name.");
  }

  async function listActiveAccounts() {
    const options = "?$select=name,accountid"
      + "&$filter=statecode%20eq%200"
      + "&$orderby=name%20asc,accountid%20asc";
    let page;
    try {
      page = await Xrm.WebApi.online.retrieveMultipleRecords("account", options, 3);
    } catch (error) {
      return readFailed(error);
    }
    if (page.entities.length === 0) return show("No readable active Accounts were returned.");
    const names = page.entities.map(row => row.name?.trim() || "(name unavailable)");
    const more = page.nextLink ? "\nMore results are available; only the first page is shown." : "";
    return show("Active Accounts on this page:\n" + names.join("\n") + more);
  }

  function readFailed(error) {
    console.error("LEARN-ACCOUNT-READ", Number.isInteger(error?.errorCode) ? error.errorCode : "not supplied");
    return show("Dataverse could not return the Account data. Check access, row availability, and connectivity.");
  }

  return { showFormName, showSavedName, listActiveAccounts };
})();
```

### Read the code one choice at a time

1. **On the form:** `getAttribute` finds the column; `getValue` reads what the form currently holds. A missing column is a setup problem. A present column with no name is a blank value.
2. **One saved row:** `getId` supplies the ID; `?$select=name` asks for the name rather than all columns. `await` waits for the server result. The function copies the ID before waiting and never uses the form again after the read.
3. **A list:** `$filter` limits this example to the standard Account **Active** status (`statecode eq 0`); `$orderby` sorts by name and uses ID to break ties. `%20` encodes a space. The third argument `3` is the maximum **per page**; `nextLink` means the list is not complete. This command deliberately does not follow it. See [Part 19](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration) for a complete paged read.

## Wire and verify the read commands

Follow the [upload steps](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource). Use **Script (JScript)** and publish only the approved components. In the approved online app, choose the library on each command and enter the name without `()`.

| Practice command | Command location and parameter | Expected check |
|---|---|---|
| Show form name | Account **Main form**; `LearningAccountReadLab.showFormName`; pass `PrimaryControl` | A changed, unsaved name appears; no Web API call. |
| Show saved name | Account **Main form**; `LearningAccountReadLab.showSavedName`; pass `PrimaryControl` | Reads the last saved name by ID. With an unsaved new record, no read is sent. |
| List active Accounts | Account **Main grid**; `LearningAccountReadLab.listActiveAccounts`; no parameters | Shows at most three rows from the first page, including a message if more are available. Does not use selected rows. |

Use a mock or a dedicated approved test row for the unsaved rename. In a live lab, only make that edit if you have verified it will not be auto-saved; otherwise keep the comparison in the mock. Also check a failed or denied read: it should report a failure, **not an empty list**. An empty successful query means no visible matches to that user, not proof the table has no data. The command uses the signed-in user's permissions and does not change them.

## Read the Account selected on a request

In this follow-up scenario, Casey is on the **Service Request** form, not the Account form. The command reads the lookup first, then retrieves the selected Account's name. Create the separate `accountSnapshot.js` library using the actual customer-lookup logical name. This command supports **Account only**; do not query Account with a Contact ID.

```javascript accountSnapshot.js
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

**Read it as a chain:** click the command → `show` receives the form directly via `PrimaryControl` → it checks the selected lookup item is an Account → it copies the ID → `readAccount` waits for Dataverse and shows the name or an error. Clicking the command is not an OnChange event, and `await` is only used in the read path.

The command snapshots the selected Account's GUID synchronously and passes only that string to a separate asynchronous function. It never uses retained form context after the read and never writes an old result into a newly selected customer/form. A slow response is explicitly a snapshot for the original GUID, not a live panel or a claim that the current selection is unchanged. Test that interaction and label; a live-updating panel needs a separate lifecycle/cancellation design.

The read's failure boundary reports a sanitized platform error code, not customer payloads/tokens/raw exception messages. Do not assume every rejected request is access denied or that an error code is an HTTP status. Dialog failures are logged and rethrown, not reported as successful reads.

`Xrm.WebApi.updateRecord` performs a server write; `attribute.setValue` changes a form value. Neither belongs in this read-only command.

**Expected result:** a permission-aware read-only command with explicit missing/unsupported/failed outcomes and no retained form context, fabricated name, or data changes.

**Microsoft Learn:** [retrieveRecord and select](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord); [Alert dialog](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/openalertdialog); [Lookup values](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/getvalue); [Context lifetime](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context); [updateRecord/write boundary](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord).

## Wire and test the snapshot command

After local tests and explicit publishing/read approval, add `accountSnapshot.js` to the approved solution. In the app designer, edit the request table's **Main form** command bar:

1. Create a clearly labeled action, for example **Show account snapshot**, with an accessible tooltip explaining that it is read-only/on-demand.
2. Choose the supported JavaScript action, select that library, and use `LearningAccountSnapshot.show` without parentheses.
3. Pass **PrimaryControl** as the form-context parameter, not a form-event execution context or a grid selection.
4. Save/publish the command and affected app components; test that app and main-form location as the non-admin persona.
5. Verify behavior on every applicable main form. Do not assume an app-scoped command exists in all apps or that hiding it grants/revokes data access.

Use the project's existing test convention. Local mocks can verify function behavior and API calls, but cannot prove actual Dataverse access, loaded resources, or designer wiring. With Node.js, a local test fixture can evaluate each library with a mocked `Xrm` and form surface; do not paste a mocked `Xrm` object into a real app.

At minimum, test these cases:

| Case | Expected evidence |
|---|---|
| Blank customer | Explanatory dialog; zero read calls |
| Unsupported Contact selection or malformed GUID | No Account read; explicit explanation |
| Approved readable Account | One call for exact GUID with `?$select=name`; labeled name snapshot |
| Denied/deleted/unavailable row or network/API failure | Failure feedback and sanitized code; no invented success |
| Missing/unreadable account name | Explicit unavailable-name feedback |
| Selection changes A to B while A's read is pending | A's result is labeled A; no access to the later form context or overwrite |
| Dialog rejects | Explicit diagnostic/rejected operation, not a completed-read success label |

Also test the wrong/missing command parameter and a main form without the lookup. A restricted persona may be unable to select a denied account at all; use an approved fixture/access test arrangement, never temporarily grant broad rights to manufacture a pass.

Use browser breakpoints to verify `PrimaryControl`, the selected lookup value, the exact read options, and the failure path. Inspect only permitted synthetic data and sanitize diagnostic records. Online main-form results do not certify quick-create, grids, offline, or mobile; mark unperformed checks explicitly.

**Expected result:** separate local, designer/runtime, and non-admin access evidence with normal, negative, repeat, and delayed-response cases.

**Microsoft Learn:** [Command designer and JavaScript actions](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer); [Main-form command parameters](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions); [Debug JavaScript resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/debug-javascript-webresources); [Dataverse security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

**Next:** [JavaScript write lab](#/learn/dynamics-365-crm/client-side-customization/javascript-write).

**API references:** [Get a form value](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/getvalue), [Retrieve one row](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord), [Retrieve a page of rows](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrievemultiplerecords).
