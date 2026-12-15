---
title: 17 - Client-side customization
summary: understand how client-side customization works, learn the web-resource types and upload process, then practice with separate JavaScript labs.
type: chapter
level: intermediate
updated: "2026-12-11"
draft: false
topics: [web-resources, javascript-web-resources, form-events, javascript-form, javascript-read, javascript-write, javascript-bpf, javascript-custom-action]
sequenceTopics: true
movedAnchors:
  first-javascript-web-resource: "javascript-form#first-javascript-web-resource"
  step-4-write-the-synchronous-nonblocking-reminder: "javascript-form#write-the-resolution-reminder"
  step-5-register-only-the-intended-handlers-and-publish-deliberately: "javascript-form#register-the-form-handlers"
  test-the-reminder-in-the-running-app: "javascript-form#test-the-reminder-in-the-running-app"
  if-the-javascript-does-not-run: "javascript-form#if-the-javascript-does-not-run"
  step-6-add-a-separate-read-only-account-snapshot-command: "javascript-read#read-the-account-selected-on-a-request"
  step-7-wire-the-command-and-test-helper-form-and-identity-boundaries: "javascript-read#wire-and-test-the-snapshot-command"
  step-8-complete-the-eight-item-client-customization-evidence-pack: "javascript-write#complete-the-eight-item-evidence-pack"
legacyAnchors:
  start-here-16: start-here
  step-1-decide-whether-configuration-can-meet-the-requirement: decide-when-client-side-code-fits
  step-2-prepare-the-actual-schema-form-solution-and-test-scope: check-the-form-and-column-mapping
  step-3-understand-context-and-choose-the-right-event: choose-an-event-or-command
  step-4-write-the-synchronous-nonblocking-reminder: step-4-write-the-synchronous-nonblocking-reminder
  step-5-register-only-the-intended-handlers-and-publish-deliberately: step-5-register-only-the-intended-handlers-and-publish-deliberately
  step-6-add-a-separate-read-only-account-snapshot-command: step-6-add-a-separate-read-only-account-snapshot-command
  step-7-wire-the-command-and-test-helper-form-and-identity-boundaries: step-7-wire-the-command-and-test-helper-form-and-identity-boundaries
  step-8-complete-the-eight-item-client-customization-evidence-pack: step-8-complete-the-eight-item-client-customization-evidence-pack
  official-references-for-this-part-16: official-references-for-this-part
---

**Prerequisites:** JavaScript foundations, app configuration, and security concepts.

## Start here

Client-side JavaScript runs in the browser on the form or command where it is configured. Compare it with server-side logic before choosing what to build.

```flow-explorer
id: client-layer
title: Where should the logic run?
expanded: true
cases:
  - label: Show a hint while editing
    steps:
      - { label: Form event, detail: Casey changes Request Stage. }
      - { label: JavaScript handler, detail: Read the current form values. }
      - { label: Client API, detail: Show or clear a reminder. }
    outcome: The person editing gets feedback; this reminder does not block the save.
  - label: Read a saved record on demand
    steps:
      - { label: Command, detail: Casey selects Show Account. }
      - { label: JavaScript handler, detail: Copy the selected Account ID. }
      - { label: Dataverse, detail: Return the permitted saved value. }
    outcome: The user sees the result. No row is changed.
  - label: Enforce a rule beyond the form
    steps:
      - { label: Write request, detail: A form or API sends a change. }
      - { label: Dataverse step, detail: A matching synchronous plug-in checks the rule. }
      - { label: Server response, detail: Reject an invalid operation or let it continue. }
    outcome: A browser handler alone cannot enforce the rule for an API write.
```

For server-side requirements, see the [C# plug-in comparison](./16-programming-foundations.md#how-this-code-fits-dynamics-365). The hands-on labs come after the reference pages.

## Decide when client-side code fits

| Requirement | First option to investigate | Boundary |
|---|---|---|
| Show related account information continuously | Standard form/quick view configuration | May avoid a script and a custom command entirely |
| Show/hide or require a supported field conditionally | Business rule and form configuration | Review scope and existing Part 12 behavior |
| Show a small, deliberately nonblocking reminder | Documented form notification, if code is justified | Not table validation or authorization |
| Run a user-selected action | Standard command, Power Fx, or JavaScript action | Visibility is not data permission |
| Enforce a rule across entry points | Appropriate table/server mechanism | Not a browser-only handler |

For example, a reminder to add a Resolution Summary can be **advisory only**: it helps the person editing the request and does not block Save. The [Part 12 rules](./12-business-rules-and-validation.md#start-here) and any server validation remain independent.

If showing the current Account name on the form is enough, start with a Quick View. A button that fetches a fresh Account name on demand might justify JavaScript when the built-in options do not fit. Power Fx is also an option for supported modern commands.

Avoid unsupported access to the host app's DOM, private/internal APIs, browser storage containing credentials, or copied administrative scripts. Use documented Client APIs, not `Xrm.Page` in new form scripts.

**Microsoft Learn:** [Supported customizations](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/supported-customizations); [Quick view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms); [Modern commanding](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview); [Power Fx commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/commanding-use-powerfx).

## Check the form and column mapping

Record the approved environment, Part 08 solution/publisher, app, request table, main form, and non-admin test persona. Use a user-owned local source folder and synthetic fixtures.

| Dependency | Inspect and record | Do not guess |
|---|---|---|
| Request Stage | Actual logical name and single-Choice type | A display label, system Status, or BPF stage is not the column contract |
| Resolved option | Actual stored numeric Choice value | Neither `"Resolved"` nor a tutorial's sample number is the stored value |
| Resolution Summary | Actual logical name and text/multiline type | A missing attribute is not the same as an empty value |
| Customer lookup for the command | Actual logical name, lookup type, and supported targets | The column may be custom; do not assume `customerid` exists |
| Account read | Approved synthetic Account row and Read access | Being able to see a lookup label does not prove the subsequent read succeeds |
| Form/app scope | All main forms where the handler/command can run | Quick create, grids, mobile, and offline behavior are not automatically covered |

An **attribute** is the data value exposed on the form; a **control** is an element that displays it. One attribute can have more than one control. A different form may not expose it at all. Verify what the intended user's form actually exposes.

Use the approved prefix for JavaScript web resources, for example `learn_/scripts/requestGuidance.js` and `learn_/scripts/accountSnapshot.js` only if `learn` is the actual prefix. Record source version, names, dependencies, and a rollback plan. A solution is not an isolated sandbox; publishing can affect other users of the same form.

There are three names to keep separate: **`requestGuidance.js`** is the local source file; **`learn_/scripts/requestGuidance.js`** is the example published resource name; **`NorthstarTraining.RequestGuidance.refresh`** is the function the form event calls. The user-friendly display name can be **Learning - Request guidance** without changing any of those names.

**Microsoft Learn:** [JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Attribute values and lookup shapes](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/getvalue); [Form context](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-form-context); [Create/edit web resources](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-web-resources).

## Choose an event or command

For a **form event**, request the execution context and call `executionContext.getFormContext()` during that event. A **main-form command** configured with `PrimaryControl` receives the form context directly; it is not the same parameter contract.

| Surface | Relevant behavior | When to use it |
|---|---|---|
| Form OnLoad | Runs on initial load and after a new row is first saved | Refresh a reminder based on the values already on the form |
| Column OnChange | Usually follows a value change and loss of focus | Reevaluate a reminder when Request Stage or Resolution Summary changes |
| Form OnSave | Has its own event arguments and save-mode behavior | Use only for a requirement that calls for save-time behavior; not for general form setup |
| Main-form command | User explicitly chooses the action | Snapshot the lookup, then perform a separate asynchronous read |

`setValue` does **not** automatically fire OnChange. If code changes a dependent value, decide how to refresh the dependent behavior rather than assuming an event ran.

### What JavaScript can read on a form

| What you need | API or value | How to think about it |
|---|---|---|
| The form that fired the event | `executionContext.getFormContext()` | The form the platform handed you for this event, not a global `Xrm.Page`. |
| A column and its value | `form.getAttribute(logicalName)` then `attribute.getValue()` | A missing attribute means the form cannot supply it. A present attribute with a `null` value means the field is empty. Handle those cases separately. |
| The control that displays the column | `form.getControl(controlName)` | The UI, not the stored value. A column can be shown by more than one control. |
| The stored single Choice option | `stage.getValue()` | Compare the numeric value verified in the solution, not the display label `Resolved`. A multi-select Choices column returns an array instead. |
| The selected lookup record | `lookup.getValue()` | Even a single-record lookup uses an array when populated. Check whether it is blank, then inspect the selected item's `id`, `entityType`, and `name`. |
| A form-wide message | `form.ui.setFormNotification(...)` | Display a hint, then clear it by its ID. This doesn't change the record or enforce a server rule. |

OnChange is synchronous. Keep a field-change reminder independent of network calls. OnLoad/OnSave have opt-in async support with specific requirements for returned Promises and time limits. An `async` keyword alone cannot cancel a save, and OnSave `preventDefault` must be called synchronously.

Do not assume execution/form context is still valid after an event, an `await`, or navigation. For a command that reads the selected Account, copy the selected record ID before starting the read, then label the response for that original selection.

**Microsoft Learn:** [Execution context and asynchronous cautions](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context); [OnLoad](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onload); [OnChange](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/attribute-onchange); [OnSave](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave); [setValue](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/setvalue); [Command parameters](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions).

## Understand reads and writes

| What the user wants | Where the code gets or puts the value |
|---|---|
| Read what I just typed | `getValue()` reads the form, even before a save. |
| Read what Dataverse has saved | `retrieveRecord()` gets one saved row; `retrieveMultipleRecords()` queries saved rows. |
| Fill a value for me to review | `setValue()` edits the form, not the server. A later manual save or AutoSave can persist the value. |
| Create or update a saved row now | `createRecord()` and `updateRecord()` send writes directly to Dataverse. They don't wait for the form's Save button or submit its other pending edits. |

Supported client APIs run with the signed-in user's access. Button visibility is not permission; it doesn't grant read or write access. In a learning environment, use approved synthetic rows, test as the intended non-admin user, and get explicit approval before registering, publishing, reading, or writing.

## Official references for this part

- [Supported customization boundaries](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/supported-customizations)
- [Quick view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms)
- [Modern commanding overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview)
- [Power Fx commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/commanding-use-powerfx)
- [JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources)
- [Create/edit web resources](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-web-resources)
- [Web-resource types and addressing](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/web-resources)
- [Web-resource and column dependencies](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/web-resource-dependencies)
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

**Next in Part 17:** [Web resource types and uploads](#/learn/dynamics-365-crm/client-side-customization/web-resources). Learn which file type to choose and how to connect it before opening the labs.
