---
title: "JavaScript read lab: form and Dataverse"
summary: Read an unsaved form value, retrieve one saved Account, or show the first page of a Dataverse query without updating a row.
updated: "2026-12-11"
---

## Choose what you are reading

**Scenario:** The saved Account Name is **Contoso Training**. Casey changes the name to **Contoso Training - draft** without saving. One command should show the draft, another should show the saved name, and a grid command should list only the first page of active Accounts.

**Step 1: choose the source before writing code.** Compare the paths below and predict what each one will read.

```flow-explorer
id: read-path
title: Where does the value come from?
expanded: true
cases:
  - label: Read the form draft
    steps:
      - { label: Current form, detail: Casey types Contoso Training - draft. }
      - { label: AccountRead.showFormName, detail: Use getValue() without contacting Dataverse. }
      - { label: Display, detail: Contoso Training - draft }
    outcome: The edited value is visible even though nothing was saved.
  - label: Read one saved Account
    steps:
      - { label: Copy the saved ID, detail: Identify the record open when Casey clicked. }
      - { label: AccountRead.showSavedName, detail: Use retrieveRecord() for the saved name. }
      - { label: Display, detail: Contoso Training }
    outcome: An unsaved edit does not change what Dataverse returns.
  - label: Read a page of active Accounts
    steps:
      - { label: Prepare a query, detail: Filter to active Accounts and sort by name and ID. }
      - { label: AccountRead.listActiveAccounts, detail: Use retrieveMultipleRecords() with page size three. }
      - { label: Check nextLink, detail: Indicate whether there is another page. }
    outcome: This is only the first page, not all Accounts or a related-record list.
  - label: The saved read fails
    steps:
      - { label: Dataverse call rejects, detail: The row may be unavailable or access may be denied. }
      - { label: Report a failed read, detail: Show a useful message without printing the raw server error. }
    outcome: A failed request is not an empty list or a successful read.
```

The diagrams use the short module names; the maker registers the full names under `NorthstarTraining`. Use the standard form, a view, or a Quick View if it already answers the user's question. These practice commands never save or change rows. If you haven't wired a handler before, start with the [JavaScript form lab](#/learn/dynamics-365-crm/client-side-customization/javascript-form).

## Code for the three read commands

**Step 2: build the three commands.** Save the suggested solution as `accountReadLab.js`. The standard table is `account` and Account Name is `name`. The IIFE exposes only the three actions under `NorthstarTraining.AccountRead`; helpers such as `show` and `readFailed` stay private.

The code reads the name from the form for the first command. For the second, it takes the row ID from the form, then asks Dataverse for just `name`. The third command doesn't need a form or row selection; it queries the grid's table directly.

```javascript accountReadLab.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.AccountRead = (function () {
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
3. **A list:** `$filter` limits this example to the standard Account **Active** status (`statecode eq 0`); `$orderby` sorts by name and uses ID to break ties. `%20` encodes a space. The third argument `3` is the maximum **per page**; `nextLink` means the list is not complete. This command deliberately does not follow it. See [Part 21](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration) for a complete paged read.

### Try the two names locally

**Step 3: prove the difference before publishing.** Save this beside `accountReadLab.js` as `accountReadLab.test.cjs`. Run `node --test accountReadLab.test.cjs`. The fake form and fake server deliberately return different names.

```javascript accountReadLab.test.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

test("form name and saved name come from different sources", async () => {
  const id = "e72be0d4-39ad-4764-b9f9-5dc182cff331";
  const messages = [];
  const reads = [];
  const scope = {
    window: {},
    Xrm: {
      Navigation: { openAlertDialog: async ({ text }) => messages.push(text) },
      WebApi: { online: {
        retrieveRecord: async (...args) => {
          reads.push(args);
          return { name: "Contoso Training" };
        }
      } }
    }
  };
  const form = {
    data: { entity: { getEntityName: () => "account", getId: () => `{${id}}` } },
    getAttribute: () => ({ getValue: () => "Contoso Training - draft" })
  };
  const source = fs.readFileSync(path.join(__dirname, "accountReadLab.js"), "utf8");
  vm.runInNewContext(source, scope);
  const read = scope.window.NorthstarTraining.AccountRead;

  await read.showFormName(form);
  assert.equal(messages.at(-1), "Name on the form: Contoso Training - draft");
  assert.equal(reads.length, 0);

  await read.showSavedName(form);
  assert.equal(messages.at(-1), "Saved name for the Account opened when you clicked: Contoso Training");
  assert.deepEqual(reads, [["account", id, "?$select=name"]]);
});
```

Expect one passing test. Only upload the `.js` library, not the `.cjs` test.

## Wire and verify the read commands

**Step 4: wire inputs to the right surface.** After local checks, [upload](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource) as **Script (JScript)** in the approved learning solution. In the app designer, edit the Account command bar for the surface in the table. Select **Run JavaScript**, choose this library, and enter the dotted function name without `()`. Add `PrimaryControl` only to the Main form commands; the grid query has no parameters. Save and publish only approved components.

| Practice command | Command location and parameter | Expected check |
|---|---|---|
| Show form name | Account **Main form**; `NorthstarTraining.AccountRead.showFormName`; pass `PrimaryControl` | A changed, unsaved name appears; no Web API call. |
| Show saved name | Account **Main form**; `NorthstarTraining.AccountRead.showSavedName`; pass `PrimaryControl` | Reads the last saved name by ID. With an unsaved new record, no read is sent. |
| List active Accounts | Account **Main grid**; `NorthstarTraining.AccountRead.listActiveAccounts`; no parameters | Shows at most three rows from the first page, including a message if more are available. Does not use selected rows. |

**Step 5: verify the results.** For the grid command, simulate a page with `nextLink`, then an empty page and a rejected query. The first is incomplete, the second is a successful query with no visible matches, and the third is a failure. They should not all show the same message.

For the live comparison, only change a dedicated synthetic row if you have verified it will not be auto-saved; otherwise keep the draft test local. Run the active-Accounts query only where the practice user can read synthetic Accounts only. An empty successful query means no visible matches to that user, not proof that the table is empty.

## Read the Account selected on a request

**Follow-up scenario:** Casey is on the **Service Request** form. Read the selected Customer lookup, confirm it is an Account, copy its ID, then retrieve its saved name. If Casey moves from Account A to B while the call is pending, label the result for A. Save this as `accountSnapshot.js`, verify the customer-lookup logical name, and keep it separate from the commands on the Account form.

```flow-explorer
id: snapshot-path
title: Which Account does the response belong to?
expanded: true
cases:
  - label: Start a read for Account A, then select B
    steps:
      - { label: Click Show account snapshot, detail: Copy Account A's ID from the lookup. }
      - { label: Read is pending, detail: Casey selects Account B on the form. }
      - { label: Show the result, detail: Label the snapshot for Account A. Do not reread the form. }
    outcome: The request still belongs to Account A; nothing is written back to the form.
  - label: Select a Contact instead
    steps:
      - { label: Check entityType, detail: This selection is a Contact rather than an Account. }
      - { label: Stop before the read, detail: Explain that the command supports Accounts only. }
    outcome: No Account query uses a Contact ID.
```

```javascript accountSnapshot.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.AccountSnapshot = (function () {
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
2. Choose the supported JavaScript action, select that library, and use `NorthstarTraining.AccountSnapshot.show` without parentheses. If replacing a previous lab version, edit the existing command instead of adding a duplicate.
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
